// Multi-algorithm signal library.
// Each algo takes candles ascending: [{open,high,low,close,volume,time}]
// and returns { side, entry, sl, tp, atr, confidence, reasons } | null.
import pkg from "technicalindicators";
const { EMA, RSI, MACD, BollingerBands, ATR, Stochastic } = pkg;

const DEFAULTS = {
  emaFast: 20, emaSlow: 50, rsiPeriod: 14,
  bbPeriod: 20, bbStdDev: 2, atrPeriod: 14,
  slAtrMult: 1.5, tpAtrMult: 2.5,
};

const last = (a) => a?.[a.length - 1];
const prev = (a) => a?.[a.length - 2];

function baseSeries(candles, c) {
  const close = candles.map((k) => +k.close);
  const high = candles.map((k) => +k.high);
  const low = candles.map((k) => +k.low);
  const emaFast = EMA.calculate({ period: c.emaFast, values: close });
  const emaSlow = EMA.calculate({ period: c.emaSlow, values: close });
  const rsi = RSI.calculate({ period: c.rsiPeriod, values: close });
  const macd = MACD.calculate({
    values: close, fastPeriod: 12, slowPeriod: 26, signalPeriod: 9,
    SimpleMAOscillator: false, SimpleMASignal: false,
  });
  const bb = BollingerBands.calculate({ period: c.bbPeriod, stdDev: c.bbStdDev, values: close });
  const atr = ATR.calculate({ period: c.atrPeriod, high, low, close });
  const stoch = Stochastic.calculate({ high, low, close, period: 14, signalPeriod: 3 });
  return { close, high, low, emaFast, emaSlow, rsi, macd, bb, atr, stoch };
}

function slTp(side, entry, atr, c) {
  const sl = side === "LONG" ? entry - c.slAtrMult * atr : entry + c.slAtrMult * atr;
  const tp = side === "LONG" ? entry + c.tpAtrMult * atr : entry - c.tpAtrMult * atr;
  return { sl: +sl.toFixed(6), tp: +tp.toFixed(6) };
}

function pack(side, price, atr, confidence, reasons, c) {
  const { sl, tp } = slTp(side, price, atr, c);
  return {
    side, entry: +price.toFixed(6), sl, tp,
    atr: +atr.toFixed(6),
    confidence: +Math.min(1, Math.max(0, confidence)).toFixed(3),
    reasons,
  };
}

// -- Algorithms ---------------------------------------------------------

// 1. Multi-indicator confluence (original engine).
function algoConfluence(candles, c) {
  if (candles.length < Math.max(c.emaSlow, c.bbPeriod, c.atrPeriod) + 5) return null;
  const s = baseSeries(candles, c);
  const eF = last(s.emaFast), eS = last(s.emaSlow), rsiNow = last(s.rsi);
  const macdNow = last(s.macd), macdPrev = prev(s.macd);
  const bbNow = last(s.bb), atrNow = last(s.atr), price = last(s.close);
  if (![eF, eS, rsiNow, atrNow].every(Number.isFinite) || !macdNow || !bbNow) return null;
  const L = [], S = [];
  if (eF > eS) L.push({ w: 0.30, why: `EMA${c.emaFast}>EMA${c.emaSlow}` });
  if (eF < eS) S.push({ w: 0.30, why: `EMA${c.emaFast}<EMA${c.emaSlow}` });
  const h = macdNow.histogram ?? 0, hp = macdPrev?.histogram ?? 0;
  if (h > 0 && h >= hp) L.push({ w: 0.25, why: "MACD hist rising" });
  if (h < 0 && h <= hp) S.push({ w: 0.25, why: "MACD hist falling" });
  if (rsiNow >= 45 && rsiNow <= 70) L.push({ w: 0.20, why: `RSI ${rsiNow.toFixed(1)} bull` });
  if (rsiNow >= 30 && rsiNow <= 55) S.push({ w: 0.20, why: `RSI ${rsiNow.toFixed(1)} bear` });
  if (price > bbNow.middle && price < bbNow.upper) L.push({ w: 0.15, why: "Price>BB mid" });
  if (price < bbNow.middle && price > bbNow.lower) S.push({ w: 0.15, why: "Price<BB mid" });
  const cp = s.close[s.close.length - 2];
  if (price > cp) L.push({ w: 0.10, why: "Positive tick" });
  if (price < cp) S.push({ w: 0.10, why: "Negative tick" });
  const ls = L.reduce((a, r) => a + r.w, 0), ss = S.reduce((a, r) => a + r.w, 0);
  const side = ls > ss ? "LONG" : "SHORT";
  const conf = Math.max(ls, ss);
  return pack(side, price, atrNow, conf, (side === "LONG" ? L : S).map((r) => r.why), c);
}

// 2. EMA fast/slow crossover with fresh cross detection.
function algoEmaCross(candles, c) {
  const s = baseSeries(candles, c);
  const price = last(s.close), atrNow = last(s.atr);
  const eF = last(s.emaFast), eS = last(s.emaSlow);
  const eFp = prev(s.emaFast), eSp = prev(s.emaSlow);
  if (![eF, eS, eFp, eSp, atrNow].every(Number.isFinite)) return null;
  const crossedUp = eFp <= eSp && eF > eS;
  const crossedDown = eFp >= eSp && eF < eS;
  if (!crossedUp && !crossedDown) return null;
  const side = crossedUp ? "LONG" : "SHORT";
  const strength = Math.min(1, Math.abs(eF - eS) / (atrNow || 1));
  const conf = 0.55 + 0.35 * strength;
  return pack(side, price, atrNow, conf, [
    `EMA${c.emaFast}/${c.emaSlow} cross ${side}`,
    `Δ/ATR=${strength.toFixed(2)}`,
  ], c);
}

