import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/alert-rules-D1ADZ9mN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var KEY = "delta.alertPush.v1";
function pushSupported() {
	return typeof window !== "undefined" && "Notification" in window;
}
function getPushPermission() {
	if (!pushSupported()) return "unsupported";
	return Notification.permission;
}
function readPushEnabled() {
	if (typeof window === "undefined") return false;
	return window.localStorage.getItem(KEY) === "1";
}
function writePushEnabled(v) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(KEY, v ? "1" : "0");
	window.dispatchEvent(new CustomEvent("delta:push-enabled-changed"));
}
/** Prompts for permission the first time; resolves to the final permission. */
async function ensurePushPermission() {
	if (!pushSupported()) return "unsupported";
	if (Notification.permission === "granted") return "granted";
	if (Notification.permission === "denied") return "denied";
	try {
		return await Notification.requestPermission();
	} catch {
		return "denied";
	}
}
/**
* Fires a Notification if the user is opted in and permission is granted.
* No-ops silently otherwise. Returns true if a notification was created.
*/
function firePushNotification(opts) {
	if (!pushSupported()) return false;
	if (Notification.permission !== "granted") return false;
	if (!readPushEnabled()) return false;
	if (typeof document !== "undefined" && document.visibilityState === "visible") return false;
	try {
		const n = new Notification(opts.title, {
			body: opts.body,
			tag: opts.tag,
			silent: opts.severity === "warn",
			requireInteraction: opts.severity === "critical",
			icon: "/favicon.ico"
		});
		n.onclick = () => {
			try {
				window.focus();
				n.close();
			} catch {}
		};
		return true;
	} catch {
		return false;
	}
}
var STORAGE_KEY = "delta.alertRules.v1";
var DEFAULT_THRESHOLDS = {
	spreadEnabled: true,
	spreadWarnBps: 20,
	spreadCritBps: 50,
	latencyEnabled: true,
	latencyWarnMs: 3e3,
	latencyCritMs: 1e4
};
var DEFAULT_RULES = {
	global: DEFAULT_THRESHOLDS,
	overrides: {},
	cooldownMs: 6e4,
	enabled: true
};
function readRules() {
	if (typeof window === "undefined") return DEFAULT_RULES;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return DEFAULT_RULES;
		const parsed = JSON.parse(raw);
		return {
			global: {
				...DEFAULT_THRESHOLDS,
				...parsed.global ?? {}
			},
			overrides: parsed.overrides ?? {},
			cooldownMs: parsed.cooldownMs ?? DEFAULT_RULES.cooldownMs,
			enabled: parsed.enabled ?? true
		};
	} catch {
		return DEFAULT_RULES;
	}
}
function writeRules(rules) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rules));
	window.dispatchEvent(new CustomEvent("delta:alert-rules-changed"));
}
function useAlertRules() {
	const [rules, setRules] = (0, import_react.useState)(() => readRules());
	(0, import_react.useEffect)(() => {
		const onChange = () => setRules(readRules());
		window.addEventListener("delta:alert-rules-changed", onChange);
		window.addEventListener("storage", onChange);
		return () => {
			window.removeEventListener("delta:alert-rules-changed", onChange);
			window.removeEventListener("storage", onChange);
		};
	}, []);
	return {
		rules,
		update: (0, import_react.useCallback)((patch) => {
			const next = {
				...readRules(),
				...patch
			};
			writeRules(next);
			setRules(next);
		}, []),
		setGlobal: (0, import_react.useCallback)((patch) => {
			const cur = readRules();
			const next = {
				...cur,
				global: {
					...cur.global,
					...patch
				}
			};
			writeRules(next);
			setRules(next);
		}, []),
		setOverride: (0, import_react.useCallback)((symbol, patch) => {
			const cur = readRules();
			const overrides = { ...cur.overrides };
			if (patch === null) delete overrides[symbol];
			else overrides[symbol] = {
				...overrides[symbol] ?? cur.global,
				...patch
			};
			const next = {
				...cur,
				overrides
			};
			writeRules(next);
			setRules(next);
		}, []),
		reset: (0, import_react.useCallback)(() => {
			writeRules(DEFAULT_RULES);
			setRules(DEFAULT_RULES);
		}, []),
		resolve: (0, import_react.useCallback)((symbol) => rules.overrides[symbol] ?? rules.global, [rules])
	};
}
/**
* Symbols the alert engine needs live data for = the union of every symbol
* with a per-symbol override, so the runner can subscribe even when the user
* isn't on the dashboard. The global rule alone doesn't force a subscription
* — it fires only against tickers the app already streams.
*/
function useAlertWatchSymbols() {
	const { rules } = useAlertRules();
	return (0, import_react.useMemo)(() => Object.keys(rules.overrides).sort(), [rules.overrides]);
}
function spreadSeverity(bps, t) {
	if (!t.spreadEnabled || bps == null || !Number.isFinite(bps)) return null;
	if (bps >= t.spreadCritBps) return "critical";
	if (bps >= t.spreadWarnBps) return "warn";
	return null;
}
function latencySeverity(ageMs, t) {
	if (!t.latencyEnabled) return null;
	if (ageMs >= t.latencyCritMs) return "critical";
	if (ageMs >= t.latencyWarnMs) return "warn";
	return null;
}
function fmtAge(ms) {
	if (ms < 1e3) return `${ms}ms`;
	const s = ms / 1e3;
	if (s < 60) return `${s.toFixed(s < 10 ? 1 : 0)}s`;
	return `${Math.floor(s / 60)}m`;
}
/**
* Evaluates configured rules against the given tickers on every animation
* frame (throttled to ~1Hz) and emits sonner toasts when thresholds are
* crossed. Repeated alerts for the same (symbol, kind) are suppressed until
* `cooldownMs` elapses; severity escalations (warn → critical) bypass the
* cooldown so the operator sees the worse state immediately.
*/
function useAlertsEngine(tickers) {
	const { rules, resolve } = useAlertRules();
	const lastFiredRef = (0, import_react.useRef)({});
	(0, import_react.useEffect)(() => {
		if (!rules.enabled) return;
		const iv = window.setInterval(() => {
			const now = Date.now();
			for (const symbol in tickers) {
				const t = tickers[symbol];
				const th = resolve(symbol);
				const checks = [];
				const sSev = spreadSeverity(t.spread_bps, th);
				if (sSev !== null) checks.push({
					kind: "spread",
					sev: sSev,
					detail: `spread ${t.spread_bps?.toFixed(1)} bps (≥ ${sSev === "critical" ? th.spreadCritBps : th.spreadWarnBps})`
				});
				const age = now - (t.lastUpdate ?? now);
				const lSev = latencySeverity(age, th);
				if (lSev !== null) checks.push({
					kind: "latency",
					sev: lSev,
					detail: `tick ${fmtAge(age)} stale (≥ ${fmtAge(lSev === "critical" ? th.latencyCritMs : th.latencyWarnMs)})`
				});
				for (const c of checks) {
					const key = `${symbol}:${c.kind}`;
					const prev = lastFiredRef.current[key];
					const escalated = !prev || prev.severity === "warn" && c.sev === "critical";
					const cooled = !prev || now - prev.at >= rules.cooldownMs;
					if (!escalated && !cooled) continue;
					lastFiredRef.current[key] = {
						at: now,
						severity: c.sev
					};
					const title = `${symbol} · ${c.kind === "spread" ? "Spread alert" : "Latency alert"}`;
					if (c.sev === "critical") toast.error(title, {
						description: c.detail,
						duration: 6e3
					});
					else toast.warning(title, {
						description: c.detail,
						duration: 5e3
					});
					firePushNotification({
						title,
						body: c.detail,
						severity: c.sev,
						tag: key
					});
				}
				if (!sSev) delete lastFiredRef.current[`${symbol}:spread`];
				if (!lSev) delete lastFiredRef.current[`${symbol}:latency`];
			}
		}, 1e3);
		return () => window.clearInterval(iv);
	}, [
		tickers,
		rules.enabled,
		rules.cooldownMs,
		resolve
	]);
}
//#endregion
export { pushSupported as a, useAlertWatchSymbols as c, getPushPermission as i, useAlertsEngine as l, ensurePushPermission as n, readPushEnabled as o, firePushNotification as r, useAlertRules as s, DEFAULT_THRESHOLDS as t, writePushEnabled as u };
