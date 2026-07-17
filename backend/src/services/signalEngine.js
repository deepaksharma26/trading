// Signal engine — fetches Delta candles, runs indicator confluence,
// writes trade_signals rows, and resolves outcomes off live prices.
import { runAllAlgos } from "./indicators.js";

const DEFAULT_UNIVERSE = [
  "BTCUSD", "ETHUSD", "SOLUSD", "XRPUSD", "AVAXUSD", "DOGEUSD", "LINKUSD",
  "MATICUSD", "ADAUSD", "DOTUSD", "LTCUSD", "BCHUSD", "ATOMUSD", "NEARUSD",
  "APTUSD", "ARBUSD", "OPUSD", "SUIUSD", "TIAUSD", "SEIUSD",
];
const DEFAULT_TIMEFRAMES = ["5m", "15m", "1h"];
const TF_SECONDS = { "1m": 60, "3m": 180, "5m": 300, "15m": 900, "30m": 1800, "1h": 3600, "4h": 14400, "1d": 86400 };

const REGION_BASE = (r) => (r === "global" ? "https://api.delta.exchange" : "https://api.india.delta.exchange");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchCandles(symbol, resolution, region = "india") {
  const now = Math.floor(Date.now() / 1000);
  const span = (TF_SECONDS[resolution] ?? 300) * 200;
  const url = `${REGION_BASE(region)}/v2/history/candles?symbol=${symbol}&resolution=${resolution}&start=${now - span}&end=${now}`;
  const res = await fetch(url, { headers: { "User-Agent": "delta-terminal/1.0" } });
  if (!res.ok) throw new Error(`candles ${res.status}`);
  const json = await res.json();
  const rows = json?.result ?? [];
  // API returns most-recent first; algorithm expects ascending.
  return rows
    .map((k) => ({ time: k.time, open: +k.open, high: +k.high, low: +k.low, close: +k.close, volume: +k.volume }))
    .sort((a, b) => a.time - b.time);
}

async function fetchMark(symbol, region = "india") {
  const url = `${REGION_BASE(region)}/v2/tickers/${symbol}`;
  const res = await fetch(url, { headers: { "User-Agent": "delta-terminal/1.0" } });
  if (!res.ok) return null;
  const json = await res.json();
  const r = json?.result;
  const p = Number(r?.mark_price ?? r?.close ?? r?.spot_price);
  return Number.isFinite(p) ? p : null;
}

async function activeUsers(db) {
  // Anyone with a user profile linked to Delta receives signals.
  const profiles = await db.find("user_profiles", {});
  const linked = profiles.filter((p) => p.delta_api_key_enc);
  if (linked.length === 0) {
    // Fallback: at least emit for the super admin so the UI has data.
    const admin = await db.findOne("users", { is_super_admin: true });
    return admin ? [admin.id] : [];
  }
  return linked.map((p) => p.user_id);
}

async function alreadyRecentSignal(db, userId, coin, side, timeframe, algo, cooldownMin) {
  const rows = await db.find("trade_signals", { user_id: userId, coin_symbol: coin, position_side: side });
  const cutoff = Date.now() - cooldownMin * 60_000;
  return rows.some((r) => {
    const t = Date.parse(r.created_at ?? 0);
    return Number.isFinite(t) && t > cutoff
      && (r.timeframe ?? timeframe) === timeframe
      && (r.algo ?? "confluence") === algo
      && !r.resolved_outcome && r.status !== "rejected";
  });
}

