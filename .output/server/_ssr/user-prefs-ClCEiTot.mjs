import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/user-prefs-ClCEiTot.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var SIGNALS_PAGE_SIZE_KEY = "delta-terminal:signals-page-size";
var ALLOWED_PAGE_SIZES = [
	10,
	20,
	50,
	100
];
var SIGNALS_PAGE_SIZE_OPTIONS = ALLOWED_PAGE_SIZES;
function readPageSize() {
	if (typeof window === "undefined") return 10;
	const raw = Number(window.localStorage.getItem(SIGNALS_PAGE_SIZE_KEY));
	return ALLOWED_PAGE_SIZES.includes(raw) ? raw : 10;
}
/** Reactive hook — updates when other tabs (or Settings) change the value. */
function useSignalsPageSize() {
	const [n, setN] = (0, import_react.useState)(() => readPageSize());
	(0, import_react.useEffect)(() => {
		const onStorage = (e) => {
			if (e.key === SIGNALS_PAGE_SIZE_KEY) setN(readPageSize());
		};
		const onCustom = () => setN(readPageSize());
		window.addEventListener("storage", onStorage);
		window.addEventListener("delta-terminal:prefs-changed", onCustom);
		return () => {
			window.removeEventListener("storage", onStorage);
			window.removeEventListener("delta-terminal:prefs-changed", onCustom);
		};
	}, []);
	const set = (next) => {
		window.localStorage.setItem(SIGNALS_PAGE_SIZE_KEY, String(next));
		window.dispatchEvent(new Event("delta-terminal:prefs-changed"));
		setN(next);
	};
	return [n, set];
}
var LIMIT_ACTIVE_KEY = "delta-terminal:limit-active";
var LIMIT_DAILY_KEY = "delta-terminal:limit-daily";
var TRADES_LOG_KEY = "delta-terminal:trades-initiated";
function parseLimit(raw) {
	if (raw == null) return null;
	const s = raw.trim();
	if (!s) return null;
	const n = Number(s);
	return Number.isFinite(n) && n > 0 ? Math.floor(n) : null;
}
function readLimits() {
	if (typeof window === "undefined") return {
		maxActive: null,
		maxPerDay: null
	};
	return {
		maxActive: parseLimit(window.localStorage.getItem(LIMIT_ACTIVE_KEY)),
		maxPerDay: parseLimit(window.localStorage.getItem(LIMIT_DAILY_KEY))
	};
}
function getTradeLimits() {
	return readLimits();
}
/** Reactive hook — accepts raw strings so an empty input means "unlimited". */
function useTradeLimits() {
	const [activeRaw, setActiveRaw] = (0, import_react.useState)(() => typeof window === "undefined" ? "" : window.localStorage.getItem(LIMIT_ACTIVE_KEY) ?? "");
	const [dailyRaw, setDailyRaw] = (0, import_react.useState)(() => typeof window === "undefined" ? "" : window.localStorage.getItem(LIMIT_DAILY_KEY) ?? "");
	(0, import_react.useEffect)(() => {
		const sync = () => {
			setActiveRaw(window.localStorage.getItem(LIMIT_ACTIVE_KEY) ?? "");
			setDailyRaw(window.localStorage.getItem(LIMIT_DAILY_KEY) ?? "");
		};
		window.addEventListener("storage", sync);
		window.addEventListener("delta-terminal:prefs-changed", sync);
		return () => {
			window.removeEventListener("storage", sync);
			window.removeEventListener("delta-terminal:prefs-changed", sync);
		};
	}, []);
	const setActive = (v) => {
		window.localStorage.setItem(LIMIT_ACTIVE_KEY, v);
		window.dispatchEvent(new Event("delta-terminal:prefs-changed"));
		setActiveRaw(v);
	};
	const setDaily = (v) => {
		window.localStorage.setItem(LIMIT_DAILY_KEY, v);
		window.dispatchEvent(new Event("delta-terminal:prefs-changed"));
		setDailyRaw(v);
	};
	return {
		activeRaw,
		dailyRaw,
		limits: {
			maxActive: parseLimit(activeRaw),
			maxPerDay: parseLimit(dailyRaw)
		},
		setActive,
		setDaily
	};
}
/** Return timestamps (ms) of trades initiated today. */
function readTradeLog() {
	if (typeof window === "undefined") return [];
	try {
		const arr = JSON.parse(window.localStorage.getItem(TRADES_LOG_KEY) ?? "[]");
		if (!Array.isArray(arr)) return [];
		const start = /* @__PURE__ */ new Date();
		start.setHours(0, 0, 0, 0);
		return arr.filter((n) => typeof n === "number" && n >= start.getTime());
	} catch {
		return [];
	}
}
function countTradesToday() {
	return readTradeLog().length;
}
function recordTradeInitiated() {
	if (typeof window === "undefined") return;
	const log = [...readTradeLog(), Date.now()];
	window.localStorage.setItem(TRADES_LOG_KEY, JSON.stringify(log));
}
/**
* Check trade limits given the current live active-trade count.
* Returns null when allowed, or a human-readable reason string.
*/
function checkTradeLimits(activeCount) {
	const { maxActive, maxPerDay } = readLimits();
	if (maxActive != null && activeCount >= maxActive) return `Max concurrent trades reached (${activeCount}/${maxActive}). Close a position or raise the limit in Settings.`;
	if (maxPerDay != null) {
		const today = countTradesToday();
		if (today >= maxPerDay) return `Daily trade cap reached (${today}/${maxPerDay}). Increase the limit in Settings to open more.`;
	}
	return null;
}
var ALLOWED_COINS_KEY = "delta-terminal:allowed-coins";
function readAllowedCoins() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(ALLOWED_COINS_KEY);
		if (!raw) return [];
		const arr = JSON.parse(raw);
		if (!Array.isArray(arr)) return [];
		return arr.map((s) => String(s ?? "").trim().toUpperCase()).filter((s) => s.length > 0);
	} catch {
		return [];
	}
}
function getAllowedCoins() {
	return readAllowedCoins();
}
/** null / empty list means "all coins allowed". */
function isCoinAllowed(symbol) {
	const list = readAllowedCoins();
	if (list.length === 0) return true;
	return list.includes(String(symbol ?? "").toUpperCase());
}
function useAllowedCoins() {
	const [coins, setCoins] = (0, import_react.useState)(() => readAllowedCoins());
	(0, import_react.useEffect)(() => {
		const sync = () => setCoins(readAllowedCoins());
		window.addEventListener("storage", sync);
		window.addEventListener("delta-terminal:prefs-changed", sync);
		return () => {
			window.removeEventListener("storage", sync);
			window.removeEventListener("delta-terminal:prefs-changed", sync);
		};
	}, []);
	const write = (next) => {
		const uniq = Array.from(new Set(next.map((s) => s.trim().toUpperCase()).filter(Boolean)));
		window.localStorage.setItem(ALLOWED_COINS_KEY, JSON.stringify(uniq));
		window.dispatchEvent(new Event("delta-terminal:prefs-changed"));
		setCoins(uniq);
	};
	return {
		coins,
		add: (s) => write([...coins, s]),
		remove: (s) => write(coins.filter((x) => x !== s.trim().toUpperCase())),
		clear: () => write([])
	};
}
var RISK_PROFILE_KEY = "delta-terminal:risk-profile";
var DEFAULT_RISK_PROFILE = {
	sizingType: "PERCENTAGE",
	sizingValue: 2,
	leverage: 10,
	maxRiskPct: 2
};
function readRiskProfile() {
	if (typeof window === "undefined") return DEFAULT_RISK_PROFILE;
	try {
		const raw = window.localStorage.getItem(RISK_PROFILE_KEY);
		if (!raw) return DEFAULT_RISK_PROFILE;
		const p = JSON.parse(raw);
		return {
			sizingType: p.sizingType === "FIXED_AMOUNT" ? "FIXED_AMOUNT" : "PERCENTAGE",
			sizingValue: Number.isFinite(p.sizingValue) && p.sizingValue > 0 ? p.sizingValue : DEFAULT_RISK_PROFILE.sizingValue,
			leverage: Number.isFinite(p.leverage) && p.leverage >= 1 ? p.leverage : DEFAULT_RISK_PROFILE.leverage,
			maxRiskPct: Number.isFinite(p.maxRiskPct) && p.maxRiskPct > 0 ? p.maxRiskPct : DEFAULT_RISK_PROFILE.maxRiskPct
		};
	} catch {
		return DEFAULT_RISK_PROFILE;
	}
}
function useRiskProfile() {
	const [profile, setProfile] = (0, import_react.useState)(() => readRiskProfile());
	(0, import_react.useEffect)(() => {
		const sync = () => setProfile(readRiskProfile());
		window.addEventListener("storage", sync);
		window.addEventListener("delta-terminal:prefs-changed", sync);
		return () => {
			window.removeEventListener("storage", sync);
			window.removeEventListener("delta-terminal:prefs-changed", sync);
		};
	}, []);
	const update = (patch) => {
		const next = {
			...readRiskProfile(),
			...patch
		};
		window.localStorage.setItem(RISK_PROFILE_KEY, JSON.stringify(next));
		window.dispatchEvent(new Event("delta-terminal:prefs-changed"));
		setProfile(next);
	};
	return [profile, update];
}
//#endregion
export { getTradeLimits as a, useAllowedCoins as c, useTradeLimits as d, getAllowedCoins as i, useRiskProfile as l, checkTradeLimits as n, isCoinAllowed as o, countTradesToday as r, recordTradeInitiated as s, SIGNALS_PAGE_SIZE_OPTIONS as t, useSignalsPageSize as u };
