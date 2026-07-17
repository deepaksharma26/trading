// Routes app-side "positions" into real Delta orders and keeps their
// lifecycle state (SUBMITTED / FILLED / PARTIALLY_FILLED / CANCELED /
// REJECTED) in sync via a reconciliation loop.
//
// Gated by env DELTA_LIVE_ORDERS=1 *and* per-user profile.live_trading_enabled.
// Without both, positions stay in paper mode (execution_mode = "paper") and
// no HTTP call is made to Delta.

import crypto from "node:crypto";
import { decrypt } from "./crypto.js";
import { DeltaClient } from "./delta.js";

const productsCache = new Map(); // region -> { at, list }
const PRODUCTS_TTL_MS = 10 * 60_000;

async function loadProducts(client, region) {
  const cached = productsCache.get(region);
  if (cached && Date.now() - cached.at < PRODUCTS_TTL_MS) return cached.list;
  const resp = await client.products();
  const list = Array.isArray(resp?.result) ? resp.result : [];
  productsCache.set(region, { at: Date.now(), list });
  return list;
}

function resolveProduct(list, symbol) {
  const s = String(symbol || "").toUpperCase();
  return (
    list.find((p) => String(p.symbol || "").toUpperCase() === s) ||
    // Fallback: strip trailing USDT -> USD or vice versa.
    list.find((p) => String(p.symbol || "").toUpperCase() === s.replace(/USDT$/, "USD")) ||
    list.find((p) => String(p.symbol || "").toUpperCase() === s.replace(/USD$/, "USDT")) ||
    null
  );
}

// Convert app-side sizing to Delta contract count.
//   FIXED_AMOUNT  -> USD notional; contracts = notional / (price * contract_value)
//   CONTRACTS     -> raw contract count
//   PERCENT_EQUITY-> percent of equity USD; treated like FIXED_AMOUNT after resolve
function toContracts({ sizing_type, size_value, price, product, equity_usd = 0 }) {
  const cv = Number(product?.contract_value ?? 1) || 1;
  const lot = Number(product?.lot_size ?? 1) || 1;
  let raw;
  if (sizing_type === "CONTRACTS") {
    raw = size_value;
  } else if (sizing_type === "PERCENT_EQUITY" || sizing_type === "percent_equity") {
    const notional = (equity_usd || 0) * (size_value / 100);
    raw = notional / (price * cv);
  } else {
    // FIXED_AMOUNT / default -> USD notional
    raw = size_value / (price * cv);
  }
  const rounded = Math.max(lot, Math.round(raw / lot) * lot);
  return rounded;
}

/**
 * Submit a real Delta order for a just-created active_trades row and
 * return the DB patch (delta_order_id, filled_size, order_status, etc.).
 * Throws on Delta rejection so the caller can decide how to surface it.
 */
export async function submitLiveOrder({ db, userId, position, equityUsd }) {
  const profile = await db.findOne("user_profiles", { user_id: userId });
  if (!profile?.delta_api_key_enc) throw new Error("No Delta credentials linked");
  if (!profile.live_trading_enabled) throw new Error("live_trading_enabled is off for this user");

  const client = new DeltaClient({
    apiKey: decrypt(profile.delta_api_key_enc),
    apiSecret: decrypt(profile.delta_api_secret_enc),
    region: profile.delta_region ?? "india",
  });

  const products = await loadProducts(client, profile.delta_region ?? "india");
  const product = resolveProduct(products, position.coin_symbol);
  if (!product) throw new Error(`No Delta product for symbol ${position.coin_symbol}`);

  const contracts = toContracts({
    sizing_type: position.order_sizing_type,
    size_value: Number(position.order_size_value),
    price: Number(position.entry_price),
    product,
    equity_usd: equityUsd,
  });
  if (!Number.isFinite(contracts) || contracts <= 0) throw new Error("Computed 0 contracts");

  const side = position.position_side === "LONG" ? "buy" : "sell";
  const clientOrderId = `dt-${position.id}-${crypto.randomBytes(4).toString("hex")}`;
  const body = {
    product_id: product.id,
    size: contracts,
    side,
    order_type: "market_order",
    client_order_id: clientOrderId,
    time_in_force: "ioc",
    // Bracket: attach SL/TP as stop/market children when Delta supports them.
    stop_loss_order: {
      order_type: "market_order",
      stop_price: String(position.stop_loss),
    },
    take_profit_order: {
      order_type: "limit_order",
      stop_price: String(position.take_profit),
      limit_price: String(position.take_profit),
    },
  };

  const resp = await client.placeOrder(body);
  const r = resp?.result ?? {};
  return {
    execution_mode: "live",
    delta_product_id: product.id,
    delta_symbol: product.symbol,
    delta_order_id: String(r.id ?? ""),
    client_order_id: clientOrderId,
    contracts,
    order_status:
      r.state === "closed" ? "FILLED"
        : r.state === "open" ? "SUBMITTED"
        : r.state === "cancelled" ? "CANCELED"
        : (r.unfilled_size ?? contracts) < contracts ? "PARTIALLY_FILLED"
        : "SUBMITTED",
    filled_size: Number(r.size ?? 0) - Number(r.unfilled_size ?? 0),
    fill_price: Number(r.average_fill_price ?? 0) || null,
    delta_state: r.state ?? null,
  };
}