// 3. RSI reversal from oversold / overbought.
function algoRsiReversal(candles, c) {
  const s = baseSeries(candles, c);
  const r0 = last(s.rsi), r1 = prev(s.rsi);
  const price = last(s.close), atrNow = last(s.atr);
  if (![r0, r1, atrNow].every(Number.isFinite)) return null;
  let side = null, base = 0;
  if (r1 < 30 && r0 >= 30) { side = "LONG"; base = 30 - Math.min(r1, 30); }
  else if (r1 > 70 && r0 <= 70) { side = "SHORT"; base = Math.max(r1, 70) - 70; }
  if (!side) return null;
  const conf = 0.55 + Math.min(0.35, base / 30);
  return pack(side, price, atrNow, conf, [`RSI reversal from ${r1.toFixed(1)}→${r0.toFixed(1)}`], c);
}

// 4. MACD zero-line + signal cross.
function algoMacdMomentum(candles, c) {
  const s = baseSeries(candles, c);
  const m0 = last(s.macd), m1 = prev(s.macd);
  const price = last(s.close), atrNow = last(s.atr);
  if (!m0 || !m1 || !Number.isFinite(atrNow)) return null;
  const h0 = m0.histogram ?? 0, h1 = m1.histogram ?? 0;
  const up = h1 <= 0 && h0 > 0;
  const dn = h1 >= 0 && h0 < 0;
  if (!up && !dn) return null;
  const side = up ? "LONG" : "SHORT";
  const strength = Math.min(1, Math.abs(h0) / (atrNow || 1));
  const conf = 0.55 + 0.3 * strength;
  return pack(side, price, atrNow, conf, [`MACD hist flip ${side}`, `|h|/ATR=${strength.toFixed(2)}`], c);
}

// 5. Bollinger-band mean reversion.
function algoBbReversion(candles, c) {
  const s = baseSeries(candles, c);
  const bb0 = last(s.bb), bb1 = prev(s.bb);
  const price = last(s.close), pricePrev = prev(s.close), atrNow = last(s.atr);
  if (!bb0 || !bb1 || !Number.isFinite(atrNow)) return null;
  const rsiNow = last(s.rsi) ?? 50;
  // Price closed back inside the bands after being outside.
  const upLong = pricePrev <= bb1.lower && price > bb0.lower && rsiNow < 45;
  const upShort = pricePrev >= bb1.upper && price < bb0.upper && rsiNow > 55;
  if (!upLong && !upShort) return null;
  const side = upLong ? "LONG" : "SHORT";
  const width = (bb0.upper - bb0.lower) / (bb0.middle || 1);
  const conf = 0.55 + Math.min(0.3, width * 4);
  return pack(side, price, atrNow, conf, [`BB reversion ${side}`, `RSI ${rsiNow.toFixed(1)}`], c);
}

// 6. Stochastic %K/%D cross in extreme zone.
function algoStochastic(candles, c) {
  const s = baseSeries(candles, c);
  const st0 = last(s.stoch), st1 = prev(s.stoch);
  const price = last(s.close), atrNow = last(s.atr);
  if (!st0 || !st1 || !Number.isFinite(atrNow)) return null;
  const up = st1.k <= st1.d && st0.k > st0.d && st0.k < 30;
  const dn = st1.k >= st1.d && st0.k < st0.d && st0.k > 70;
  if (!up && !dn) return null;
  const side = up ? "LONG" : "SHORT";
  const conf = 0.55 + (up ? (30 - st0.k) / 60 : (st0.k - 70) / 60);
  return pack(side, price, atrNow, conf, [`Stoch %K/%D ${side} @ ${st0.k.toFixed(1)}`], c);
}

export const ALGOS = [
  { id: "confluence",   name: "Multi-indicator Confluence", run: algoConfluence },
  { id: "ema_cross",    name: "EMA Cross",                  run: algoEmaCross },
  { id: "rsi_reversal", name: "RSI Reversal",               run: algoRsiReversal },
  { id: "macd_momentum",name: "MACD Momentum",              run: algoMacdMomentum },
  { id: "bb_reversion", name: "Bollinger Reversion",        run: algoBbReversion },
  { id: "stochastic",   name: "Stochastic Cross",           run: algoStochastic },
];

export function runAllAlgos(candles, cfg = {}) {
  const c = { ...DEFAULTS, ...cfg };
  if (!Array.isArray(candles) || candles.length < 60) return [];
  const out = [];
  for (const a of ALGOS) {
    try {
      const r = a.run(candles, c);
      if (r) out.push({ ...r, algo: a.id, algo_name: a.name });
    } catch { /* ignore per-algo error */ }
  }
  return out;
}

// Back-compat export used elsewhere in the codebase.
export function computeSetup(candles, cfg = {}) {
  const c = { ...DEFAULTS, minConfidence: 0.55, ...cfg };
  const r = algoConfluence(candles, c);
  if (!r || r.confidence < c.minConfidence) return null;
  return { ...r, algo: "confluence", algo_name: "Multi-indicator Confluence" };
}