export function startSignalEngine({ db, broadcast, log = console }) {
  const cfg = {
    universe: (process.env.SIGNAL_UNIVERSE?.split(",").map((s) => s.trim()).filter(Boolean)) ?? DEFAULT_UNIVERSE,
    timeframes: (process.env.SIGNAL_TIMEFRAMES?.split(",").map((s) => s.trim()).filter(Boolean)) ?? DEFAULT_TIMEFRAMES,
    intervalMs: Number(process.env.SIGNAL_INTERVAL_MS ?? 60_000),
    cooldownMin: Number(process.env.SIGNAL_COOLDOWN_MIN ?? 30),
    expiryMin: Number(process.env.SIGNAL_EXPIRY_MIN ?? 240),
    minConfidence: Number(process.env.SIGNAL_MIN_CONFIDENCE ?? 0.55),
    region: process.env.DELTA_REGION ?? "india",
    stagger: Number(process.env.SIGNAL_STAGGER_MS ?? 250),
  };

  let stopping = false;

  async function tick() {
    const users = await activeUsers(db);
    if (!users.length) return;
    let produced = 0;
    for (const symbol of cfg.universe) {
      for (const tf of cfg.timeframes) {
        try {
          const candles = await fetchCandles(symbol, tf, cfg.region);
          const setups = runAllAlgos(candles).filter((x) => x.confidence >= cfg.minConfidence);
          if (!setups.length) continue;
          for (const setup of setups) {
            for (const userId of users) {
              if (await alreadyRecentSignal(db, userId, symbol, setup.side, tf, setup.algo, cfg.cooldownMin)) continue;
              const now = new Date();
              const row = await db.insert("trade_signals", {
                user_id: userId,
                coin_symbol: symbol,
                position_side: setup.side,
                timeframe: tf,
                algo: setup.algo,
                algo_name: setup.algo_name,
                entry_price: setup.entry,
                stop_loss: setup.sl,
                take_profit: setup.tp,
                leverage: 5,
                confidence: setup.confidence,
                order_sizing_type: "percent_equity",
                order_size_value: 2,
                status: "pending",
                reasons: setup.reasons,
                created_at: now.toISOString(),
                expires_at: new Date(now.getTime() + cfg.expiryMin * 60_000).toISOString(),
              });
              produced++;
              broadcast?.(userId, { type: "signal.new", signal: row });
            }
          }
        } catch (e) {
          log.warn?.(`[signals] ${symbol} ${tf}: ${e.message}`);
        }
        await sleep(cfg.stagger);
        if (stopping) return;
      }
    }
    if (produced) log.log?.(`[signals] produced ${produced} new signals`);
  }

  async function resolveTick() {
    const open = await db.find("trade_signals", {});
    const unresolved = open.filter((s) => !s.resolved_outcome && (s.status === "pending" || s.status === "approved"));
    const symbols = [...new Set(unresolved.map((s) => s.coin_symbol))];
    const marks = {};
    for (const sym of symbols) {
      marks[sym] = await fetchMark(sym, cfg.region);
      await sleep(cfg.stagger);
      if (stopping) return;
    }
    for (const s of unresolved) {
      const mark = marks[s.coin_symbol];
      if (!Number.isFinite(mark)) continue;
      const hitTP = s.position_side === "LONG" ? mark >= s.take_profit : mark <= s.take_profit;
      const hitSL = s.position_side === "LONG" ? mark <= s.stop_loss : mark >= s.stop_loss;
      let outcome = null;
      if (hitTP) outcome = "target_hit";
      else if (hitSL) outcome = "stop_hit";
      else if (s.expires_at && Date.parse(s.expires_at) < Date.now()) outcome = "expired";
      if (!outcome) continue;
      await db.updateOne("trade_signals", { id: s.id }, {
        resolved_outcome: outcome,
        resolved_at: new Date().toISOString(),
        resolved_price: mark,
        status: outcome === "expired" ? "expired" : s.status,
      });
      broadcast?.(s.user_id, { type: "signal.resolved", signal_id: s.id, outcome, price: mark });
    }
  }

  const t1 = setInterval(() => tick().catch((e) => log.warn?.(`[signals] tick err: ${e.message}`)), cfg.intervalMs);
  const t2 = setInterval(() => resolveTick().catch((e) => log.warn?.(`[signals] resolve err: ${e.message}`)), 30_000);
  // Fire once immediately.
  tick().catch((e) => log.warn?.(`[signals] initial tick err: ${e.message}`));

  log.log?.(`[signals] engine started (${cfg.universe.length} symbols × ${cfg.timeframes.length} tfs, every ${cfg.intervalMs}ms)`);

  return () => {
    stopping = true;
    clearInterval(t1);
    clearInterval(t2);
  };
}
