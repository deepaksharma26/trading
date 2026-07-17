import { i as __toESM } from "./_runtime.mjs";
import { n as backendApi } from "./_ssr/backend-client-BPfsMkWj.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { E as RotateCw, Q as Download, U as Inbox, _t as ArrowUp, f as TrendingDown, h as Target, l as Trophy, n as X, nt as Clock, rt as CircleCheck, yt as ArrowDown } from "./_libs/lucide-react.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { a as keepPreviousData } from "./_libs/tanstack__query-core.mjs";
import { t as useQuery } from "./_libs/tanstack__react-query.mjs";
import { t as Skeleton } from "./_ssr/skeleton-D9W9wFsj.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-CYB-gyWu.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
import { t as Checkbox } from "./_ssr/checkbox-kt6FvQcE.mjs";
import { t as SIGNALS_PAGE_SIZE_OPTIONS, u as useSignalsPageSize } from "./_ssr/user-prefs-ClCEiTot.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "./_libs/radix-ui__react-slider.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.signals-DuzWONX9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-primary/20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-primary" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "block h-4 w-4 rounded-full border border-primary/50 bg-background shadow transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" })]
}));
Slider.displayName = Slider$1.displayName;
var ALGO_OPTIONS = [
	{
		id: "confluence",
		name: "Confluence"
	},
	{
		id: "ema_cross",
		name: "EMA Cross"
	},
	{
		id: "rsi_reversal",
		name: "RSI Reversal"
	},
	{
		id: "macd_momentum",
		name: "MACD Momentum"
	},
	{
		id: "bb_reversion",
		name: "BB Reversion"
	},
	{
		id: "stochastic",
		name: "Stochastic"
	}
];
var OUTCOMES = [
	{
		value: "",
		label: "All outcomes"
	},
	{
		value: "target_hit",
		label: "Target hit"
	},
	{
		value: "stop_hit",
		label: "Stop hit"
	},
	{
		value: "expired",
		label: "Expired"
	},
	{
		value: "approved",
		label: "Approved"
	},
	{
		value: "pending",
		label: "Pending"
	},
	{
		value: "rejected",
		label: "Rejected"
	}
];
var DEFAULT_QUERY = {
	q: "",
	side: "",
	outcome: "",
	from: "",
	to: "",
	algo: "",
	minConfidence: 0,
	sort: "created_at",
	dir: "desc",
	page: 1,
	limit: 10
};
var OUTCOME_META = {
	target_hit: {
		label: "Target hit",
		cls: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
		Icon: Target
	},
	stop_hit: {
		label: "Stop hit",
		cls: "bg-red-500/15 text-red-400 border-red-500/30",
		Icon: TrendingDown
	},
	expired: {
		label: "Expired",
		cls: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
		Icon: Clock
	},
	rejected: {
		label: "Rejected",
		cls: "bg-orange-500/15 text-orange-300 border-orange-500/30",
		Icon: X
	},
	approved: {
		label: "Approved",
		cls: "bg-sky-500/15 text-sky-300 border-sky-500/30",
		Icon: CircleCheck
	},
	pending: {
		label: "Pending",
		cls: "bg-amber-500/15 text-amber-300 border-amber-500/30",
		Icon: Clock
	}
};
var OutcomeBadge = (0, import_react.memo)(function OutcomeBadge({ outcome }) {
	const m = OUTCOME_META[outcome];
	const Icon = m.Icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		role: "status",
		"aria-label": m.label,
		className: `inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${m.cls}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "h-3 w-3",
			"aria-hidden": true
		}), m.label]
	});
});
var StatCard = (0, import_react.memo)(function StatCard({ label, value, hint, tone = "default" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass-panel",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[10px] uppercase tracking-widest text-muted-foreground",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `mt-1 font-display text-2xl font-bold tabular-nums ${tone === "good" ? "text-emerald-400" : tone === "bad" ? "text-red-400" : "text-foreground"}`,
					children: value
				}),
				hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 text-xs text-muted-foreground",
					children: hint
				})
			]
		})
	});
});
function useDebounced(value, delay = 300) {
	const [v, setV] = (0, import_react.useState)(value);
	(0, import_react.useEffect)(() => {
		const t = setTimeout(() => setV(value), delay);
		return () => clearTimeout(t);
	}, [value, delay]);
	return v;
}
function isoDaysAgo(days) {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() - days);
	return d.toISOString().slice(0, 10);
}
function csvEscape(v) {
	const s = v == null ? "" : String(v);
	return /[",\n]/.test(s) ? `"${s.replace(/"/g, "\"\"")}"` : s;
}
function exportSignalsCsv(items) {
	const headers = [
		"created_at",
		"coin_symbol",
		"position_side",
		"entry_price",
		"stop_loss",
		"take_profit",
		"leverage",
		"confidence",
		"outcome"
	];
	const rows = items.map((s) => [
		s.created_at,
		s.coin_symbol,
		s.position_side,
		s.entry_price,
		s.stop_loss,
		s.take_profit,
		s.leverage,
		s.confidence,
		s.outcome
	].map(csvEscape).join(","));
	const csv = [headers.join(","), ...rows].join("\n");
	const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = `signals-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
	a.click();
	URL.revokeObjectURL(url);
}
function SignalsHistoryPage() {
	const [qInput, setQInput] = (0, import_react.useState)("");
	const qDebounced = useDebounced(qInput, 300);
	const [prefPageSize, setPrefPageSize] = useSignalsPageSize();
	const [query, setQuery] = (0, import_react.useState)({
		...DEFAULT_QUERY,
		limit: prefPageSize
	});
	(0, import_react.useEffect)(() => {
		setQuery((prev) => prev.limit === prefPageSize ? prev : {
			...prev,
			limit: prefPageSize,
			page: 1
		});
	}, [prefPageSize]);
	(0, import_react.useEffect)(() => {
		setQuery((prev) => prev.q === qDebounced ? prev : {
			...prev,
			q: qDebounced,
			page: 1
		});
	}, [qDebounced]);
	const { data, isLoading, isFetching, error, refetch } = useQuery({
		queryKey: (0, import_react.useMemo)(() => ["signals-history", query], [query]),
		placeholderData: keepPreviousData,
		staleTime: 15e3,
		gcTime: 5 * 6e4,
		retry: 1,
		queryFn: async () => {
			try {
				return await backendApi.listSignalHistory(query);
			} catch (e) {
				toast.error("Backend unreachable — unable to load signals");
				throw e;
			}
		}
	});
	const { data: algoStats } = useQuery({
		queryKey: (0, import_react.useMemo)(() => ["signals-algo-stats", {
			q: query.q,
			side: query.side,
			from: query.from,
			to: query.to,
			minConfidence: query.minConfidence
		}], [
			query.q,
			query.side,
			query.from,
			query.to,
			query.minConfidence
		]),
		placeholderData: keepPreviousData,
		staleTime: 15e3,
		retry: 1,
		queryFn: () => backendApi.listAlgoStats({
			q: query.q,
			side: query.side,
			from: query.from,
			to: query.to,
			minConfidence: query.minConfidence
		})
	});
	const selectedAlgos = (0, import_react.useMemo)(() => String(query.algo || "").split(",").map((a) => a.trim()).filter(Boolean), [query.algo]);
	const toggleAlgo = (0, import_react.useCallback)((id) => {
		setQuery((prev) => {
			const cur = String(prev.algo || "").split(",").map((a) => a.trim()).filter(Boolean);
			const next = cur.includes(id) ? cur.filter((a) => a !== id) : [...cur, id];
			return {
				...prev,
				algo: next.join(","),
				page: 1
			};
		});
	}, []);
	const update = (0, import_react.useCallback)((patch) => setQuery((prev) => ({
		...prev,
		...patch,
		page: patch.page ?? 1
	})), []);
	const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;
	const stats = data?.stats;
	const hitTone = !stats?.resolved ? "default" : stats.hit_rate_pct >= 50 ? "good" : "bad";
	const toggleSort = (0, import_react.useCallback)((key) => {
		setQuery((prev) => prev.sort === key ? {
			...prev,
			dir: prev.dir === "asc" ? "desc" : "asc",
			page: 1
		} : {
			...prev,
			sort: key,
			dir: "desc",
			page: 1
		});
	}, []);
	const applyPreset = (0, import_react.useCallback)((days) => {
		if (days === "all") update({
			from: "",
			to: ""
		});
		else update({
			from: isoDaysAgo(days),
			to: isoDaysAgo(0)
		});
	}, [update]);
	const clearAll = (0, import_react.useCallback)(() => {
		setQInput("");
		setQuery(DEFAULT_QUERY);
	}, []);
	const items = (0, import_react.useDeferredValue)(data?.items ?? []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Signals",
						value: String(stats?.total ?? 0),
						hint: "matching filters"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Hit rate",
						value: `${stats?.hit_rate_pct ?? 0}%`,
						hint: `${stats?.target_hit ?? 0}/${stats?.resolved ?? 0} resolved`,
						tone: hitTone
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Wins",
						value: String(stats?.target_hit ?? 0),
						tone: "good"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Losses",
						value: String(stats?.stop_hit ?? 0),
						tone: "bad"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Expired",
						value: String(stats?.expired ?? 0)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Pending / Open",
						value: String((stats?.pending ?? 0) + (stats?.approved ?? 0))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlgoComparisonCard, {
				items: algoStats?.items ?? [],
				active: selectedAlgos,
				onToggle: toggleAlgo
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
					className: "pb-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-sm font-semibold",
						children: "Filters"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
					className: "grid grid-cols-1 gap-3 md:grid-cols-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "sig-coin",
								className: "text-xs text-muted-foreground",
								children: "Coin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "sig-coin",
								placeholder: "BTC, ETH, SOL…",
								value: qInput,
								onChange: (e) => setQInput(e.target.value),
								"aria-label": "Filter by coin symbol"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs text-muted-foreground",
							children: "Side"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: query.side || "all",
							onValueChange: (v) => update({ side: v === "all" ? "" : v }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								"aria-label": "Filter by side",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "all",
									children: "All"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "LONG",
									children: "Long"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "SHORT",
									children: "Short"
								})
							] })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "text-xs text-muted-foreground",
							children: "Outcome"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: query.outcome || "all",
							onValueChange: (v) => update({ outcome: v === "all" ? "" : v }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								"aria-label": "Filter by outcome",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: OUTCOMES.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: o.value || "all",
								children: o.label
							}, o.value || "all")) })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "sig-from",
							className: "text-xs text-muted-foreground",
							children: "From"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "sig-from",
							type: "date",
							value: query.from ?? "",
							onChange: (e) => update({ from: e.target.value })
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "sig-to",
							className: "text-xs text-muted-foreground",
							children: "To"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "sig-to",
							type: "date",
							value: query.to ?? "",
							onChange: (e) => update({ to: e.target.value })
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "sig-conf",
									className: "text-xs text-muted-foreground",
									children: "Min confidence"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs tabular-nums text-foreground",
									children: [query.minConfidence ?? 0, "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								id: "sig-conf",
								"aria-label": "Minimum confidence percent",
								min: 0,
								max: 100,
								step: 5,
								value: [Number(query.minConfidence ?? 0)],
								onValueChange: (v) => update({ minConfidence: v[0] }),
								className: "mt-2"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: "Algorithms"
								}), selectedAlgos.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-xs text-primary hover:underline",
									onClick: () => update({ algo: "" }),
									children: "clear"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 flex flex-wrap gap-1.5",
								role: "group",
								"aria-label": "Filter by algorithm",
								children: ALGO_OPTIONS.map((a) => {
									const active = selectedAlgos.includes(a.id);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "checkbox",
										"aria-checked": active,
										onClick: () => toggleAlgo(a.id),
										className: `inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition ${active ? "border-primary/50 bg-primary/15 text-primary" : "border-border/40 text-muted-foreground hover:text-foreground"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: active,
											className: "h-3 w-3 pointer-events-none",
											tabIndex: -1
										}), a.name]
									}, a.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-6 flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground mr-1",
									children: "Quick range:"
								}),
								[
									{
										label: "7d",
										days: 7
									},
									{
										label: "30d",
										days: 30
									},
									{
										label: "90d",
										days: 90
									},
									{
										label: "1y",
										days: 365
									}
								].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => applyPreset(p.days),
									children: p.label
								}, p.label)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => applyPreset("all"),
									children: "All time"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "md:col-span-6 flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: String(query.limit ?? prefPageSize),
									onValueChange: (v) => {
										const n = Number(v);
										setPrefPageSize(n);
										update({ limit: n });
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										className: "w-[140px]",
										"aria-label": "Rows per page",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SIGNALS_PAGE_SIZE_OPTIONS.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: String(n),
										children: [n, " / page"]
									}, n)) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => refetch(),
									disabled: isFetching,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, {
										className: `mr-1 h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`,
										"aria-hidden": true
									}), "Refresh"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => items.length && exportSignalsCsv(items),
									disabled: !items.length,
									title: "Export current page as CSV",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
										className: "mr-1 h-3.5 w-3.5",
										"aria-hidden": true
									}), "Export CSV"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: clearAll,
									children: "Clear filters"
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-red-400",
									children: String(error)
								})
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-panel",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
						className: "flex flex-row items-center justify-between pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-sm font-semibold",
							children: "Records"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							"aria-live": "polite",
							children: [data ? `Page ${data.page} of ${totalPages} · ${data.total} total` : "—", isFetching && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-2 text-primary/70",
								children: "updating…"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
						className: "overflow-x-auto p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, {
							className: "sticky top-0 z-10 bg-card/80 backdrop-blur",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableTh, {
									label: "Date",
									active: query.sort === "created_at",
									dir: query.dir,
									onClick: () => toggleSort("created_at")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableTh, {
									label: "Coin",
									active: query.sort === "coin_symbol",
									dir: query.dir,
									onClick: () => toggleSort("coin_symbol")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableTh, {
									label: "Algo",
									active: query.sort === "algo",
									dir: query.dir,
									onClick: () => toggleSort("algo")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Side" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "text-right",
									children: "Entry"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "text-right",
									children: "SL"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "text-right",
									children: "TP"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
									className: "text-right",
									children: "Lev"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableTh, {
									label: "Conf.",
									active: query.sort === "confidence",
									dir: query.dir,
									onClick: () => toggleSort("confidence")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableTh, {
									label: "Outcome",
									active: query.sort === "outcome",
									dir: query.dir,
									onClick: () => toggleSort("outcome")
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [
							isLoading && !data && Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: Array.from({ length: 10 }).map((__, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-4 w-full" }) }, j)) }, i)),
							!isLoading && data?.items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								colSpan: 10,
								className: "py-14 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mx-auto flex max-w-sm flex-col items-center gap-2 text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, {
											className: "h-8 w-8 opacity-60",
											"aria-hidden": true
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm",
											children: "No signals match your filters."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "outline",
											size: "sm",
											onClick: clearAll,
											children: "Reset filters"
										})
									]
								})
							}) }),
							items.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SignalRow, { s }, s._id))
						] })] })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-border/40 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-xs text-muted-foreground",
							children: [
								"Showing ",
								data ? Math.min((data.page - 1) * data.pageSize + 1, data.total) : 0,
								"–",
								data ? Math.min(data.page * data.pageSize, data.total) : 0,
								" of ",
								data?.total ?? 0
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									disabled: !data || data.page <= 1,
									onClick: () => update({ page: (data?.page ?? 1) - 1 }),
									children: "Prev"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs tabular-nums",
									children: [
										data?.page ?? 1,
										" / ",
										totalPages
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									disabled: !data || data.page >= totalPages,
									onClick: () => update({ page: (data?.page ?? 1) + 1 }),
									children: "Next"
								})
							]
						})]
					})
				]
			})
		]
	});
}
var SignalRow = (0, import_react.memo)(function SignalRow({ s }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
		className: "hover:bg-muted/30",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "whitespace-nowrap text-xs text-muted-foreground",
				children: new Date(s.created_at).toLocaleString()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "font-medium",
				children: s.coin_symbol
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: "outline",
				className: "border-primary/30 text-primary text-[10px]",
				children: s.algo_name ?? s.algo ?? "confluence"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
				variant: "outline",
				className: s.position_side === "LONG" ? "border-emerald-500/40 text-emerald-400" : "border-red-500/40 text-red-400",
				children: s.position_side
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-right tabular-nums",
				children: fmt(s.entry_price)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-right tabular-nums text-red-300/80",
				children: fmt(s.stop_loss)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-right tabular-nums text-emerald-300/80",
				children: fmt(s.take_profit)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
				className: "text-right tabular-nums",
				children: [s.leverage, "x"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				className: "text-right tabular-nums",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: `inline-block rounded-full px-2 py-0.5 text-xs ${(s.confidence ?? 0) >= .75 ? "bg-emerald-500/15 text-emerald-300" : (s.confidence ?? 0) >= .6 ? "bg-amber-500/15 text-amber-300" : "bg-zinc-500/15 text-zinc-300"}`,
					children: [Math.round((s.confidence ?? 0) * 100), "%"]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutcomeBadge, { outcome: s.outcome }) })
		]
	});
});
function AlgoComparisonCard({ items, active, onToggle }) {
	if (!items?.length) return null;
	const best = items[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "glass-panel",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
			className: "flex flex-row items-center justify-between pb-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardTitle, {
				className: "text-sm font-semibold flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
					className: "h-4 w-4 text-amber-400",
					"aria-hidden": true
				}), "Algorithm comparison"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs text-muted-foreground",
				children: "Ranked by hit-rate · click a row to filter"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "overflow-x-auto p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Algorithm" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Signals"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Resolved"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Wins"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Losses"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Avg conf."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Hit rate"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "w-24",
					children: "Win share"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, { children: items.map((a) => {
				const isActive = active.includes(a.algo);
				const isBest = a.algo === best.algo && a.resolved > 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
					onClick: () => onToggle(a.algo),
					className: `cursor-pointer transition hover:bg-muted/40 ${isActive ? "bg-primary/10" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "font-medium",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									isBest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
										className: "h-3.5 w-3.5 text-amber-400",
										"aria-label": "Best performer"
									}),
									a.algo_name,
									isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										variant: "outline",
										className: "border-primary/40 text-primary text-[10px]",
										children: "active"
									})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: a.total
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums",
							children: a.resolved
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums text-emerald-400",
							children: a.target_hit
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: "text-right tabular-nums text-red-400",
							children: a.stop_hit
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
							className: "text-right tabular-nums",
							children: [a.avg_confidence_pct, "%"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
							className: `text-right tabular-nums font-semibold ${a.resolved === 0 ? "text-muted-foreground" : a.hit_rate_pct >= 50 ? "text-emerald-400" : "text-red-400"}`,
							children: a.resolved ? `${a.hit_rate_pct}%` : "—"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 rounded-full bg-muted/40 overflow-hidden",
							"aria-hidden": true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-full ${a.hit_rate_pct >= 50 ? "bg-emerald-500" : "bg-red-500"}`,
								style: { width: `${Math.min(100, a.hit_rate_pct)}%` }
							})
						}) })
					]
				}, a.algo);
			}) })] })
		})]
	});
}
function SortableTh({ label, active, dir, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
		"aria-sort": active ? dir === "asc" ? "ascending" : "descending" : "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick,
			className: `inline-flex items-center gap-1 text-xs uppercase tracking-wide ${active ? "text-primary" : "text-muted-foreground"} hover:text-foreground`,
			children: [label, active && (dir === "asc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
				className: "h-3 w-3",
				"aria-hidden": true
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
				className: "h-3 w-3",
				"aria-hidden": true
			}))]
		})
	});
}
function fmt(n) {
	if (n == null || !Number.isFinite(n)) return "—";
	return n >= 1e3 ? n.toLocaleString(void 0, { maximumFractionDigits: 2 }) : n.toFixed(4);
}
//#endregion
export { SignalsHistoryPage as component };
