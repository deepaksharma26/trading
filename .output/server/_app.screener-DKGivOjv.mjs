import { i as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { C as Search, P as Minus, d as TrendingUp, f as TrendingDown } from "./_libs/lucide-react.mjs";
import { t as useDeltaTickers } from "./_ssr/use-delta-tickers-hvIFIINY.mjs";
import { n as fmtNum, t as fmtCompact } from "./_ssr/mock-data-BjF7e4fg.mjs";
import { l as useAlertsEngine } from "./_ssr/alert-rules-D1ADZ9mN.mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { i as fmtSpreadBps, n as FeedHealth, r as TickLatency, t as ConnectionPill } from "./_ssr/feed-health-Bx5mf4i1.mjs";
import { t as SortTh } from "./_ssr/sortable-th-D1bxkzNT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.screener-DKGivOjv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var UNIVERSE = [
	"BTCUSD",
	"ETHUSD",
	"SOLUSD",
	"XRPUSD",
	"AVAXUSD",
	"DOGEUSD",
	"LINKUSD",
	"MATICUSD",
	"ADAUSD",
	"DOTUSD",
	"LTCUSD",
	"BCHUSD",
	"ATOMUSD",
	"NEARUSD",
	"APTUSD",
	"ARBUSD",
	"OPUSD",
	"SUIUSD",
	"TIAUSD",
	"SEIUSD"
];
function trendOf(c) {
	if (c == null) return "SIDEWAYS";
	if (c > .4) return "BULLISH";
	if (c < -.4) return "BEARISH";
	return "SIDEWAYS";
}
function Screener() {
	const [q, setQ] = (0, import_react.useState)("");
	const { tickers, connection } = useDeltaTickers(UNIVERSE);
	useAlertsEngine(tickers);
	const [sortKey, setSortKey] = (0, import_react.useState)("volume");
	const [sortDir, setSortDir] = (0, import_react.useState)("desc");
	const toggle = (k) => {
		if (k === sortKey) setSortDir((d) => d === "asc" ? "desc" : "asc");
		else {
			setSortKey(k);
			setSortDir("desc");
		}
	};
	const rows = (0, import_react.useMemo)(() => {
		const filtered = UNIVERSE.filter((s) => s.toLowerCase().includes(q.toLowerCase()));
		const pick = (sym, key) => {
			const t = tickers[sym];
			switch (key) {
				case "symbol": return sym;
				case "price": return t?.price ?? Number.POSITIVE_INFINITY;
				case "bid": return t?.bid ?? Number.POSITIVE_INFINITY;
				case "ask": return t?.ask ?? Number.POSITIVE_INFINITY;
				case "spread": return t?.spread_bps ?? Number.POSITIVE_INFINITY;
				case "change": return t?.change24h ?? Number.POSITIVE_INFINITY;
				case "volume": return t?.volume24h ?? 0;
				case "signal": {
					const tr = trendOf(t?.change24h);
					return tr === "BULLISH" ? 2 : tr === "BEARISH" ? 0 : 1;
				}
			}
		};
		const sorted = [...filtered].sort((a, b) => {
			const av = pick(a, sortKey);
			const bv = pick(b, sortKey);
			if (typeof av === "string" && typeof bv === "string") return av.localeCompare(bv);
			return (Number(av) || 0) - (Number(bv) || 0);
		});
		return sortDir === "desc" ? sorted.reverse() : sorted;
	}, [
		q,
		tickers,
		sortKey,
		sortDir
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "glass p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Search symbol…",
						className: "pl-9"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 flex-wrap items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionPill, {
						label: "Delta feed",
						state: connection.state,
						attempt: connection.attempt
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedHealth, {
						tickers,
						connectionState: connection.state
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "glass overflow-hidden p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[960px] text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-secondary/30 text-left text-[11px] uppercase tracking-wider text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
								label: "Symbol",
								active: sortKey === "symbol",
								dir: sortDir,
								onClick: () => toggle("symbol")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
								label: "Mid",
								active: sortKey === "price",
								dir: sortDir,
								onClick: () => toggle("price"),
								title: "Mid of best bid & ask"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
								label: "Bid",
								active: sortKey === "bid",
								dir: sortDir,
								onClick: () => toggle("bid")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
								label: "Ask",
								active: sortKey === "ask",
								dir: sortDir,
								onClick: () => toggle("ask")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
								label: "Spread",
								active: sortKey === "spread",
								dir: sortDir,
								onClick: () => toggle("spread"),
								title: "Bid-ask spread in basis points"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
								label: "24h",
								active: sortKey === "change",
								dir: sortDir,
								onClick: () => toggle("change")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
								label: "Volume",
								active: sortKey === "volume",
								dir: sortDir,
								onClick: () => toggle("volume")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-4 py-3 text-left text-muted-foreground uppercase tracking-wider",
								children: "Tick"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
								label: "Signal",
								active: sortKey === "signal",
								dir: sortDir,
								onClick: () => toggle("signal")
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((symbol) => {
						const t = tickers[symbol];
						const trend = trendOf(t?.change24h);
						const Icon = trend === "BULLISH" ? TrendingUp : trend === "BEARISH" ? TrendingDown : Minus;
						const dp = (v) => v != null && v < 1 ? 4 : 2;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: `border-t border-border/60 hover:bg-secondary/20 ${t?.stale ? "opacity-60" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 font-display font-bold",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [symbol, t?.stale && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-sm border border-warning/40 bg-warning/10 px-1 py-px text-[9px] font-bold uppercase tracking-wider text-warning",
											title: "No ticks in the last 10 seconds",
											children: "stale"
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: `px-4 py-3 num ${t?.flash === "up" ? "flash-up" : t?.flash === "down" ? "flash-down" : ""}`,
									title: t?.bid != null && t?.ask != null ? `Mid of ${fmtNum(t.bid, dp(t.bid))} / ${fmtNum(t.ask, dp(t.ask))}` : t?.source === "mark" ? "Delta mark price" : "Last trade price",
									children: t?.price != null ? fmtNum(t.price, dp(t.price)) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 num text-bull",
									children: t?.bid != null ? fmtNum(t.bid, dp(t.bid)) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 num text-bear",
									children: t?.ask != null ? fmtNum(t.ask, dp(t.ask)) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: `px-4 py-3 num ${(t?.spread_bps ?? 0) > 20 ? "text-warning" : "text-muted-foreground"}`,
									children: fmtSpreadBps(t?.spread_bps)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: `px-4 py-3 num ${(t?.change24h ?? 0) >= 0 ? "text-bull" : "text-bear"}`,
									children: t?.change24h != null ? `${t.change24h > 0 ? "+" : ""}${t.change24h.toFixed(2)}%` : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 num text-muted-foreground",
									children: t?.volume24h ? fmtCompact(t.volume24h) : "—"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3 text-[12px]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TickLatency, { lastUpdate: t?.lastUpdate })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-4 py-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${trend === "BULLISH" ? "bg-bull-soft text-bull" : trend === "BEARISH" ? "bg-bear-soft text-bear" : "bg-muted text-muted-foreground"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3 w-3" }), trend === "BULLISH" ? "LONG" : trend === "BEARISH" ? "SHORT" : "WAIT"]
									})
								})
							]
						}, symbol);
					}) })]
				})
			})
		})]
	});
}
//#endregion
export { Screener as component };
