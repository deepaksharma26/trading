import { i as __toESM } from "./_runtime.mjs";
import { n as backendApi } from "./_ssr/backend-client-BPfsMkWj.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { G as History, J as Funnel, N as OctagonAlert, d as TrendingUp, f as TrendingDown, mt as Briefcase, n as X } from "./_libs/lucide-react.mjs";
import { n as fmtNum, r as fmtUsd } from "./_ssr/mock-data-BjF7e4fg.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { a as keepPreviousData } from "./_libs/tanstack__query-core.mjs";
import { t as useQuery } from "./_libs/tanstack__react-query.mjs";
import { t as useLivePnl } from "./_ssr/use-live-pnl-BFqoQdRV.mjs";
import { _ as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./_ssr/alert-dialog-CGuPTaLF.mjs";
import { a as getTradeLimits, r as countTradesToday } from "./_ssr/user-prefs-ClCEiTot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.positions-DwWtFFQp.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function fmtSigned(n) {
	return `${n >= 0 ? "+" : ""}${fmtNum(n)}`;
}
function PositionsPage() {
	const nav = useNavigate();
	const { positions, currentPnl, dayPnl, openCount, connected } = useLivePnl();
	const [coinFilter, setCoinFilter] = (0, import_react.useState)("all");
	const [sideFilter, setSideFilter] = (0, import_react.useState)("all");
	const [modeFilter, setModeFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("pnl_desc");
	const [closing, setClosing] = (0, import_react.useState)({});
	const [bulkBusy, setBulkBusy] = (0, import_react.useState)(false);
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("open");
	const [historyPage, setHistoryPage] = (0, import_react.useState)(1);
	const HISTORY_PAGE_SIZE = 25;
	const historyEnabled = statusFilter !== "open";
	const historyQuery = useQuery({
		queryKey: ["positions-history", {
			coinFilter,
			sideFilter,
			historyPage
		}],
		enabled: historyEnabled,
		placeholderData: keepPreviousData,
		staleTime: 15e3,
		retry: 1,
		queryFn: () => backendApi.listSignalHistory({
			q: coinFilter !== "all" ? coinFilter : "",
			side: sideFilter !== "all" ? sideFilter : "",
			outcome: "",
			sort: "created_at",
			dir: "desc",
			page: historyPage,
			limit: HISTORY_PAGE_SIZE
		})
	});
	const closedItems = (0, import_react.useMemo)(() => {
		return (historyQuery.data?.items ?? []).filter((i) => i.outcome === "target_hit" || i.outcome === "stop_hit" || i.outcome === "expired");
	}, [historyQuery.data]);
	const closedTotal = historyQuery.data?.total ?? 0;
	const coinOptions = (0, import_react.useMemo)(() => Array.from(new Set(positions.map((p) => p.coin_symbol).filter(Boolean))).sort(), [positions]);
	const visible = (0, import_react.useMemo)(() => {
		let arr = positions;
		if (coinFilter !== "all") arr = arr.filter((p) => p.coin_symbol === coinFilter);
		if (sideFilter !== "all") arr = arr.filter((p) => p.position_side === sideFilter);
		if (modeFilter !== "all") arr = arr.filter((p) => modeFilter === "paper" ? p.execution_mode === "paper" : p.execution_mode !== "paper");
		if (sortBy !== "none") arr = [...arr].sort((a, b) => {
			if (sortBy === "pnl_desc" || sortBy === "pnl_asc") {
				const av = Number(a.pnl) || 0;
				const bv = Number(b.pnl) || 0;
				return sortBy === "pnl_desc" ? bv - av : av - bv;
			}
			const at = a.opened_at ? Date.parse(a.opened_at) : 0;
			const bt = b.opened_at ? Date.parse(b.opened_at) : 0;
			return sortBy === "opened_desc" ? bt - at : at - bt;
		});
		return arr;
	}, [
		positions,
		coinFilter,
		sideFilter,
		modeFilter,
		sortBy
	]);
	const filtersActive = coinFilter !== "all" || sideFilter !== "all" || modeFilter !== "all";
	const closeOne = async (p) => {
		setClosing((s) => ({
			...s,
			[p._id]: true
		}));
		try {
			await backendApi.closePosition(p._id);
			toast.success(`Closed ${p.position_side} ${p.coin_symbol}`);
		} catch (e) {
			toast.error("Close failed", { description: String(e instanceof Error ? e.message : e) });
		} finally {
			setClosing((s) => ({
				...s,
				[p._id]: false
			}));
		}
	};
	const closeMany = async (ids) => {
		setBulkBusy(true);
		let ok = 0, fail = 0;
		for (const id of ids) try {
			await backendApi.closePosition(id);
			ok++;
		} catch {
			fail++;
		}
		setBulkBusy(false);
		if (ok) toast.success(`Closed ${ok} position${ok === 1 ? "" : "s"}`);
		if (fail) toast.error(`${fail} close${fail === 1 ? "" : "s"} failed`);
	};
	const limits = getTradeLimits();
	const dailyCount = countTradesToday();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Portfolio summary",
				className: "grid grid-cols-2 gap-3 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PnlCard, {
						label: "Current PnL",
						value: currentPnl,
						hint: "Unrealized · all open",
						positive: currentPnl >= 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PnlCard, {
						label: "Day PnL",
						value: dayPnl,
						hint: "Positions opened today",
						positive: dayPnl >= 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, { className: "h-4 w-4" }),
						label: "Open positions",
						value: String(openCount),
						hint: connected ? "Stream connected" : "Reconnecting…"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-4 w-4" }),
						label: "Limits",
						value: `${limits.maxActive ?? "∞"} · ${limits.maxPerDay ?? "∞"}/day`,
						hint: `Today: ${dailyCount} initiated`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": "Filter positions",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass flex flex-wrap items-center gap-2 p-3 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "uppercase tracking-widest text-muted-foreground",
								children: "Coin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: coinFilter,
								onChange: (e) => setCoinFilter(e.target.value),
								className: "min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1",
								"aria-label": "Filter by coin",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All"
								}), coinOptions.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c,
									children: c
								}, c))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "uppercase tracking-widest text-muted-foreground",
								children: "Side"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: sideFilter,
								onChange: (e) => setSideFilter(e.target.value),
								className: "min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1",
								"aria-label": "Filter by side",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "LONG",
										children: "Long"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "SHORT",
										children: "Short"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "uppercase tracking-widest text-muted-foreground",
								children: "Mode"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: modeFilter,
								onChange: (e) => setModeFilter(e.target.value),
								className: "min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1",
								"aria-label": "Filter by mode",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "live",
										children: "Live"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "paper",
										children: "Paper"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "uppercase tracking-widest text-muted-foreground",
								children: "Sort"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: sortBy,
								onChange: (e) => setSortBy(e.target.value),
								className: "min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1",
								"aria-label": "Sort positions",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "pnl_desc",
										children: "PnL · high → low"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "pnl_asc",
										children: "PnL · low → high"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "opened_desc",
										children: "Newest first"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "opened_asc",
										children: "Oldest first"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "none",
										children: "Default"
									})
								]
							})]
						}),
						filtersActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							variant: "ghost",
							className: "h-8 px-2 text-xs",
							onClick: () => {
								setCoinFilter("all");
								setSideFilter("all");
								setModeFilter("all");
							},
							children: "Reset filters"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-auto text-muted-foreground",
							children: [
								"Showing ",
								visible.length,
								" of ",
								positions.length
							]
						}),
						positions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "destructive",
								disabled: bulkBusy,
								className: "gap-1 font-bold uppercase",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OctagonAlert, {
									className: "h-4 w-4",
									"aria-hidden": true
								}), "Panic close all"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, {
							className: "flex items-center gap-2 text-rose-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OctagonAlert, {
								className: "h-5 w-5",
								"aria-hidden": true
							}), " PANIC CLOSE ALL"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
							"Market-close every one of your ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: positions.length }),
							" open position",
							positions.length === 1 ? "" : "s",
							" immediately. This can't be undone."
						] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
							onClick: () => closeMany(positions.map((p) => p._id)),
							className: "bg-rose-500 text-primary-foreground hover:bg-rose-500/90",
							children: "Yes — close everything"
						})] })] })] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": "Trade status",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass flex flex-wrap items-center gap-2 p-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": "Filter by trade status",
						className: "inline-flex rounded-lg border border-border bg-secondary/30 p-0.5",
						children: [
							{
								k: "open",
								label: `Open (${positions.length})`
							},
							{
								k: "closed",
								label: "Closed"
							},
							{
								k: "all",
								label: "All"
							}
						].map((t) => {
							const active = statusFilter === t.k;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								role: "tab",
								"aria-selected": active,
								type: "button",
								onClick: () => {
									setStatusFilter(t.k);
									setHistoryPage(1);
								},
								className: `min-h-8 rounded-md px-3 py-1 font-semibold uppercase tracking-wider transition ${active ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"}`,
								children: t.label
							}, t.k);
						})
					}), historyEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-auto text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, {
							className: "mr-1 inline h-3 w-3",
							"aria-hidden": true
						}), historyQuery.isFetching ? "Loading history…" : `${closedTotal} previous trade${closedTotal === 1 ? "" : "s"}`]
					})]
				})
			}),
			(statusFilter === "open" || statusFilter === "all") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Open positions",
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-[11px] font-semibold uppercase tracking-widest text-muted-foreground",
					children: "Open positions"
				}), visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-12 text-center text-sm text-muted-foreground",
					children: [positions.length === 0 ? "No open positions — approve a signal from the Dashboard to get started." : "No positions match the current filters.", positions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => nav({ to: "/dashboard" }),
							children: "Go to Dashboard"
						})
					})]
				}) : visible.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PositionRow, {
					p,
					busy: !!closing[p._id],
					onClose: () => closeOne(p)
				}, p._id))]
			}),
			historyEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": "Closed trades",
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-[11px] font-semibold uppercase tracking-widest text-muted-foreground",
					children: "Previous trades"
				}), historyQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "glass p-8 text-center text-sm text-muted-foreground",
					children: "Loading closed trades…"
				}) : historyQuery.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "glass p-8 text-center text-sm text-rose-300",
					children: "Couldn't load trade history — backend unreachable."
				}) : closedItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "glass p-8 text-center text-sm text-muted-foreground",
					children: "No closed trades yet for the current filters."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [closedItems.map((it) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClosedTradeRow, { item: it }, it._id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between pt-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Page ", historyPage] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: historyPage <= 1 || historyQuery.isFetching,
							onClick: () => setHistoryPage((p) => Math.max(1, p - 1)),
							children: "Previous"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							disabled: historyQuery.isFetching || closedItems.length < HISTORY_PAGE_SIZE && (historyQuery.data?.items.length ?? 0) < HISTORY_PAGE_SIZE,
							onClick: () => setHistoryPage((p) => p + 1),
							children: "Next"
						})]
					})]
				})] })]
			})
		]
	});
}
function PnlCard({ label, value, hint, positive }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: `glass p-4 ${positive ? "border-emerald-500/30" : "border-rose-500/30"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] font-semibold uppercase tracking-widest text-muted-foreground",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(positive ? TrendingUp : TrendingDown, { className: `h-4 w-4 ${positive ? "text-emerald-400" : "text-rose-400"}` })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 font-display text-2xl font-bold tabular-nums ${positive ? "text-emerald-300" : "text-rose-300"}`,
				children: fmtSigned(value)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-[11px] text-muted-foreground",
				children: hint
			})
		]
	});
}
function StatCard({ icon, label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "glass p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] font-semibold uppercase tracking-widest",
					children: label
				}), icon]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 font-display text-2xl font-bold tabular-nums",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-[11px] text-muted-foreground",
				children: hint
			})
		]
	});
}
function PositionRow({ p, busy, onClose }) {
	const pnl = Number(p.pnl) || 0;
	const pnlPct = Number(p.pnl_pct) || 0;
	const positive = pnl >= 0;
	const paper = p.execution_mode === "paper";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-base font-bold",
								children: p.coin_symbol
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: p.position_side === "LONG" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-rose-500/40 bg-rose-500/10 text-rose-300",
								children: p.position_side
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: paper ? "border-amber-500/40 bg-amber-500/10 text-amber-300" : "border-primary/40 bg-primary/10 text-primary",
								children: paper ? "Paper" : "Live"
							}),
							p.leverage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								variant: "outline",
								children: [p.leverage, "×"]
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-[11px] text-muted-foreground tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Entry ", fmtNum(p.entry_price, (p.entry_price ?? 0) < 1 ? 4 : 2)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Mark ", fmtNum(p.current_price, (p.current_price ?? 0) < 1 ? 4 : 2)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["SL ", fmtNum(p.stop_loss, (p.stop_loss ?? 0) < 1 ? 4 : 2)] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["TP ", fmtNum(p.take_profit, (p.take_profit ?? 0) < 1 ? 4 : 2)] }),
							p.size ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Size ", fmtUsd(p.size)] }) : null
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `text-right tabular-nums ${positive ? "text-emerald-300" : "text-rose-300"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-lg font-bold",
						children: fmtSigned(pnl)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-[11px]",
						children: [pnlPct.toFixed(2), "%"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					onClick: onClose,
					disabled: busy,
					className: "gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), busy ? "Closing…" : "Close"]
				})
			]
		})
	});
}
function ClosedTradeRow({ item }) {
	const outcome = item.outcome;
	const isWin = outcome === "target_hit";
	const isLoss = outcome === "stop_hit";
	const tone = isWin ? "emerald" : isLoss ? "rose" : "amber";
	const outcomeLabel = outcome === "target_hit" ? "Target hit" : outcome === "stop_hit" ? "Stop hit" : outcome === "expired" ? "Expired" : outcome;
	const entry = Number(item.entry_price) || 0;
	const exit = isWin ? Number(item.take_profit) || 0 : isLoss ? Number(item.stop_loss) || 0 : 0;
	const pnlPct = entry > 0 && exit > 0 ? (item.position_side === "LONG" ? exit - entry : entry - exit) / entry * 100 * (item.leverage || 1) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-base font-bold",
							children: item.coin_symbol
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: item.position_side === "LONG" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-rose-500/40 bg-rose-500/10 text-rose-300",
							children: item.position_side
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: `border-${tone}-500/40 bg-${tone}-500/10 text-${tone}-300`,
							children: outcomeLabel
						}),
						item.leverage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							variant: "outline",
							children: [item.leverage, "×"]
						}) : null,
						item.algo_name ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "text-muted-foreground",
							children: item.algo_name
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-[11px] text-muted-foreground tabular-nums",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Entry ", fmtNum(entry, entry < 1 ? 4 : 2)] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["SL ", fmtNum(item.stop_loss, (item.stop_loss ?? 0) < 1 ? 4 : 2)] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["TP ", fmtNum(item.take_profit, (item.take_profit ?? 0) < 1 ? 4 : 2)] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Opened ", new Date(item.created_at).toLocaleString()] })
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `text-right tabular-nums ${isWin ? "text-emerald-300" : isLoss ? "text-rose-300" : "text-muted-foreground"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-lg font-bold",
					children: pnlPct == null ? "—" : `${pnlPct >= 0 ? "+" : ""}${pnlPct.toFixed(2)}%`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[11px]",
					children: [Math.round((item.confidence || 0) * 100), "% conf"]
				})]
			})]
		})
	});
}
//#endregion
export { PositionsPage as component };
