import { i as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { i as subscribeAutoExitLog, n as autoExitLogToCsv, r as clearAutoExitLog } from "./_ssr/auto-exit-log-BQTLxyvi.mjs";
import { Q as Download, _t as ArrowUp, b as ShieldAlert, ct as ChevronLeft, d as TrendingUp, f as TrendingDown, p as Trash2, st as ChevronRight, u as TriangleAlert, vt as ArrowUpDown, yt as ArrowDown } from "./_libs/lucide-react.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-CYB-gyWu.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
import { n as byString, r as useSort, t as byNumber } from "./_ssr/use-sort-C8DjXofM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.activity-DkJv2xEV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SortHead({ label, active, dir, onClick, align = "left" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
		className: align === "right" ? "text-right" : "",
		"aria-sort": active ? dir === "asc" ? "ascending" : "descending" : "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick,
			className: `inline-flex items-center gap-1 ${active ? "text-primary" : "hover:text-foreground"}`,
			children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(active ? dir === "asc" ? ArrowUp : ArrowDown : ArrowUpDown, {
				className: "h-3 w-3",
				"aria-hidden": true
			})]
		})
	});
}
var kindLabel = {
	reversal_close: "Trend reversal · closed",
	reversal_close_failed: "Trend reversal · failed",
	trailing_sl_update: "Trailing SL · tightened",
	trailing_sl_failed: "Trailing SL · failed"
};
function KindBadge({ kind }) {
	const { icon: Icon, cls } = {
		reversal_close: {
			icon: TrendingDown,
			cls: "bg-amber-500/15 text-amber-300 border-amber-500/30"
		},
		reversal_close_failed: {
			icon: ShieldAlert,
			cls: "bg-red-500/15 text-red-300 border-red-500/30"
		},
		trailing_sl_update: {
			icon: TrendingUp,
			cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
		},
		trailing_sl_failed: {
			icon: TriangleAlert,
			cls: "bg-red-500/15 text-red-300 border-red-500/30"
		}
	}[kind];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
		variant: "outline",
		className: `gap-1 border ${cls}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3 w-3" }), kindLabel[kind]]
	});
}
function fmt(n, digits = 4) {
	if (n === void 0 || n === null || Number.isNaN(n)) return "—";
	return n < 1 && n > -1 ? n.toFixed(digits + 1) : n.toFixed(2);
}
function ActivityPage() {
	const [entries, setEntries] = (0, import_react.useState)([]);
	const [kind, setKind] = (0, import_react.useState)("all");
	const [symbol, setSymbol] = (0, import_react.useState)("");
	const [q, setQ] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => subscribeAutoExitLog(setEntries), []);
	const symbols = (0, import_react.useMemo)(() => Array.from(new Set(entries.map((e) => e.symbol))).sort(), [entries]);
	const filtered = (0, import_react.useMemo)(() => {
		const needle = q.trim().toLowerCase();
		return entries.filter((e) => {
			if (kind !== "all" && e.kind !== kind) return false;
			if (symbol && e.symbol !== symbol) return false;
			if (needle) {
				if (!`${e.symbol} ${e.positionId} ${e.signalId ?? ""} ${e.note ?? ""} ${e.error ?? ""}`.toLowerCase().includes(needle)) return false;
			}
			return true;
		});
	}, [
		entries,
		kind,
		symbol,
		q
	]);
	const stats = (0, import_react.useMemo)(() => {
		return {
			total: filtered.length,
			reversals: filtered.filter((e) => e.kind === "reversal_close").length,
			trailingUpdates: filtered.filter((e) => e.kind === "trailing_sl_update").length,
			failures: filtered.filter((e) => e.kind.endsWith("_failed")).length
		};
	}, [filtered]);
	const { sorted, key: sortKey, dir: sortDir, toggle: toggleSort } = useSort(filtered, (0, import_react.useMemo)(() => ({
		time: byNumber((e) => new Date(e.ts).getTime()),
		kind: byString((e) => e.kind),
		symbol: byString((e) => e.symbol),
		side: byString((e) => e.positionSide),
		entry: byNumber((e) => e.entryPrice),
		mark: byNumber((e) => e.markPrice)
	}), []), "time", "desc");
	const PAGE_SIZES = [
		10,
		25,
		50,
		100
	];
	const [pageSize, setPageSize] = (0, import_react.useState)(25);
	const [page, setPage] = (0, import_react.useState)(1);
	const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
	(0, import_react.useEffect)(() => {
		if (page > totalPages) setPage(1);
	}, [totalPages, page]);
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		kind,
		symbol,
		q,
		pageSize,
		sortKey,
		sortDir
	]);
	const pageStart = (page - 1) * pageSize;
	const paged = sorted.slice(pageStart, pageStart + pageSize);
	const download = () => {
		const csv = autoExitLogToCsv(sorted);
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `auto-exit-log-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[:T]/g, "-")}.csv`;
		a.click();
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-2 gap-3 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Events",
					value: stats.total
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Reversal closes",
					value: stats.reversals
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Trailing SL updates",
					value: stats.trailingUpdates
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Failures",
					value: stats.failures,
					tone: stats.failures ? "danger" : "neutral"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "glass",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
				className: "flex flex-col gap-3 pb-3 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-base",
					children: "Auto-Exit Activity Log"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Every automated exit and trailing-stop adjustment, with the signal / threshold that triggered it."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: kind,
							onValueChange: (v) => setKind(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "h-9 w-[200px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Event type" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "all",
									children: "All events"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "reversal_close",
									children: "Trend reversal closes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "reversal_close_failed",
									children: "Reversal failures"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "trailing_sl_update",
									children: "Trailing SL updates"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "trailing_sl_failed",
									children: "Trailing SL failures"
								})
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: symbol || "__all__",
							onValueChange: (v) => setSymbol(v === "__all__" ? "" : v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "h-9 w-[160px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Symbol" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "__all__",
								children: "All symbols"
							}), symbols.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: s,
								children: s
							}, s))] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search notes / IDs…",
							className: "h-9 w-[200px]"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: download,
							disabled: !filtered.length,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-1 h-3.5 w-3.5" }), "CSV"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => {
								if (confirm("Clear the activity log?")) clearAutoExitLog();
							},
							disabled: !entries.length,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-1 h-3.5 w-3.5" }), "Clear"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
				className: "p-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Time",
							active: sortKey === "time",
							dir: sortDir,
							onClick: () => toggleSort("time")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Event",
							active: sortKey === "kind",
							dir: sortDir,
							onClick: () => toggleSort("kind")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Symbol",
							active: sortKey === "symbol",
							dir: sortDir,
							onClick: () => toggleSort("symbol")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Side",
							active: sortKey === "side",
							dir: sortDir,
							onClick: () => toggleSort("side")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Entry",
							active: sortKey === "entry",
							dir: sortDir,
							onClick: () => toggleSort("entry"),
							align: "right"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortHead, {
							label: "Mark",
							active: sortKey === "mark",
							dir: sortDir,
							onClick: () => toggleSort("mark"),
							align: "right"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Trigger" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Order / Result" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [sorted.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						colSpan: 8,
						className: "py-10 text-center text-sm text-muted-foreground",
						children: "No auto-exit events recorded yet. Runs while Trade Execution Mode = auto and rules are enabled."
					}) }), paged.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, {
						className: "align-top",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "whitespace-nowrap text-xs text-muted-foreground",
								children: new Date(e.ts).toLocaleString()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KindBadge, { kind: e.kind }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "font-mono text-xs",
								children: e.symbol
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: e.positionSide === "LONG" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-red-500/30 bg-red-500/10 text-red-300",
								children: e.positionSide
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-right font-mono text-xs",
								children: fmt(e.entryPrice)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "text-right font-mono text-xs",
								children: fmt(e.markPrice)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "min-w-[220px] text-xs",
								children: e.kind.startsWith("reversal") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										"Opposite ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: e.signalSide }),
										" signal",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-emerald-300",
											children: e.signalConfidence != null ? `${(e.signalConfidence * 100).toFixed(0)}%` : "—"
										}),
										" ",
										"≥ threshold",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: e.reverseMinConfidence != null ? `${(e.reverseMinConfidence * 100).toFixed(0)}%` : "—"
										})
									] }), e.signalId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono text-[10px] text-muted-foreground",
										children: [
											"signal ",
											e.signalId.slice(0, 10),
											"…"
										]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											"Peak ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono",
												children: fmt(e.peakPrice)
											}),
											" · profit",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-emerald-300",
												children: e.profitPct != null ? `${e.profitPct.toFixed(2)}%` : "—"
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-muted-foreground",
											children: [
												"Activate ≥ ",
												e.trailingActivatePct,
												"% · distance ",
												e.trailingDistancePct,
												"%"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											"SL ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono",
												children: fmt(e.previousSl)
											}),
											" →",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-mono text-emerald-300",
												children: fmt(e.newSl)
											})
										] })
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
								className: "min-w-[180px] text-xs",
								children: e.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-red-300",
									children: e.error
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-emerald-300",
											children: e.orderStatus ?? "submitted"
										}),
										e.orderId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono text-[10px] text-muted-foreground",
											children: ["order ", e.orderId]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "font-mono text-[10px] text-muted-foreground",
											children: [
												"pos ",
												e.positionId.slice(0, 10),
												"…"
											]
										})
									]
								})
							})
						]
					}, e.id))] })] })
				}), filtered.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 border-t border-border/60 px-4 py-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rows" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: String(pageSize),
								onValueChange: (v) => setPageSize(Number(v)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-7 w-[80px]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PAGE_SIZES.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: String(n),
									children: n
								}, n)) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								pageStart + 1,
								"-",
								Math.min(pageStart + pageSize, filtered.length),
								" of ",
								filtered.length
							] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7 px-2",
								disabled: page <= 1,
								onClick: () => setPage((p) => Math.max(1, p - 1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-3.5 w-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "px-1",
								children: [
									"Page ",
									page,
									" / ",
									totalPages
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7 px-2",
								disabled: page >= totalPages,
								onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })
							})
						]
					})]
				})]
			})]
		})]
	});
}
function StatCard({ label, value, tone = "neutral" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[11px] uppercase tracking-widest text-muted-foreground",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 font-display text-2xl font-semibold ${tone === "danger" && value > 0 ? "text-red-300" : ""}`,
				children: value
			})]
		})
	});
}
//#endregion
export { ActivityPage as component };
