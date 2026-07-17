import express from "express";
import cors from "cors";
import { WebSocketServer } from "ws";
import dotenv from "dotenv";
import { createDb } from "./db/index.js";
import { encrypt, decrypt } from "./services/crypto.js";
import { DeltaClient } from "./services/delta.js";
import { hashPassword, requireAuth, verifyToken, initAuthKeys, signToken } from "./services/auth.js";
import { mountOpenApi } from "./openapi.js";
import { denyDuringImpersonation, audit } from "./services/rbac.js";
import { authRouter } from "./routes/auth.js";
import { adminRouter } from "./routes/admin.js";
import { settingsRouter } from "./routes/settings.js";
import { oauthRouter } from "./routes/oauth.js";
import { startSignalEngine } from "./services/signalEngine.js";
import { submitLiveOrder, startOrderReconciliation, isLiveEnabled } from "./services/orderRouter.js";

dotenv.config();

const PORT = Number(process.env.PORT ?? 4000);
const DEFAULT_REGION = process.env.DELTA_REGION ?? "india";

const db = createDb();
await db.init();

// Initialise RS256 keypair (env or generate + persist).
await initAuthKeys(db);

// -------- Super admin seed (hardcoded — Deepak, per project owner) --------
// Password is stored bcrypt-hashed. This runs on every boot but is idempotent.
async function seedSuperAdmin() {
  const email = "ds75279@gmail.com";
  const password = "Deepak@26";
  const existing = await db.findOne("users", { email });
  if (existing) {
    const patch = {};
    if (existing.role !== "admin") patch.role = "admin";
    if (!existing.is_super_admin) patch.is_super_admin = true;
    if (existing.status !== "active") patch.status = "active";
    if (!existing.first_name) patch.first_name = "Deepak";
    if (!existing.last_name) patch.last_name = "Sharma";
    if (Object.keys(patch).length) {
      await db.updateOne("users", { id: existing.id }, patch);
      console.log(`[seed] upgraded ${email} to super admin`);
    }
    return;
  }
  await db.insert("users", {
    email,
    first_name: "Deepak",
    last_name: "Sharma",
    password_hash: await hashPassword(password),
    role: "admin",
    is_super_admin: true,
    status: "active",
    created_at: new Date().toISOString(),
  });
  console.log(`[seed] created super admin ${email}`);
}
await seedSuperAdmin();

// Optional additional admin from env
async function seedEnvAdmin() {
  const email = (process.env.ADMIN_EMAIL || "").toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return;
  const existing = await db.findOne("users", { email });
  if (existing) {
    if (existing.role !== "admin") await db.updateOne("users", { id: existing.id }, { role: "admin" });
    return;
  }
  await db.insert("users", {
    email,
    password_hash: await hashPassword(password),
    role: "admin",
    status: "active",
    created_at: new Date().toISOString(),
  });
  console.log(`[seed] created admin ${email}`);
}
await seedEnvAdmin();

