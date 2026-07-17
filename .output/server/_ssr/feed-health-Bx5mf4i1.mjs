import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { I as LoaderCircle, bt as Activity, i as WifiOff, r as Wifi, u as TriangleAlert } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/feed-health-Bx5mf4i1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ConnectionPill({ label, state, attempt = 0 }) {
	const cfg = {
		open: {
			icon: Wifi,
			cls: "border-bull/40 bg-bull-soft text-bull",
			text: "Live"
		},
		connecting: {
			icon: LoaderCircle,
			cls: "border-warning/40 bg-warning/10 text-warning",
			text: "Connecting"
		},
		reconnecting: {
			icon: LoaderCircle,
			cls: "border-warning/40 bg-warning/10 text-warning",
			text: `Reconnecting${attempt > 1 ? ` · #${attempt}` : ""}`
		},
		idle: {
			icon: WifiOff,
			cls: "border-border bg-muted text-muted-foreground",
			text: "Idle"
		},
		closed: {
			icon: TriangleAlert,
			cls: "border-bear/40 bg-bear-soft text-bear",
			text: "Offline"
		}
	}[state];
	const Icon = cfg.icon;
	const spin = state === "connecting" || state === "reconnecting";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[10px] font-semibold uppercase tracking-wider ${cfg.cls}`,
		title: `${label}: ${cfg.text}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative flex h-1.5 w-1.5",
				children: [state === "open" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-bull opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `relative inline-flex h-1.5 w-1.5 rounded-full ${state === "open" ? "bg-bull" : state === "closed" ? "bg-bear" : "bg-warning"}` })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-3 w-3 ${spin ? "animate-spin" : ""}` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				label,
				" · ",
				cfg.text
			] })
		]
	});
}
/** Re-render every `intervalMs` so "Ns ago" strings stay fresh. */
function useNow(intervalMs = 1e3) {
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	(0, import_react.useEffect)(() => {
		const iv = window.setInterval(() => setNow(Date.now()), intervalMs);
		return () => window.clearInterval(iv);
	}, [intervalMs]);
	return now;
}
function fmtAge(ms) {
	if (!Number.isFinite(ms) || ms < 0) return "—";
	if (ms < 1e3) return `${ms}ms`;
	const s = ms / 1e3;
	if (s < 60) return `${s < 10 ? s.toFixed(1) : Math.floor(s)}s`;
	const m = s / 60;
	if (m < 60) return `${Math.floor(m)}m`;
	return `${Math.floor(m / 60)}h`;
}
function fmtSpreadBps(bps) {
	if (bps == null || !Number.isFinite(bps)) return "—";
	if (bps >= 100) return `${bps.toFixed(0)} bps`;
	if (bps >= 10) return `${bps.toFixed(1)} bps`;
	return `${bps.toFixed(2)} bps`;
}
/**
* Overall feed-health pill. Combines the raw WS state with tick-latency
* evidence across every subscribed symbol so users see the real UX-visible
* health, not just "socket open".
*
* Tiers:
*  - healthy: WS open, median tick age < 3s and no stale symbols
*  - lagging: WS open but median age 3–10s, or a few stale symbols
*  - stale:   WS open but most symbols haven't updated in >10s
*  - offline: WS not open
*/
function FeedHealth({ tickers, connectionState }) {
	const now = useNow(1e3);
	const ages = [];
	let staleCount = 0;
	let symbolCount = 0;
	for (const s in tickers) {
		symbolCount += 1;
		const age = now - tickers[s].lastUpdate;
		ages.push(age);
		if (age > 1e4) staleCount += 1;
	}
	ages.sort((a, b) => a - b);
	const median = ages.length ? ages[Math.floor(ages.length / 2)] : 0;
	const worst = ages.length ? ages[ages.length - 1] : 0;
	const tier = connectionState !== "open" ? "offline" : symbolCount === 0 ? "lagging" : staleCount >= Math.max(2, Math.ceil(symbolCount * .5)) ? "stale" : median > 3e3 || staleCount > 0 ? "lagging" : "healthy";
	const cfg = {
		healthy: {
			cls: "border-bull/40 bg-bull-soft text-bull",
			Icon: Activity,
			label: "Feed healthy"
		},
		lagging: {
			cls: "border-warning/40 bg-warning/10 text-warning",
			Icon: Activity,
			label: "Feed lagging"
		},
		stale: {
			cls: "border-warning/60 bg-warning/15 text-warning",
			Icon: TriangleAlert,
			label: "Feed stale"
		},
		offline: {
			cls: "border-bear/40 bg-bear-soft text-bear",
			Icon: WifiOff,
			label: "Feed offline"
		}
	}[tier];
	const Icon = cfg.Icon;
	const title = symbolCount === 0 ? cfg.label : `${cfg.label} · median ${fmtAge(median)} · worst ${fmtAge(worst)} · ${staleCount}/${symbolCount} stale`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[10px] font-semibold uppercase tracking-wider ${cfg.cls}`,
		title,
		role: "status",
		"aria-label": title,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: `h-3 w-3 ${tier === "healthy" ? "animate-pulse" : ""}` }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: cfg.label }),
			symbolCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "num opacity-80",
				children: ["· ", fmtAge(median)]
			})
		]
	});
}
/** Tiny per-symbol latency chip: green <3s, amber 3–10s, red >10s. */
function TickLatency({ lastUpdate }) {
	const now = useNow(1e3);
	if (!lastUpdate) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "text-muted-foreground",
		children: "—"
	});
	const age = Math.max(0, now - lastUpdate);
	const tone = age > 1e4 ? "text-bear" : age > 3e3 ? "text-warning" : "text-bull";
	const dot = age > 1e4 ? "bg-bear" : age > 3e3 ? "bg-warning" : "bg-bull";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1 num ${tone}`,
		title: `Last tick ${fmtAge(age)} ago`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block h-1.5 w-1.5 rounded-full ${dot}` }), fmtAge(age)]
	});
}
//#endregion
export { fmtSpreadBps as i, FeedHealth as n, TickLatency as r, ConnectionPill as t };