/**
 * Periodically polls Delta for open positions' order state and updates DB
 * rows in place, broadcasting order.update events per user.
 */
export function startOrderReconciliation({ db, broadcast, log = console, intervalMs = 5_000 }) {
  let stopping = false;
  const clientCache = new Map(); // userId -> DeltaClient

  async function clientFor(userId) {
    if (clientCache.has(userId)) return clientCache.get(userId);
    const profile = await db.findOne("user_profiles", { user_id: userId });
    if (!profile?.delta_api_key_enc) return null;
    const c = new DeltaClient({
      apiKey: decrypt(profile.delta_api_key_enc),
      apiSecret: decrypt(profile.delta_api_secret_enc),
      region: profile.delta_region ?? "india",
    });
    clientCache.set(userId, c);
    return c;
  }

  async function tick() {
    const open = await db.find("active_trades", {});
    const pending = open.filter(
      (p) =>
        p.execution_mode === "live" &&
        p.delta_order_id &&
        (p.order_status === "SUBMITTED" || p.order_status === "PARTIALLY_FILLED"),
    );
    for (const p of pending) {
      if (stopping) return;
      try {

        const c = await clientFor(p.user_id);
        if (!c) continue;
        const resp = await c.getOrder(p.delta_order_id);
        const r = resp?.result ?? {};
        const filled = Number(r.size ?? 0) - Number(r.unfilled_size ?? 0);
        const status =
          r.state === "closed" ? "FILLED"
            : r.state === "cancelled" ? "CANCELED"
            : filled > 0 && filled < Number(r.size ?? 0) ? "PARTIALLY_FILLED"
            : "SUBMITTED";
        if (status === p.order_status && filled === (p.filled_size ?? 0)) continue;
        const patch = {
          order_status: status,
          filled_size: filled,
          fill_price: Number(r.average_fill_price ?? p.fill_price ?? 0) || p.fill_price,
          delta_state: r.state ?? null,
        };
        await db.updateOne("active_trades", { id: p.id }, patch);
        broadcast?.(p.user_id, {
          type: "order.update",
          position_id: p.id,
          status,
          fill_price: patch.fill_price,
          filled_size: filled,
        });
      } catch (e) {
        log.warn?.(`[order-recon] ${p.id}: ${e.message}`);
      }
    }

  }

  const t = setInterval(() => tick().catch((e) => log.warn?.(`[order-recon] ${e.message}`)), intervalMs);
  log.log?.(`[order-recon] started (every ${intervalMs}ms)`);
  return () => { stopping = true; clearInterval(t); };
}

/** true when the user + env are both cleared for live routing. */
export async function isLiveEnabled(db, userId) {
  if (process.env.DELTA_LIVE_ORDERS !== "1") return false;
  const profile = await db.findOne("user_profiles", { user_id: userId });
  return Boolean(profile?.delta_api_key_enc && profile?.live_trading_enabled);
}