const app = express();
// Permissive CORS: reflect any Origin, allow preflight for all methods/headers.
// Override by setting CORS_ORIGIN to a comma-separated allowlist.
const corsAllowlist = (process.env.CORS_ORIGIN ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const corsOptions = {
  origin(origin, cb) {
    if (!origin) return cb(null, true); // curl / same-origin
    if (corsAllowlist.length === 0 || corsAllowlist.includes("*")) return cb(null, origin);
    return cb(null, corsAllowlist.includes(origin) ? origin : false);
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept", "Origin"],
  maxAge: 86400,
};
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json({ limit: "1mb" }));

// --------------------------- Public ---------------------------
app.get("/api/health", (_req, res) =>
  res.json({ ok: true, driver: process.env.DB_DRIVER ?? "mongo", ts: new Date().toISOString() }),
);
// OpenAPI spec + Swagger UI (public). Mounted before auth middleware.
mountOpenApi(app);

// Refresh-token endpoint for the mobile app. Accepts a still-valid JWT and
// mints a new one with the same claims (short-lived rotation used behind
// biometric unlock). This is intentionally lightweight — no separate
// refresh-token table — because tokens are RS256-signed and short-lived.
app.post("/api/auth/refresh", (req, res) => {
  const raw = (req.body?.refresh_token || "").toString();
  if (!raw) return res.status(400).json({ error: "refresh_token required" });
  try {
    const claims = verifyToken(raw);
    const token = signToken({ sub: claims.sub, role: claims.role });
    return res.json({ token, refresh_token: token });
  } catch {
    return res.status(401).json({ error: "invalid refresh token" });
  }
});
app.use("/api/auth", authRouter(db));
app.use("/api/auth/oauth", oauthRouter(db));
app.use("/api/settings", settingsRouter(db));
app.use("/api/admin", adminRouter(db));

// --------------------------- Authenticated ---------------------------
app.use("/api", requireAuth);

async function getUserDelta(userId) {
  const profile = await db.findOne("user_profiles", { user_id: userId });
  if (!profile?.delta_api_key_enc) return null;
  return new DeltaClient({
    apiKey: decrypt(profile.delta_api_key_enc),
    apiSecret: decrypt(profile.delta_api_secret_enc),
    region: profile.delta_region ?? DEFAULT_REGION,
  });
}

app.post("/api/delta/credentials", denyDuringImpersonation, async (req, res) => {
  try {
    const { api_key, api_secret, region = DEFAULT_REGION, account_label } = req.body ?? {};
    if (!api_key || !api_secret) return res.status(400).json({ error: "api_key and api_secret required" });
    const client = new DeltaClient({ apiKey: api_key, apiSecret: api_secret, region });
    const profile = await client.profile();
    const enc = {
      user_id: req.user.id,
      delta_api_key_enc: encrypt(api_key),
      delta_api_secret_enc: encrypt(api_secret),
      delta_region: region,
      account_label: account_label ?? profile?.result?.email ?? "Delta account",
      updated_at: new Date().toISOString(),
    };
    const existing = await db.findOne("user_profiles", { user_id: req.user.id });
    const saved = existing
      ? await db.updateOne("user_profiles", { id: existing.id }, enc)
      : await db.insert("user_profiles", enc);
    await audit(db, req, "credentials.update", { region });
    const balances = await client.balances();
    const usdt = (balances?.result ?? []).find((b) => b.asset_symbol === "USDT");
    res.json({
      ok: true,
      account: {
        connected: true,
        account_id: String(profile?.result?.id ?? ""),
        email: profile?.result?.email,
        balance: Number(usdt?.balance ?? 0),
        currency: "USDT",
        permissions: profile?.result?.permissions ?? [],
        last_synced_at: saved.updated_at,
      },
    });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.get("/api/delta/account", async (req, res) => {
  try {
    const client = await getUserDelta(req.user.id);
    if (!client) return res.json({ connected: false, error: "No credentials linked" });
    const [profile, balances] = await Promise.all([client.profile(), client.balances()]);
    const usdt = (balances?.result ?? []).find((b) => b.asset_symbol === "USDT");
    res.json({
      connected: true,
      account_id: String(profile?.result?.id ?? ""),
      email: profile?.result?.email,
      balance: Number(usdt?.balance ?? 0),
      currency: "USDT",
      permissions: profile?.result?.permissions ?? [],
      last_synced_at: new Date().toISOString(),
    });
  } catch (e) {
    res.status(200).json({ connected: false, error: e.message });
  }
});

app.get("/api/positions", async (req, res) => {
  const rows = await db.find("active_trades", { user_id: req.user.id }, { sort: { timestamp: -1 } });
  res.json(rows);
});

app.post("/api/positions/:id/close", denyDuringImpersonation, async (req, res) => {
  const p = await db.findOne("active_trades", { id: req.params.id });
  if (!p || p.user_id !== req.user.id) return res.status(404).json({ error: "Not found" });

  // If this was a live order that isn't filled yet, try to cancel on Delta.
  if (p.execution_mode === "live" && p.delta_order_id && p.order_status !== "FILLED") {
    try {
      const client = await getUserDelta(req.user.id);
      if (client) await client.cancelOrder(p.delta_order_id, p.delta_product_id);
    } catch (e) {
      // Cancel best-effort — the reconciliation loop will still pick up the true state.
      console.warn(`[close] cancel ${p.delta_order_id} failed: ${e.message}`);
    }
  }

  const updated = await db.updateOne(
    "active_trades",
    { id: p.id },
    { current_status: "COMPLETED", order_status: "CANCELED" },
  );
  await audit(db, req, "position.close", { position_id: p.id, coin: p.coin_symbol, execution_mode: p.execution_mode });
  broadcast(req.user.id, { type: "position.close", position_id: p.id });
  res.json({ ok: true, position: updated });
});

// Read + toggle per-user live routing. Requires linked Delta credentials.
app.get("/api/delta/live-trading", async (req, res) => {
  const profile = await db.findOne("user_profiles", { user_id: req.user.id });
  res.json({
    ok: true,
    live_trading_enabled: !!profile?.live_trading_enabled,
    has_credentials: !!profile?.delta_api_key_enc,
    env_enabled: process.env.DELTA_LIVE_ORDERS === "1",
  });
});
app.post("/api/delta/live-trading", denyDuringImpersonation, async (req, res) => {
  const enabled = req.body?.enabled === true;
  const profile = await db.findOne("user_profiles", { user_id: req.user.id });
  // Only require linked Delta credentials when *enabling* live routing.
  // Switching back to paper must always work — it's the safe default.
  if (enabled && !profile?.delta_api_key_enc)
    return res.status(400).json({ error: "Link Delta API credentials first" });
  const updated = profile
    ? await db.updateOne(
        "user_profiles",
        { id: profile.id },
        { live_trading_enabled: enabled, updated_at: new Date().toISOString() },
      )
    : await db.insert("user_profiles", {
        user_id: req.user.id,
        live_trading_enabled: enabled,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

  await audit(db, req, "live_trading.toggle", { enabled });
  res.json({
    ok: true,
    live_trading_enabled: !!updated?.live_trading_enabled,
    env_enabled: process.env.DELTA_LIVE_ORDERS === "1",
  });
});


app.post("/api/positions/:id/sl-tp", denyDuringImpersonation, async (req, res) => {
  const { stop_loss, take_profit } = req.body ?? {};
  const p = await db.findOne("active_trades", { id: req.params.id });
  if (!p || p.user_id !== req.user.id) return res.status(404).json({ error: "Not found" });
  const sl = Number(stop_loss);
  const tp = Number(take_profit);
  if (!Number.isFinite(sl) || !Number.isFinite(tp) || sl <= 0 || tp <= 0)
    return res.status(400).json({ error: "stop_loss and take_profit must be positive numbers" });
  const entry = Number(p.entry_price);
  const side = p.position_side;
  if (side === "LONG" && !(sl < entry && tp > entry))
    return res.status(400).json({ error: "For LONG: stop_loss must be < entry and take_profit > entry" });
  if (side === "SHORT" && !(sl > entry && tp < entry))
    return res.status(400).json({ error: "For SHORT: stop_loss must be > entry and take_profit < entry" });
  const updated = await db.updateOne("active_trades", { id: p.id }, { stop_loss: sl, take_profit: tp });
  await audit(db, req, "position.sl_tp", {
    position_id: p.id,
    coin: p.coin_symbol,
    before: { stop_loss: p.stop_loss, take_profit: p.take_profit },
    after: { stop_loss: sl, take_profit: tp },
  });
  broadcast(req.user.id, { type: "position.update", position: updated });
  res.json({ ok: true, position: updated });
});

// Manual trade entry from the chart. Creates an active_trades row directly
// (bypasses the signal → approve pipeline) and broadcasts it to the user's
// private WebSocket so the chart's SL/TP handles appear immediately.
app.post("/api/positions/manual", denyDuringImpersonation, async (req, res) => {
  const {
    coin_symbol,
    position_side,
    entry_price,
    stop_loss,
    take_profit,
    order_sizing_type = "FIXED_AMOUNT",
    order_size_value,
    leverage = 1,
    max_wait_time_minutes = 60,
  } = req.body ?? {};

  const sym = String(coin_symbol || "").trim().toUpperCase();
  const side = position_side === "SHORT" ? "SHORT" : "LONG";
  const entry = Number(entry_price);
  const sl = Number(stop_loss);
  const tp = Number(take_profit);
  const size = Number(order_size_value);
  const lev = Math.max(1, Math.min(125, Number(leverage) || 1));

  if (!sym) return res.status(400).json({ error: "coin_symbol is required" });
  if (![entry, sl, tp, size].every((n) => Number.isFinite(n) && n > 0))
    return res.status(400).json({ error: "entry_price, stop_loss, take_profit and order_size_value must be positive numbers" });
  if (side === "LONG" && !(sl < entry && tp > entry))
    return res.status(400).json({ error: "For LONG: stop_loss must be < entry_price < take_profit" });
  if (side === "SHORT" && !(sl > entry && tp < entry))
    return res.status(400).json({ error: "For SHORT: take_profit < entry_price < stop_loss" });

  const position = await db.insert("active_trades", {
    user_id: req.user.id,
    coin_symbol: sym,
    position_side: side,
    order_sizing_type,
    order_size_value: size,
    leverage: lev,
    entry_price: entry,
    stop_loss: sl,
    take_profit: tp,
    max_wait_time_minutes: Number(max_wait_time_minutes) || 60,
    current_status: "OPEN",
    order_status: "SUBMITTED",
    execution_mode: "paper",
    timestamp: new Date().toISOString(),
  });
  await audit(db, req, "position.manual_open", {
    position_id: position.id, coin: sym, side, entry, sl, tp, size, leverage: lev,
  });

  // Live routing — best-effort. If live is disabled or the call fails, the
  // position stays as paper and we surface the reason to the client.
  let live = null, liveError = null;
  if (await isLiveEnabled(db, req.user.id)) {
    try {
      const patch = await submitLiveOrder({ db, userId: req.user.id, position });
      const updated = await db.updateOne("active_trades", { id: position.id }, patch);
      Object.assign(position, updated ?? patch);
      live = patch;
      await audit(db, req, "order.submit", {
        position_id: position.id, delta_order_id: patch.delta_order_id, contracts: patch.contracts,
      });
    } catch (e) {
      liveError = e.message;
      await db.updateOne("active_trades", { id: position.id }, {
        order_status: "REJECTED", reject_reason: liveError,
      });
      position.order_status = "REJECTED";
      position.reject_reason = liveError;
      await audit(db, req, "order.reject", { position_id: position.id, reason: liveError });
    }
  }

  broadcast(req.user.id, { type: "position.update", position });
  res.json({ ok: true, position_id: position.id, position, live, live_error: liveError });
});



app.get("/api/signals", async (req, res) => {
  const status = req.query.status ?? "pending";
  const rows = await db.find(
    "trade_signals",
    { user_id: req.user.id, status },
    { sort: { created_at: -1 } },
  );
  res.json(rows);
});

// Signals history — pagination + filters + aggregate hit-rate stats.
app.get("/api/signals/history", async (req, res) => {
  const {
    q = "", side = "", outcome = "", from = "", to = "",
    algo = "", minConfidence = "",
    sort = "created_at", dir = "desc", page = "1", limit = "20",
  } = req.query;

  const all = await db.find("trade_signals", { user_id: req.user.id }, { sort: { created_at: -1 } });

  const norm = (s) => String(s ?? "").toLowerCase();
  const nowTs = Date.now();
  const deriveOutcome = (s) => {
    if (s.resolved_outcome) return s.resolved_outcome;
    if (s.status === "rejected") return "rejected";
    if (s.status === "expired") return "expired";
    const exp = s.expires_at ? Date.parse(s.expires_at) : NaN;
    if (Number.isFinite(exp) && exp < nowTs && (s.status === "pending" || !s.status)) return "expired";
    if (s.status === "approved") return "approved";
    return "pending";
  };
  const fromTs = from ? Date.parse(from) : null;
  const toTs = to ? Date.parse(to) : null;
  const minConf = minConfidence !== "" ? Number(minConfidence) : null;
  const algoList = String(algo || "").split(",").map((a) => a.trim()).filter(Boolean);

  const filtered = all
    .map((s) => ({ ...s, algo: s.algo ?? "confluence", outcome: deriveOutcome(s) }))
    .filter((s) => {
      if (q && !norm(s.coin_symbol).includes(norm(q))) return false;
      if (side && s.position_side !== side) return false;
      if (outcome && s.outcome !== outcome) return false;
      if (algoList.length && !algoList.includes(s.algo)) return false;
      if (minConf != null && Number.isFinite(minConf) && (s.confidence ?? 0) * 100 < minConf) return false;
      const ts = Date.parse(s.created_at ?? 0);
      if (fromTs && ts < fromTs) return false;
      if (toTs && ts > toTs) return false;
      return true;
    });

  const counts = { target_hit: 0, stop_hit: 0, expired: 0, rejected: 0, approved: 0, pending: 0 };
  for (const s of filtered) counts[s.outcome] = (counts[s.outcome] ?? 0) + 1;
  const resolved = counts.target_hit + counts.stop_hit + counts.expired;
  const stats = {
    total: filtered.length,
    ...counts,
    resolved,
    hit_rate_pct: resolved ? +((counts.target_hit / resolved) * 100).toFixed(2) : 0,
    win_over_total_pct: filtered.length ? +((counts.target_hit / filtered.length) * 100).toFixed(2) : 0,
  };

  const sortKey = ["created_at", "coin_symbol", "outcome", "confidence", "algo"].includes(String(sort)) ? String(sort) : "created_at";
  const sortDir = String(dir) === "asc" ? 1 : -1;
  filtered.sort((a, b) => {
    const av = a[sortKey] ?? "";
    const bv = b[sortKey] ?? "";
    if (av < bv) return -1 * sortDir;
    if (av > bv) return 1 * sortDir;
    return 0;
  });

  const pageNum = Math.max(1, parseInt(String(page), 10) || 1);
  const pageSize = Math.min(100, Math.max(1, parseInt(String(limit), 10) || 20));
  const start = (pageNum - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  res.json({ items, total: filtered.length, page: pageNum, pageSize, stats });
});

// Per-algorithm comparison across the same filter set (excluding algo filter).
app.get("/api/signals/algo-stats", async (req, res) => {
  const { q = "", side = "", from = "", to = "", minConfidence = "" } = req.query;
  const all = await db.find("trade_signals", { user_id: req.user.id }, { sort: { created_at: -1 } });
  const norm = (s) => String(s ?? "").toLowerCase();
  const nowTs = Date.now();
  const deriveOutcome = (s) => {
    if (s.resolved_outcome) return s.resolved_outcome;
    if (s.status === "rejected") return "rejected";
    if (s.status === "expired") return "expired";
    const exp = s.expires_at ? Date.parse(s.expires_at) : NaN;
    if (Number.isFinite(exp) && exp < nowTs && (s.status === "pending" || !s.status)) return "expired";
    if (s.status === "approved") return "approved";
    return "pending";
  };
  const fromTs = from ? Date.parse(from) : null;
  const toTs = to ? Date.parse(to) : null;
  const minConf = minConfidence !== "" ? Number(minConfidence) : null;

  const rows = all.map((s) => ({ ...s, algo: s.algo ?? "confluence", outcome: deriveOutcome(s) })).filter((s) => {
    if (q && !norm(s.coin_symbol).includes(norm(q))) return false;
    if (side && s.position_side !== side) return false;
    if (minConf != null && Number.isFinite(minConf) && (s.confidence ?? 0) * 100 < minConf) return false;
    const ts = Date.parse(s.created_at ?? 0);
    if (fromTs && ts < fromTs) return false;
    if (toTs && ts > toTs) return false;
    return true;
  });

  const byAlgo = {};
  for (const s of rows) {
    const k = s.algo;
    if (!byAlgo[k]) byAlgo[k] = { algo: k, algo_name: s.algo_name ?? k, total: 0, target_hit: 0, stop_hit: 0, expired: 0, pending: 0, approved: 0, rejected: 0, confSum: 0 };
    const b = byAlgo[k];
    b.total++;
    b[s.outcome] = (b[s.outcome] ?? 0) + 1;
    b.confSum += Number(s.confidence ?? 0);
  }
  const items = Object.values(byAlgo).map((b) => {
    const resolved = b.target_hit + b.stop_hit + b.expired;
    return {
      algo: b.algo,
      algo_name: b.algo_name,
      total: b.total,
      target_hit: b.target_hit,
      stop_hit: b.stop_hit,
      expired: b.expired,
      pending: b.pending,
      resolved,
      avg_confidence_pct: b.total ? +((b.confSum / b.total) * 100).toFixed(2) : 0,
      hit_rate_pct: resolved ? +((b.target_hit / resolved) * 100).toFixed(2) : 0,
      win_over_total_pct: b.total ? +((b.target_hit / b.total) * 100).toFixed(2) : 0,
    };
  }).sort((a, b) => b.hit_rate_pct - a.hit_rate_pct || b.total - a.total);

  res.json({ items });
});

app.post("/api/signals/:id/approve", denyDuringImpersonation, async (req, res) => {
  const s = await db.findOne("trade_signals", { id: req.params.id });
  if (!s || s.user_id !== req.user.id) return res.status(404).json({ error: "Not found" });
  // Optional per-approval overrides sent from the pending signal card.
  const body = req.body ?? {};
  const overrideType = body.order_sizing_type === "PERCENTAGE" || body.order_sizing_type === "FIXED_AMOUNT"
    ? body.order_sizing_type : null;
  const overrideSize = body.order_size_value != null && Number(body.order_size_value) > 0
    ? Number(body.order_size_value) : null;
  const overrideLev = body.leverage != null && Number(body.leverage) > 0
    ? Number(body.leverage) : null;
  await db.updateOne("trade_signals", { id: s.id }, { status: "approved" });
  const position = await db.insert("active_trades", {
    user_id: req.user.id,
    coin_symbol: s.coin_symbol,
    position_side: s.position_side,
    order_sizing_type: overrideType ?? s.order_sizing_type,
    order_size_value: overrideSize ?? s.order_size_value,
    leverage: overrideLev ?? s.leverage,
    entry_price: s.entry_price,
    stop_loss: s.stop_loss,
    take_profit: s.take_profit,
    max_wait_time_minutes: 60,
    current_status: "OPEN",
    order_status: "SUBMITTED",
    execution_mode: "paper",
    signal_id: s.id,
    timestamp: new Date().toISOString(),
  });
  await audit(db, req, "signal.approve", { signal_id: s.id, position_id: position.id, coin: s.coin_symbol, override: { order_sizing_type: overrideType, order_size_value: overrideSize, leverage: overrideLev } });

  let live = null, liveError = null;
  if (await isLiveEnabled(db, req.user.id)) {
    try {
      const patch = await submitLiveOrder({ db, userId: req.user.id, position });
      const updated = await db.updateOne("active_trades", { id: position.id }, patch);
      Object.assign(position, updated ?? patch);
      live = patch;
      await audit(db, req, "order.submit", {
        position_id: position.id, delta_order_id: patch.delta_order_id, contracts: patch.contracts, signal_id: s.id,
      });
    } catch (e) {
      liveError = e.message;
      await db.updateOne("active_trades", { id: position.id }, {
        order_status: "REJECTED", reject_reason: liveError,
      });
      position.order_status = "REJECTED";
      position.reject_reason = liveError;
      await audit(db, req, "order.reject", { position_id: position.id, reason: liveError, signal_id: s.id });
    }
  }

  broadcast(req.user.id, { type: "position.update", position });
  res.json({ ok: true, position_id: position.id, position, live, live_error: liveError });
});

app.post("/api/signals/:id/reject", denyDuringImpersonation, async (req, res) => {
  const s = await db.findOne("trade_signals", { id: req.params.id });
  if (!s || s.user_id !== req.user.id) return res.status(404).json({ error: "Not found" });
  await db.updateOne("trade_signals", { id: s.id }, { status: "rejected", reject_reason: req.body?.reason });
  await audit(db, req, "signal.reject", { signal_id: s.id, reason: req.body?.reason });
  broadcast(req.user.id, { type: "signal.expired", signal_id: s.id });
  res.json({ ok: true });
});

// --------------------------- HTTP + WS ---------------------------
const server = app.listen(PORT, () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
  console.log(`[server] db driver: ${process.env.DB_DRIVER ?? "mongo"}`);
});

const wss = new WebSocketServer({ server, path: "/ws" });
wss.on("connection", (ws, req) => {
  const url = new URL(req.url, "http://x");
  const token = url.searchParams.get("token");
  const payload = token ? verifyToken(token) : null;
  if (!payload) {
    try { ws.send(JSON.stringify({ type: "error", error: "unauthenticated" })); } catch { /* noop */ }
    ws.close();
    return;
  }
  ws.userId = payload.sub;
  ws.isAlive = true;
  ws.on("pong", () => { ws.isAlive = true; });
  ws.on("message", (buf) => {
    // App-level ping/pong keeps browsers (which can't send WS control frames) alive across proxies.
    try {
      const msg = JSON.parse(buf.toString());
      if (msg && msg.type === "ping") {
        ws.isAlive = true;
        ws.send(JSON.stringify({ type: "pong", ts: Date.now() }));
      }
    } catch { /* ignore non-JSON */ }
  });
  ws.on("error", () => { try { ws.terminate(); } catch { /* noop */ } });
  ws.send(JSON.stringify({ type: "hello", ts: Date.now() }));
});

// Terminate sockets that stop responding to pings (idle proxy timeouts, half-open TCP, etc.)
const wsHeartbeat = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.isAlive === false) { try { ws.terminate(); } catch { /* noop */ } return; }
    ws.isAlive = false;
    try { ws.ping(); } catch { /* noop */ }
  });
}, 30_000);
wss.on("close", () => clearInterval(wsHeartbeat));

function broadcast(userId, evt) {
  const msg = JSON.stringify(evt);
  wss.clients.forEach((c) => {
    if (c.readyState === 1 && c.userId === userId) c.send(msg);
  });
}


// --------------------------- Signal engine ---------------------------
const stopSignals =
  process.env.SIGNAL_ENGINE === "0"
    ? null
    : startSignalEngine({ db, broadcast, log: console });

// --------------------------- Order reconciliation ---------------------------
const stopRecon =
  process.env.DELTA_LIVE_ORDERS === "1"
    ? startOrderReconciliation({ db, broadcast, log: console })
    : null;

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, async () => {
    stopSignals?.();
    stopRecon?.();
    server.close();
    await db.close();
    process.exit(0);
  });
}
