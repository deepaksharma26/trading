import { i as __toESM } from "./_runtime.mjs";
import { n as backendApi } from "./_ssr/backend-client-BPfsMkWj.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { Q as Download, U as Inbox, V as Layers, Y as FlaskConical, dt as ChartLine, g as Table, k as RefreshCcw, t as Zap } from "./_libs/lucide-react.mjs";
import { r as fmtUsd } from "./_ssr/mock-data-BjF7e4fg.mjs";
import { t as useBackendStream } from "./_ssr/use-backend-stream-Dr5Vfi2E.mjs";
import { t as useQuery } from "./_libs/tanstack__react-query.mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { n as byString, r as useSort, t as byNumber } from "./_ssr/use-sort-C8DjXofM.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./_ssr/tabs-CCJRliUM.mjs";
import { t as SortTh } from "./_ssr/sortable-th-D1bxkzNT.mjs";
import { a as Area, c as ResponsiveContainer, i as XAxis, l as Tooltip, n as LineChart, o as Line, r as YAxis, s as CartesianGrid, t as AreaChart } from "./_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.reports-ChfGLZTh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function bucketPositions(positions, startingBalance, bucket) {
	if (!positions.length) return [];
	const keyOf = (iso) => {
		const d = new Date(iso);
		if (bucket === "day") return d.toISOString().slice(0, 10);
		if (bucket === "week") {
			const first = new Date(d);
			first.setUTCDate(d.getUTCDate() - d.getUTCDay());
			return `W ${first.toISOString().slice(0, 10)}`;
		}
		return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
	};
	const sorted = [...positions].sort((a, b) => new Date(a.opened_at).getTime() - new Date(b.opened_at).getTime());
	const buckets = /* @__PURE__ */ new Map();
	for (const p of sorted) {
		const k = keyOf(p.opened_at);
		const cur = buckets.get(k) ?? {
			pnl: 0,
			trades: 0
		};
		cur.pnl += Number(p.pnl) || 0;
		cur.trades += 1;
		buckets.set(k, cur);
	}
	let running = startingBalance;
	const out = [];
	for (const [k, v] of buckets) {
		running += v.pnl;
		out.push({
			d: k,
			nav: running,
			pnl: v.pnl,
			trades: v.trades
		});
	}
	return out;
}
function Reports() {
	const [mode, setMode] = (0, import_react.useState)("all");
	const stream = useBackendStream();
	const positionsQ = useQuery({
		queryKey: ["reports", "positions"],
		queryFn: () => backendApi.listPositions(),
		staleTime: 3e4,
		retry: 1
	});
	const accountQ = useQuery({
		queryKey: ["reports", "account"],
		queryFn: () => backendApi.testDeltaCredentials(),
		staleTime: 3e4,
		retry: 1
	});
	const allPositions = stream.positions.length > 0 ? stream.positions : positionsQ.data ?? [];
	const paperPositions = (0, import_react.useMemo)(() => allPositions.filter((p) => (p.execution_mode ?? "paper") === "paper"), [allPositions]);
	const livePositions = (0, import_react.useMemo)(() => allPositions.filter((p) => p.execution_mode === "live"), [allPositions]);
	const positions = mode === "paper" ? paperPositions : mode === "live" ? livePositions : allPositions;
	const balance = accountQ.data?.balance ?? 0;
	const stats = (0, import_react.useMemo)(() => {
		const closed = positions.filter((p) => p.order_status === "FILLED" || p.order_status === "CANCELED");
		const withPnl = positions.filter((p) => typeof p.pnl === "number");
		const wins = withPnl.filter((p) => p.pnl > 0).length;
		return {
			totalTrades: positions.length,
			winRate: withPnl.length ? wins / withPnl.length * 100 : 0,
			netPnl: withPnl.reduce((s, p) => s + (Number(p.pnl) || 0), 0),
			avgLev: positions.length ? positions.reduce((s, p) => s + (Number(p.leverage) || 1), 0) / positions.length : 0,
			closedCount: closed.length
		};
	}, [positions]);
	const startingBalance = balance - stats.netPnl;
	const daily = (0, import_react.useMemo)(() => bucketPositions(positions, startingBalance, "day"), [positions, startingBalance]);
	const weekly = (0, import_react.useMemo)(() => bucketPositions(positions, startingBalance, "week"), [positions, startingBalance]);
	const monthly = (0, import_react.useMemo)(() => bucketPositions(positions, startingBalance, "month"), [positions, startingBalance]);
	const loading = (positionsQ.isLoading || accountQ.isLoading) && allPositions.length === 0;
	const backendDown = !!positionsQ.error && !!accountQ.error && allPositions.length === 0;
	const exportCsv = () => {
		const csv = [[
			"date",
			"trades",
			"realized_pnl",
			"balance"
		], ...daily.map((d) => [
			d.d,
			d.trades,
			d.pnl.toFixed(2),
			d.nav.toFixed(2)
		])].map((r) => r.join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `balance-sheet-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass flex flex-wrap items-center justify-between gap-3 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] uppercase tracking-widest text-muted-foreground",
						children: "Execution mode"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex rounded-md border border-border/60 p-0.5",
						role: "group",
						"aria-label": "Filter by execution mode",
						children: [
							{
								k: "all",
								label: "All",
								Icon: Layers
							},
							{
								k: "paper",
								label: "Paper",
								Icon: FlaskConical
							},
							{
								k: "live",
								label: "Live",
								Icon: Zap
							}
						].map(({ k, label, Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setMode(k),
							"aria-pressed": mode === k,
							className: `inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${mode === k ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "h-3 w-3",
									"aria-hidden": true
								}),
								" ",
								label
							]
						}, k))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						className: "gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
								className: "h-3 w-3",
								"aria-hidden": true
							}),
							" Paper: ",
							paperPositions.length
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						className: "gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
								className: "h-3 w-3",
								"aria-hidden": true
							}),
							" Live: ",
							livePositions.length
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Total Trades",
						value: loading ? "—" : String(stats.totalTrades)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Win Rate",
						value: loading ? "—" : `${stats.winRate.toFixed(1)}%`,
						tone: stats.winRate >= 50 ? "bull" : stats.winRate > 0 ? "bear" : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Net P/L",
						value: loading ? "—" : fmtUsd(stats.netPnl),
						tone: stats.netPnl > 0 ? "bull" : stats.netPnl < 0 ? "bear" : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
						label: "Avg Leverage",
						value: loading ? "—" : `${stats.avgLev.toFixed(1)}x`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-bold",
						id: "nav-chart-title",
						children: "Net Asset Value"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						id: "nav-chart-desc",
						children: "Live equity curve derived from your Delta positions. Use Tab and arrow keys to navigate."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							className: "gap-2",
							onClick: () => {
								positionsQ.refetch();
								accountQ.refetch();
							},
							"aria-label": "Refresh reports",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, {
								className: `h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`,
								"aria-hidden": true
							}), " Refresh"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							className: "gap-2",
							onClick: exportCsv,
							disabled: !daily.length,
							"aria-label": "Export balance sheet as CSV",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "h-3.5 w-3.5",
								"aria-hidden": true
							}), " Export CSV"]
						})]
					})]
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-72 animate-pulse rounded-md bg-muted/30",
					"aria-hidden": true
				}) : daily.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: backendDown ? "Waiting for backend" : "No trades yet",
					body: backendDown ? "The reports API isn't reachable right now. When the backend reconnects, your NAV curve, KPIs, and balance sheet will populate automatically." : "Once trades are executed on your Delta account, your NAV curve will appear here."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
					defaultValue: "daily",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							"aria-label": "Report timeframe",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "daily",
									children: "Daily"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "weekly",
									disabled: !weekly.length,
									children: "Weekly"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "monthly",
									disabled: !monthly.length,
									children: "Monthly"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "daily",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartPanel, {
								data: daily,
								kind: "area",
								label: "Daily net asset value"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "weekly",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartPanel, {
								data: weekly,
								kind: "line",
								label: "Weekly net asset value",
								color: "oklch(0.72 0.18 285)"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
							value: "monthly",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartPanel, {
								data: monthly,
								kind: "line",
								label: "Monthly net asset value",
								color: "oklch(0.82 0.17 85)",
								dot: true
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaperTradeLog, {
				positions: paperPositions,
				loading
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-3 font-display text-lg font-bold",
					children: "Balance Sheet Snapshot"
				}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-40 animate-pulse rounded-md bg-muted/30",
					"aria-hidden": true
				}) : daily.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "No entries",
					body: "Balance sheet fills automatically as trades close."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full min-w-[560px] text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
								className: "sr-only",
								children: "Recent daily balance sheet entries"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "text-left text-[11px] uppercase tracking-wider text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										className: "py-2",
										children: "Date"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										children: "Trades"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										children: "Realized PnL"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "col",
										children: "Balance"
									})
								] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "num",
								children: daily.slice(-8).reverse().map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-border/60",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "row",
											className: "py-2 text-left font-normal",
											children: d.d
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: d.trades }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: d.pnl >= 0 ? "text-bull" : "text-bear",
											children: fmtUsd(d.pnl)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: fmtUsd(d.nav) })
									]
								}, d.d))
							})
						]
					})
				})]
			})
		]
	});
}
function EmptyState({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-56 flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border/60 p-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, {
				className: "h-6 w-6 text-muted-foreground",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-medium",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-sm text-xs text-muted-foreground",
				children: body
			})
		]
	});
}
function ChartPanel({ data, kind, label, color = "oklch(0.78 0.17 165)", dot = false }) {
	const [view, setView] = (0, import_react.useState)("chart");
	const [idx, setIdx] = (0, import_react.useState)(Math.max(0, data.length - 1));
	const gradId = (0, import_react.useId)().replace(/:/g, "");
	if (!data.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
		title: "No data",
		body: "Not enough trades to render this timeframe yet."
	});
	const safeIdx = Math.min(Math.max(0, idx), data.length - 1);
	const min = Math.min(...data.map((p) => p.nav));
	const max = Math.max(...data.map((p) => p.nav));
	const first = data[0].nav;
	const last = data[data.length - 1].nav;
	const change = last - first;
	const changePct = first !== 0 ? change / first * 100 : 0;
	const summary = `${label}. ${data.length} points from ${data[0].d} to ${data[data.length - 1].d}. Start ${fmtUsd(first)}, end ${fmtUsd(last)}, change ${changePct.toFixed(2)} percent. Min ${fmtUsd(min)}, max ${fmtUsd(max)}.`;
	const onKey = (e) => {
		if (e.key === "ArrowRight") {
			e.preventDefault();
			setIdx((i) => Math.min(data.length - 1, i + 1));
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			setIdx((i) => Math.max(0, i - 1));
		} else if (e.key === "Home") {
			e.preventDefault();
			setIdx(0);
		} else if (e.key === "End") {
			e.preventDefault();
			setIdx(data.length - 1);
		}
	};
	const active = data[safeIdx];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-2 flex items-center justify-between gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-xs text-muted-foreground",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium text-foreground",
					children: active.d
				}),
				" · NAV",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "num text-foreground",
					children: fmtUsd(active.nav)
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "inline-flex rounded-md border border-border/60 p-0.5",
			role: "group",
			"aria-label": "Chart view",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setView("chart"),
				"aria-pressed": view === "chart",
				className: `inline-flex items-center gap-1 rounded px-2 py-1 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${view === "chart" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLine, {
					className: "h-3 w-3",
					"aria-hidden": true
				}), " Chart"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setView("table"),
				"aria-pressed": view === "table",
				className: `inline-flex items-center gap-1 rounded px-2 py-1 text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${view === "table" ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {
					className: "h-3 w-3",
					"aria-hidden": true
				}), " Table"]
			})]
		})]
	}), view === "chart" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "img",
		"aria-label": summary,
		tabIndex: 0,
		onKeyDown: onKey,
		className: "h-72 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "sr-only",
			children: [
				summary,
				" Selected point: ",
				active.d,
				", NAV ",
				fmtUsd(active.nav),
				". Use left and right arrows to move, Home and End to jump."
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: kind === "area" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
				data,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
						id: gradId,
						x1: "0",
						x2: "0",
						y1: "0",
						y2: "1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "0%",
							stopColor: color,
							stopOpacity: .5
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
							offset: "100%",
							stopColor: color,
							stopOpacity: 0
						})]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { strokeOpacity: .06 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "d",
						stroke: "oklch(0.68 0.03 260)",
						fontSize: 11
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						stroke: "oklch(0.68 0.03 260)",
						fontSize: 11
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
						background: "oklch(0.21 0.025 265)",
						border: "1px solid oklch(1 0 0 / 0.1)",
						borderRadius: 12,
						fontSize: 12
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
						dataKey: "nav",
						stroke: color,
						strokeWidth: 2,
						fill: `url(#${gradId})`
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
				data,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, { strokeOpacity: .06 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						dataKey: "d",
						stroke: "oklch(0.68 0.03 260)",
						fontSize: 11
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						stroke: "oklch(0.68 0.03 260)",
						fontSize: 11
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
						background: "oklch(0.21 0.025 265)",
						border: "1px solid oklch(1 0 0 / 0.1)",
						borderRadius: 12,
						fontSize: 12
					} }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
						dataKey: "nav",
						stroke: color,
						strokeWidth: 2,
						dot
					})
				]
			})
		})]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-72 overflow-auto rounded-md border border-border/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
					className: "sr-only",
					children: summary
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "sticky top-0 bg-background/80 text-left text-[11px] uppercase tracking-wider text-muted-foreground backdrop-blur",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							scope: "col",
							className: "px-3 py-2",
							children: "Point"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							scope: "col",
							className: "px-3 py-2",
							children: "NAV"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							scope: "col",
							className: "px-3 py-2",
							children: "PnL"
						})
					] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "num",
					children: data.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						"aria-selected": i === safeIdx,
						className: `border-t border-border/40 ${i === safeIdx ? "bg-muted/40" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								scope: "row",
								className: "px-3 py-1.5 text-left font-normal",
								children: p.d
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-1.5",
								children: fmtUsd(p.nav)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: `px-3 py-1.5 ${p.pnl >= 0 ? "text-bull" : "text-bear"}`,
								children: fmtUsd(p.pnl)
							})
						]
					}, p.d))
				})
			]
		})
	})] });
}
function PaperTradeLog({ positions, loading }) {
	const [q, setQ] = (0, import_react.useState)("");
	const { sorted: rows, key: sortKey, dir: sortDir, toggle: toggleSort } = useSort((0, import_react.useMemo)(() => q ? positions.filter((p) => p.coin_symbol.toLowerCase().includes(q.toLowerCase())) : positions, [positions, q]), (0, import_react.useMemo)(() => ({
		opened: byNumber((p) => new Date(p.opened_at).getTime()),
		symbol: byString((p) => p.coin_symbol),
		side: byString((p) => p.position_side),
		size: byNumber((p) => Number(p.size)),
		leverage: byNumber((p) => Number(p.leverage)),
		entry: byNumber((p) => Number(p.entry_price)),
		mark: byNumber((p) => Number(p.fill_price ?? p.current_price)),
		pnl: byNumber((p) => Number(p.pnl)),
		pnl_pct: byNumber((p) => Number(p.pnl_pct)),
		status: byString((p) => p.order_status)
	}), []), "opened", "desc");
	const stats = (0, import_react.useMemo)(() => {
		const withPnl = positions.filter((p) => typeof p.pnl === "number");
		const wins = withPnl.filter((p) => p.pnl > 0).length;
		return {
			wins,
			losses: withPnl.filter((p) => p.pnl < 0).length,
			net: withPnl.reduce((s, p) => s + (Number(p.pnl) || 0), 0),
			gross: withPnl.reduce((s, p) => s + Math.abs(Number(p.pnl) || 0), 0),
			winRate: withPnl.length ? wins / withPnl.length * 100 : 0,
			best: withPnl.reduce((m, p) => p.pnl > (m?.pnl ?? -Infinity) ? p : m, null),
			worst: withPnl.reduce((m, p) => p.pnl < (m?.pnl ?? Infinity) ? p : m, null),
			count: positions.length
		};
	}, [positions]);
	const exportCsv = () => {
		const csv = [[
			"opened_at",
			"coin",
			"side",
			"size",
			"leverage",
			"entry",
			"exit_or_mark",
			"stop_loss",
			"take_profit",
			"pnl",
			"pnl_pct",
			"status"
		], ...rows.map((p) => [
			p.opened_at,
			p.coin_symbol,
			p.position_side,
			p.size,
			p.leverage,
			p.entry_price,
			p.fill_price ?? p.current_price,
			p.stop_loss,
			p.take_profit,
			(p.pnl ?? 0).toFixed(2),
			(p.pnl_pct ?? 0).toFixed(2),
			p.order_status
		])].map((r) => r.join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `paper-trades-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "glass p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
							className: "h-4 w-4 text-primary",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold",
							children: "Paper Trade Log"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "text-[10px]",
							children: "Simulated"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "search",
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Filter by symbol…",
						"aria-label": "Filter paper trades by symbol",
						className: "h-8 rounded-md border border-border/60 bg-background/50 px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						className: "gap-2",
						onClick: exportCsv,
						disabled: !rows.length,
						"aria-label": "Export paper trades as CSV",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							className: "h-3.5 w-3.5",
							"aria-hidden": true
						}), " Export"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 grid grid-cols-2 gap-2 md:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
						label: "Trades",
						value: String(stats.count)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
						label: "Win Rate",
						value: `${stats.winRate.toFixed(1)}%`,
						tone: stats.winRate >= 50 ? "bull" : stats.winRate > 0 ? "bear" : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
						label: "Net PnL",
						value: fmtUsd(stats.net),
						tone: stats.net > 0 ? "bull" : stats.net < 0 ? "bear" : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
						label: "Best",
						value: stats.best ? `${stats.best.coin_symbol} ${fmtUsd(stats.best.pnl)}` : "—",
						tone: "bull"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
						label: "Worst",
						value: stats.worst ? `${stats.worst.coin_symbol} ${fmtUsd(stats.worst.pnl)}` : "—",
						tone: "bear"
					})
				]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-40 animate-pulse rounded-md bg-muted/30",
				"aria-hidden": true
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "No paper trades yet",
				body: "Approve a signal in paper mode or execute a manual paper trade to populate this log."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-96 overflow-auto rounded-md border border-border/60",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[820px] text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
							className: "sr-only",
							children: "Paper trade log with entry, exit, pnl and status"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "sticky top-0 bg-background/80 text-left text-[11px] uppercase tracking-wider text-muted-foreground backdrop-blur",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "Opened",
									active: sortKey === "opened",
									dir: sortDir,
									onClick: () => toggleSort("opened"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "Symbol",
									active: sortKey === "symbol",
									dir: sortDir,
									onClick: () => toggleSort("symbol"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "Side",
									active: sortKey === "side",
									dir: sortDir,
									onClick: () => toggleSort("side"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "Size",
									active: sortKey === "size",
									dir: sortDir,
									onClick: () => toggleSort("size"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "Lev",
									active: sortKey === "leverage",
									dir: sortDir,
									onClick: () => toggleSort("leverage"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "Entry",
									active: sortKey === "entry",
									dir: sortDir,
									onClick: () => toggleSort("entry"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "Mark/Fill",
									active: sortKey === "mark",
									dir: sortDir,
									onClick: () => toggleSort("mark"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									scope: "col",
									className: "px-3 py-2",
									children: "SL / TP"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "PnL",
									active: sortKey === "pnl",
									dir: sortDir,
									onClick: () => toggleSort("pnl"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "%",
									active: sortKey === "pnl_pct",
									dir: sortDir,
									onClick: () => toggleSort("pnl_pct"),
									className: "px-3 py-2"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortTh, {
									label: "Status",
									active: sortKey === "status",
									dir: sortDir,
									onClick: () => toggleSort("status"),
									className: "px-3 py-2"
								})
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "num",
							children: rows.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-t border-border/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										scope: "row",
										className: "px-3 py-1.5 text-left font-normal text-muted-foreground",
										children: new Date(p.opened_at).toLocaleString()
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-1.5 font-medium",
										children: p.coin_symbol
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: `px-3 py-1.5 ${p.position_side === "LONG" ? "text-bull" : "text-bear"}`,
										children: p.position_side
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-1.5",
										children: p.size
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-3 py-1.5",
										children: [p.leverage, "x"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-1.5",
										children: fmtUsd(p.entry_price)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-1.5",
										children: fmtUsd(p.fill_price ?? p.current_price)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "px-3 py-1.5 text-xs text-muted-foreground",
										children: [
											fmtUsd(p.stop_loss),
											" / ",
											fmtUsd(p.take_profit)
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: `px-3 py-1.5 ${p.pnl >= 0 ? "text-bull" : "text-bear"}`,
										children: fmtUsd(p.pnl)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: `px-3 py-1.5 ${p.pnl_pct >= 0 ? "text-bull" : "text-bear"}`,
										children: [p.pnl_pct?.toFixed(2), "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-1.5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											variant: "outline",
											className: "text-[10px]",
											children: p.order_status
										})
									})
								]
							}, p._id))
						})
					]
				})
			})
		]
	});
}
function MiniStat({ label, value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border/60 p-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[10px] uppercase tracking-widest text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `num mt-0.5 text-sm font-semibold ${tone === "bull" ? "text-bull" : tone === "bear" ? "text-bear" : ""}`,
			children: value
		})]
	});
}
function Kpi({ label, value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "glass p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[11px] uppercase tracking-widest text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `num mt-1 text-2xl font-bold ${tone === "bull" ? "text-bull" : tone === "bear" ? "text-bear" : ""}`,
			children: value
		})]
	});
}
//#endregion
export { Reports as component };
