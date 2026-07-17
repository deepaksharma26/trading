import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/trend-matrix-prefs-Cbv-U9lw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var COIN_RISK_LEVELS = [
	"safe",
	"moderate",
	"vulnerable"
];
var SAFE = /* @__PURE__ */ new Set([
	"BTC",
	"ETH",
	"XBT"
]);
var MODERATE = /* @__PURE__ */ new Set([
	"SOL",
	"BNB",
	"XRP",
	"ADA",
	"AVAX",
	"DOT",
	"LINK",
	"MATIC",
	"POL",
	"LTC",
	"TRX",
	"DOGE",
	"ATOM",
	"NEAR",
	"ARB",
	"OP",
	"TON",
	"UNI",
	"ICP",
	"XLM",
	"BCH",
	"FIL",
	"APT",
	"SUI",
	"HBAR",
	"INJ",
	"AAVE",
	"ETC",
	"XMR",
	"TAO",
	"SEI",
	"RUNE",
	"IMX",
	"LDO",
	"MKR",
	"RENDER",
	"PEPE",
	"SHIB",
	"WLD",
	"STX",
	"FTM",
	"ALGO",
	"VET",
	"GRT"
]);
/** Extract the base asset from Delta perpetual/spot symbols. */
function baseAsset(symbol) {
	const stripped = String(symbol ?? "").toUpperCase().replace(/[-_/].*$/, "");
	for (const q of [
		"USDT",
		"USDC",
		"USD",
		"BUSD",
		"INR"
	]) if (stripped.endsWith(q) && stripped.length > q.length) return stripped.slice(0, -q.length);
	return stripped;
}
function getCoinRisk(symbol) {
	const base = baseAsset(symbol);
	if (SAFE.has(base)) return "safe";
	if (MODERATE.has(base)) return "moderate";
	return "vulnerable";
}
var RISK_META = {
	safe: {
		label: "Safe",
		short: "S",
		tone: "border-emerald-400/50 bg-emerald-500/10 text-emerald-300",
		dot: "bg-emerald-400",
		description: "Deep liquidity, tight spreads (BTC, ETH)."
	},
	moderate: {
		label: "Moderate",
		short: "M",
		tone: "border-amber-400/50 bg-amber-500/10 text-amber-300",
		dot: "bg-amber-400",
		description: "Established majors — normal volatility."
	},
	vulnerable: {
		label: "Vulnerable",
		short: "V",
		tone: "border-rose-400/50 bg-rose-500/10 text-rose-300",
		dot: "bg-rose-400",
		description: "Low-cap / illiquid — higher slippage and gap risk."
	}
};
var KEY = "delta-terminal:allowed-risk-levels";
var DEFAULT = [
	"safe",
	"moderate",
	"vulnerable"
];
function read() {
	if (typeof window === "undefined") return DEFAULT;
	try {
		const raw = window.localStorage.getItem(KEY);
		if (!raw) return DEFAULT;
		const arr = JSON.parse(raw);
		if (!Array.isArray(arr)) return DEFAULT;
		const filtered = arr.filter((x) => x === "safe" || x === "moderate" || x === "vulnerable");
		return filtered.length ? filtered : DEFAULT;
	} catch {
		return DEFAULT;
	}
}
function isRiskAllowed(symbol) {
	return read().includes(getCoinRisk(symbol));
}
function useAllowedRiskLevels() {
	const [levels, setLevels] = (0, import_react.useState)(() => read());
	(0, import_react.useEffect)(() => {
		const sync = () => setLevels(read());
		window.addEventListener("storage", sync);
		window.addEventListener("delta-terminal:prefs-changed", sync);
		return () => {
			window.removeEventListener("storage", sync);
			window.removeEventListener("delta-terminal:prefs-changed", sync);
		};
	}, []);
	const write = (next) => {
		const uniq = Array.from(new Set(next));
		const value = uniq.length ? uniq : DEFAULT;
		window.localStorage.setItem(KEY, JSON.stringify(value));
		window.dispatchEvent(new Event("delta-terminal:prefs-changed"));
		setLevels(value);
	};
	return {
		levels,
		toggle: (l) => write(levels.includes(l) ? levels.filter((x) => x !== l) : [...levels, l]),
		set: write
	};
}
var FAV_KEY = "delta-terminal-trend-favorites";
var COUNT_KEY = "delta-terminal-trend-count";
var EVT = "trend-matrix-prefs-changed";
function readFavs() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(FAV_KEY);
		if (!raw) return [];
		const arr = JSON.parse(raw);
		return Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : [];
	} catch {
		return [];
	}
}
function readCount() {
	if (typeof window === "undefined") return 12;
	const raw = window.localStorage.getItem(COUNT_KEY);
	const n = raw ? Number(raw) : 12;
	if (!Number.isFinite(n)) return 12;
	return Math.min(60, Math.max(4, Math.round(n)));
}
function broadcast() {
	if (typeof window !== "undefined") window.dispatchEvent(new Event(EVT));
}
function useTrendMatrixPrefs() {
	const [favorites, setFavorites] = (0, import_react.useState)(() => readFavs());
	const [coinCount, setCoinCountState] = (0, import_react.useState)(() => readCount());
	(0, import_react.useEffect)(() => {
		const sync = () => {
			setFavorites(readFavs());
			setCoinCountState(readCount());
		};
		window.addEventListener(EVT, sync);
		window.addEventListener("storage", sync);
		return () => {
			window.removeEventListener(EVT, sync);
			window.removeEventListener("storage", sync);
		};
	}, []);
	return {
		favorites,
		coinCount,
		toggleFavorite: (0, import_react.useCallback)((symbol) => {
			const current = readFavs();
			const next = current.includes(symbol) ? current.filter((s) => s !== symbol) : [...current, symbol];
			window.localStorage.setItem(FAV_KEY, JSON.stringify(next));
			broadcast();
		}, []),
		removeFavorite: (0, import_react.useCallback)((symbol) => {
			const next = readFavs().filter((s) => s !== symbol);
			window.localStorage.setItem(FAV_KEY, JSON.stringify(next));
			broadcast();
		}, []),
		setCoinCount: (0, import_react.useCallback)((n) => {
			const clamped = Math.min(60, Math.max(4, Math.round(n)));
			window.localStorage.setItem(COUNT_KEY, String(clamped));
			broadcast();
		}, [])
	};
}
function openChartForSymbol(symbol) {
	if (typeof window !== "undefined") window.sessionStorage.setItem("chart:symbol", symbol);
}
//#endregion
export { openChartForSymbol as a, isRiskAllowed as i, RISK_META as n, useAllowedRiskLevels as o, getCoinRisk as r, useTrendMatrixPrefs as s, COIN_RISK_LEVELS as t };
