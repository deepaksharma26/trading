import { i as __toESM } from "./_runtime.mjs";
import { n as backendApi } from "./_ssr/backend-client-BPfsMkWj.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./_ssr/popover-Cmlz_mk1.mjs";
import { $ as DollarSign, A as Plus, C as Search, I as LoaderCircle, J as Funnel, N as OctagonAlert, P as Minus, V as Layers, W as Hourglass, _ as Star, a as WandSparkles, b as ShieldAlert, bt as Activity, ct as ChevronLeft, d as TrendingUp, dt as ChartLine, et as Crown, f as TrendingDown, i as WifiOff, m as Timer, n as X, nt as Clock, o as Wallet, p as Trash2, r as Wifi, st as ChevronRight, t as Zap, ut as Check, v as Sparkles } from "./_libs/lucide-react.mjs";
import { t as useDeltaTickers } from "./_ssr/use-delta-tickers-hvIFIINY.mjs";
import { n as fmtNum, r as fmtUsd, t as fmtCompact } from "./_ssr/mock-data-BjF7e4fg.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { l as useAlertsEngine } from "./_ssr/alert-rules-D1ADZ9mN.mjs";
import { n as useApprovalMode, r as useTradeThreshold } from "./_ssr/trade-approval-BlLe5SYA.mjs";
import { t as useBackendStream } from "./_ssr/use-backend-stream-Dr5Vfi2E.mjs";
import { _ as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-CYB-gyWu.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { t as Switch } from "./_ssr/switch-Cn1w-cIH.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, r as DialogDescription, s as useConnectionToasts, t as Dialog } from "./_ssr/use-connection-toasts-XIswRBwA.mjs";
import { t as Checkbox } from "./_ssr/checkbox-kt6FvQcE.mjs";
import { a as AlertDialogDescription, c as AlertDialogTitle, i as AlertDialogContent, l as AlertDialogTrigger, n as AlertDialogAction, o as AlertDialogFooter, r as AlertDialogCancel, s as AlertDialogHeader, t as AlertDialog } from "./_ssr/alert-dialog-CGuPTaLF.mjs";
import { i as fmtSpreadBps, n as FeedHealth, r as TickLatency, t as ConnectionPill$1 } from "./_ssr/feed-health-Bx5mf4i1.mjs";
import { i as getAllowedCoins, l as useRiskProfile, n as checkTradeLimits, o as isCoinAllowed, s as recordTradeInitiated } from "./_ssr/user-prefs-ClCEiTot.mjs";
import { a as openChartForSymbol, i as isRiskAllowed, n as RISK_META, r as getCoinRisk, s as useTrendMatrixPrefs } from "./_ssr/trend-matrix-prefs-Cbv-U9lw.mjs";
import { a as Viewport, i as ScrollAreaThumb, n as Root, r as ScrollAreaScrollbar, t as Corner } from "./_libs/radix-ui__react-scroll-area.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.dashboard-UVWlF2Nk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var ScrollArea = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Root, {
	ref,
	className: cn("relative overflow-hidden", className),
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Viewport, {
			className: "h-full w-full rounded-[inherit]",
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollBar, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Corner, {})
	]
}));
ScrollArea.displayName = Root.displayName;
var ScrollBar = import_react.forwardRef(({ className, orientation = "vertical", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaScrollbar, {
	ref,
	orientation,
	className: cn("flex touch-none select-none transition-colors", orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]", orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollAreaThumb, { className: "relative flex-1 rounded-full bg-border" })
}));
ScrollBar.displayName = ScrollAreaScrollbar.displayName;
var LS_ENABLED = "algo_registry:enabled_v1";
var LS_CUSTOM = "algo_registry:custom_v1";
var BUILTIN_ALGOS = [
	{
		key: "confluence",
		label: "Confluence"
	},
	{
		key: "ema_cross",
		label: "EMA Cross"
	},
	{
		key: "rsi_reversal",
		label: "RSI Reversal"
	},
	{
		key: "macd_momentum",
		label: "MACD Momentum"
	},
	{
		key: "bb_reversion",
		label: "BB Reversion"
	}
];
function readMap(key, fallback) {
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return fallback;
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
function writeMap(key, value) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
		window.dispatchEvent(new Event("algo-registry:change"));
	} catch {}
}
function getEnabledMap() {
	const map = readMap(LS_ENABLED, {});
	for (const a of BUILTIN_ALGOS) if (!(a.key in map)) map[a.key] = true;
	return map;
}
function setAlgoEnabled(key, enabled) {
	const map = getEnabledMap();
	map[key] = enabled;
	writeMap(LS_ENABLED, map);
}
function getCustomAlgos() {
	return readMap(LS_CUSTOM, []);
}
function addCustomAlgo(spec) {
	const list = getCustomAlgos().filter((a) => a.key !== spec.key);
	list.unshift(spec);
	writeMap(LS_CUSTOM, list);
	setAlgoEnabled(spec.key, true);
}
function removeCustomAlgo(key) {
	writeMap(LS_CUSTOM, getCustomAlgos().filter((a) => a.key !== key));
	const en = getEnabledMap();
	delete en[key];
	writeMap(LS_ENABLED, en);
}
/** Reactive hook — re-renders on any registry mutation (this tab or others). */
function useAlgoRegistry() {
	const [tick, setTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const bump = () => setTick((t) => t + 1);
		window.addEventListener("algo-registry:change", bump);
		window.addEventListener("storage", bump);
		return () => {
			window.removeEventListener("algo-registry:change", bump);
			window.removeEventListener("storage", bump);
		};
	}, []);
	const enabled = getEnabledMap();
	const custom = getCustomAlgos();
	return {
		tick,
		enabled,
		custom,
		all: [...BUILTIN_ALGOS.map((a) => ({
			...a,
			custom: false
		})), ...custom.map((a) => ({
			key: a.key,
			label: a.label,
			custom: true
		}))],
		toggle: (0, import_react.useCallback)((key, on) => setAlgoEnabled(key, on), []),
		add: (0, import_react.useCallback)((spec) => addCustomAlgo(spec), []),
		remove: (0, import_react.useCallback)((key) => removeCustomAlgo(key), [])
	};
}
function cmp(op, a, b) {
	switch (op) {
		case ">": return a > b;
		case "<": return a < b;
		case ">=": return a >= b;
		case "<=": return a <= b;
		case "==": return a === b;
	}
}
function matches(rules, snap) {
	if (!rules.length) return {
		ok: false,
		reasons: []
	};
	const reasons = [];
	for (const r of rules) {
		const v = snap[r.indicator];
		if (!Number.isFinite(v)) return {
			ok: false,
			reasons: []
		};
		if (!cmp(r.op, v, r.value)) return {
			ok: false,
			reasons: []
		};
		reasons.push(`${r.indicator} ${r.op} ${r.value} (=${Number(v).toFixed(2)})`);
	}
	return {
		ok: true,
		reasons
	};
}
function evaluateCustom(spec, snap) {
	const long = matches(spec.side_rules.long, snap);
	if (long.ok) return {
		side: "LONG",
		confidence: spec.confidence,
		reasons: long.reasons
	};
	const short = matches(spec.side_rules.short, snap);
	if (short.ok) return {
		side: "SHORT",
		confidence: spec.confidence,
		reasons: short.reasons
	};
	return null;
}
/** Validate an object into a CustomAlgoSpec, throwing with a readable msg. */
function parseCustomAlgoSpec(input) {
	if (!input || typeof input !== "object") throw new Error("spec must be an object");
	const o = input;
	const label = String(o.label ?? "").trim();
	if (!label) throw new Error("label required");
	const tf = String(o.timeframe ?? "1h");
	const conf = Math.min(.95, Math.max(.4, Number(o.confidence ?? .6)));
	const rules = o.side_rules;
	const validate = (arr) => {
		if (!Array.isArray(arr)) return [];
		return arr.flatMap((c) => {
			if (!c || typeof c !== "object") return [];
			const cc = c;
			const ind = String(cc.indicator);
			const op = String(cc.op);
			const value = Number(cc.value);
			if (![
				"rsi",
				"ema_fast_gt_slow",
				"macd_hist",
				"price_vs_bb_upper",
				"price_vs_bb_lower"
			].includes(ind) || ![
				">",
				"<",
				">=",
				"<=",
				"=="
			].includes(op) || !Number.isFinite(value)) return [];
			return [{
				indicator: ind,
				op,
				value
			}];
		});
	};
	const long = validate(rules?.long);
	const short = validate(rules?.short);
	if (long.length === 0 && short.length === 0) throw new Error("at least one side rule is required");
	return {
		key: String(o.key ?? `custom_${label.toLowerCase().replace(/[^a-z0-9]+/g, "_")}_${Date.now().toString(36)}`),
		label,
		description: o.description ? String(o.description) : void 0,
		timeframe: [
			"15m",
			"1h",
			"any"
		].includes(tf) ? tf : "1h",
		confidence: conf,
		side_rules: {
			long,
			short
		},
		created_at: (/* @__PURE__ */ new Date()).toISOString()
	};
}
function AlgoManager() {
	const { all, enabled, custom, toggle, add, remove } = useAlgoRegistry();
	const [open, setOpen] = (0, import_react.useState)(false);
	const enabledCount = all.filter((a) => enabled[a.key] !== false).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: "outline",
				className: "h-8 gap-1 px-2 text-xs",
				"aria-label": "Manage algorithms",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
						className: "h-3.5 w-3.5",
						"aria-hidden": true
					}),
					"Algos",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						className: "ml-1 border-primary/40 text-[10px] text-primary",
						children: [
							enabledCount,
							"/",
							all.length
						]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			align: "end",
			className: "w-[320px] p-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-border/60 px-3 py-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-semibold",
						children: "Active algorithms"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] text-muted-foreground",
						children: "Only enabled algos produce pending signals."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollArea, {
					className: "max-h-[280px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border/50",
						children: all.map((a) => {
							const isCustom = a.custom;
							const on = enabled[a.key] !== false;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between gap-2 px-3 py-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "truncate text-xs font-medium",
											children: a.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-[10px] uppercase tracking-widest text-muted-foreground",
											children: isCustom ? "Custom · AI-generated" : "Built-in"
										})]
									}),
									isCustom && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => remove(a.key),
										className: "rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
										"aria-label": `Delete ${a.label}`,
										title: "Delete custom algo",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
											className: "h-3 w-3",
											"aria-hidden": true
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: on,
										onCheckedChange: (v) => toggle(a.key, v),
										"aria-label": `Toggle ${a.label}`
									})
								]
							}, a.key);
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-border/60 p-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						className: "h-8 w-full gap-1 text-xs",
						onClick: () => setOpen(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							className: "h-3.5 w-3.5",
							"aria-hidden": true
						}), "Add new algo"]
					})
				})
			]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddAlgoDialog, {
			open,
			onOpenChange: setOpen,
			onCreated: (spec) => {
				add(spec);
				toast.success(`Algo "${spec.label}" added and enabled`);
			},
			existingCount: custom.length
		})]
	});
}
function AddAlgoDialog({ open, onOpenChange, onCreated, existingCount }) {
	const [name, setName] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [preview, setPreview] = (0, import_react.useState)(null);
	async function generate() {
		if (!name.trim()) {
			toast.error("Give the algo a name first");
			return;
		}
		setLoading(true);
		setPreview(null);
		try {
			const r = await fetch("/api/algo/generate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: name.trim(),
					description: description.trim()
				})
			});
			const j = await r.json();
			if (!r.ok) throw new Error(j?.error || `HTTP ${r.status}`);
			const spec = parseCustomAlgoSpec({
				...j.spec,
				label: j.spec?.label || name.trim(),
				description
			});
			setPreview(spec);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "AI generation failed");
		} finally {
			setLoading(false);
		}
	}
	function save() {
		if (!preview) return;
		onCreated(preview);
		setName("");
		setDescription("");
		setPreview(null);
		onOpenChange(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, {
						className: "h-4 w-4 text-primary",
						"aria-hidden": true
					}), "Add a new algorithm"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: ["Describe the setup in plain English. Lovable AI drafts a rule spec you can review before saving.", existingCount > 0 && ` You already have ${existingCount} custom algo${existingCount === 1 ? "" : "s"}.`] })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "algo-name",
								className: "text-xs",
								children: "Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "algo-name",
								value: name,
								onChange: (e) => setName(e.target.value),
								placeholder: "e.g. RSI Pullback in Uptrend",
								className: "h-9"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "algo-desc",
								className: "text-xs",
								children: "Idea (optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "algo-desc",
								value: description,
								onChange: (e) => setDescription(e.target.value),
								placeholder: "Long when trend is up (EMA20>EMA50) and RSI dips under 40. Short the mirror.",
								rows: 3,
								className: "text-xs"
							})]
						}),
						preview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-md border border-primary/30 bg-primary/5 p-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mb-2 flex items-center justify-between text-[10px] uppercase tracking-widest text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Draft spec · ",
										preview.timeframe,
										" · conf ",
										Math.round(preview.confidence * 100),
										"%"
									] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleList, {
									title: "Long",
									rules: preview.side_rules.long
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RuleList, {
									title: "Short",
									rules: preview.side_rules.short
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2 sm:gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: generate,
						disabled: loading,
						className: "gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							className: "h-3.5 w-3.5",
							"aria-hidden": true
						}), loading ? "Generating…" : preview ? "Regenerate" : "Generate with AI"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: save,
						disabled: !preview,
						children: "Save algo"
					})]
				})
			]
		})
	});
}
function RuleList({ title, rules }) {
	if (!rules.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1 text-[11px] text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "font-semibold",
			children: [title, ":"]
		}), " (no rules)"]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1 text-[11px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-semibold",
				children: [title, ":"]
			}),
			" ",
			rules.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "mr-2 rounded bg-background/60 px-1.5 py-0.5 font-mono",
				children: [
					r.indicator,
					" ",
					r.op,
					" ",
					r.value
				]
			}, i))
		]
	});
}
var ALGO_META = {
	confluence: {
		label: "Confluence",
		tone: "border-primary/40 text-primary bg-primary/10"
	},
	ema_cross: {
		label: "EMA Cross",
		tone: "border-sky-400/40 text-sky-300 bg-sky-500/10"
	},
	rsi_reversal: {
		label: "RSI Reversal",
		tone: "border-fuchsia-400/40 text-fuchsia-300 bg-fuchsia-500/10"
	},
	macd_momentum: {
		label: "MACD Momentum",
		tone: "border-amber-400/40 text-amber-300 bg-amber-500/10"
	},
	bb_reversion: {
		label: "BB Reversion",
		tone: "border-emerald-400/40 text-emerald-300 bg-emerald-500/10"
	},
	stochastic: {
		label: "Stochastic",
		tone: "border-violet-400/40 text-violet-300 bg-violet-500/10"
	}
};
function algoInfo(s) {
	const key = s.algo ?? "confluence";
	return {
		key,
		...ALGO_META[key] ?? {
			label: s.algo_name ?? key,
			tone: "border-border text-muted-foreground bg-muted/30"
		}
	};
}
function PendingApprovals({ signals, onResolved, connection, activeCount = 0, openPositions = [] }) {
	const [busy, setBusy] = (0, import_react.useState)({});
	const [sizeOverrides, setSizeOverrides] = (0, import_react.useState)({});
	const [levOverrides, setLevOverrides] = (0, import_react.useState)({});
	const [mode] = useApprovalMode();
	const [TRADE_THRESHOLD] = useTradeThreshold();
	const [riskProfile] = useRiskProfile();
	const [coinQuery, setCoinQuery] = (0, import_react.useState)("");
	const [algoFilter, setAlgoFilter] = (0, import_react.useState)("all");
	const [sideFilter, setSideFilter] = (0, import_react.useState)("all");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("confidence");
	const [sortDir, setSortDir] = (0, import_react.useState)("desc");
	const availableAlgos = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		signals.forEach((s) => set.add(s.algo ?? "confluence"));
		return Array.from(set);
	}, [signals]);
	const openSet = (0, import_react.useMemo)(() => {
		const s = /* @__PURE__ */ new Set();
		for (const p of openPositions) if (p?.coin_symbol && p?.position_side) s.add(`${p.coin_symbol}__${p.position_side}`);
		return s;
	}, [openPositions]);
	const filtered = (0, import_react.useMemo)(() => {
		const q = coinQuery.trim().toLowerCase();
		return signals.filter((s) => {
			if (openSet.has(`${s.coin_symbol}__${s.position_side}`)) return false;
			if (q && !s.coin_symbol.toLowerCase().includes(q)) return false;
			if (algoFilter !== "all" && (s.algo ?? "confluence") !== algoFilter) return false;
			if (sideFilter !== "all" && s.position_side !== sideFilter) return false;
			if (statusFilter !== "all") {
				const tradeable = (s.confidence ?? 0) >= TRADE_THRESHOLD;
				if (statusFilter === "trade" && !tradeable) return false;
				if (statusFilter === "wait" && tradeable) return false;
			}
			if (!isRiskAllowed(s.coin_symbol)) return false;
			return true;
		});
	}, [
		signals,
		coinQuery,
		algoFilter,
		sideFilter,
		statusFilter,
		TRADE_THRESHOLD,
		openSet
	]);
	const merged = (0, import_react.useMemo)(() => {
		const groups = /* @__PURE__ */ new Map();
		for (const s of filtered) {
			const key = `${s.coin_symbol}__${s.position_side}`;
			const arr = groups.get(key) ?? [];
			arr.push(s);
			groups.set(key, arr);
		}
		const out = [];
		for (const [, arr] of groups) {
			const sorted = [...arr].sort((a, b) => (b.confidence ?? 0) - (a.confidence ?? 0));
			const primary = sorted[0];
			const byAlgo = /* @__PURE__ */ new Map();
			for (const x of sorted) {
				const info = algoInfo(x);
				const conf = x.confidence ?? 0;
				const prev = byAlgo.get(info.key);
				if (!prev || conf > prev.confidence) byAlgo.set(info.key, {
					algo: info.key,
					label: info.label,
					tone: info.tone,
					confidence: conf,
					tradeable: conf >= TRADE_THRESHOLD
				});
			}
			const agreements = Array.from(byAlgo.values()).sort((a, b) => b.confidence - a.confidence);
			const avg = agreements.reduce((n, a) => n + a.confidence, 0) / Math.max(1, agreements.length);
			out.push({
				...primary,
				agreements,
				agreeCount: agreements.length,
				avgConfidence: avg
			});
		}
		const bestPerCoin = /* @__PURE__ */ new Map();
		for (const m of out) {
			const prev = bestPerCoin.get(m.coin_symbol);
			if (!prev || (m.confidence ?? 0) > (prev.confidence ?? 0) || (m.confidence ?? 0) === (prev.confidence ?? 0) && m.avgConfidence > prev.avgConfidence) bestPerCoin.set(m.coin_symbol, m);
		}
		return Array.from(bestPerCoin.values());
	}, [filtered, TRADE_THRESHOLD]);
	const ranked = (0, import_react.useMemo)(() => {
		const arr = [...merged];
		arr.sort((a, b) => {
			switch (sortBy) {
				case "coin": return a.coin_symbol.localeCompare(b.coin_symbol);
				case "side": return String(a.position_side).localeCompare(String(b.position_side));
				case "algo": return String(a.algo ?? "").localeCompare(String(b.algo ?? ""));
				case "expires": return new Date(a.expires_at).getTime() - new Date(b.expires_at).getTime();
				default: return (a.confidence ?? 0) - (b.confidence ?? 0);
			}
		});
		return sortDir === "desc" ? arr.reverse() : arr;
	}, [
		merged,
		sortBy,
		sortDir
	]);
	const best = ranked[0];
	const activeFilterCount = (coinQuery ? 1 : 0) + (algoFilter !== "all" ? 1 : 0) + (sideFilter !== "all" ? 1 : 0) + (statusFilter !== "all" ? 1 : 0);
	const resetFilters = () => {
		setCoinQuery("");
		setAlgoFilter("all");
		setSideFilter("all");
		setStatusFilter("all");
	};
	const PAGE_SIZES = [
		5,
		10,
		20,
		50
	];
	const [pageSize, setPageSize] = (0, import_react.useState)(5);
	const [page, setPage] = (0, import_react.useState)(1);
	const totalPages = Math.max(1, Math.ceil(ranked.length / pageSize));
	(0, import_react.useEffect)(() => {
		if (page > totalPages) setPage(1);
	}, [totalPages, page]);
	(0, import_react.useEffect)(() => {
		setPage(1);
	}, [
		coinQuery,
		algoFilter,
		sideFilter,
		statusFilter,
		sortBy,
		sortDir
	]);
	const pageStart = (page - 1) * pageSize;
	const pageItems = ranked.slice(pageStart, pageStart + pageSize);
	const idOf = (s) => s?._id ?? s?.id ?? "";
	const isLocal = (id) => typeof id === "string" && id.startsWith("local-");
	async function approve(s) {
		const id = idOf(s);
		if (!id) {
			toast.error("Approval failed", { description: "Signal is missing an id" });
			return;
		}
		if (!isCoinAllowed(s.coin_symbol)) {
			toast.error("Coin not in your tradable list", { description: `${s.coin_symbol} is not selected in Settings → Tradable coins.` });
			return;
		}
		if (!isRiskAllowed(s.coin_symbol)) {
			toast.error("Risk tier disabled", { description: `${s.coin_symbol} is classed as ${RISK_META[getCoinRisk(s.coin_symbol)].label} — enable that tier in Settings → Risk tiers.` });
			return;
		}
		if (openSet.has(`${s.coin_symbol}__${s.position_side}`)) {
			toast.error("Already in a trade", { description: `${s.coin_symbol} ${s.position_side} position is already open.` });
			return;
		}
		const limitReason = checkTradeLimits(activeCount);
		if (limitReason) {
			toast.error("Trade limit reached", { description: limitReason });
			return;
		}
		const override = sizeOverrides[id];
		const effectiveType = override?.type ?? riskProfile.sizingType;
		const effectiveValue = override?.value ?? riskProfile.sizingValue;
		const effectiveLev = levOverrides[id] ?? riskProfile.leverage;
		if (!Number.isFinite(effectiveValue) || effectiveValue <= 0) {
			toast.error("Invalid size", { description: "Size must be a positive number." });
			return;
		}
		setBusy((b) => ({
			...b,
			[id]: "approve"
		}));
		try {
			if (!isLocal(id)) await backendApi.approveSignal(id, {
				order_sizing_type: effectiveType,
				order_size_value: effectiveValue,
				leverage: effectiveLev
			});
			recordTradeInitiated();
			const sizeLabel = effectiveType === "FIXED_AMOUNT" ? fmtUsd(effectiveValue) : `${effectiveValue}% eq`;
			toast.success(`Approved ${s.position_side} ${s.coin_symbol}`, { description: isLocal(id) ? `Entry ${fmtNum(s.entry_price, s.entry_price < 1 ? 4 : 2)} · ${sizeLabel} · Paper (backend offline)` : `Entry ${fmtNum(s.entry_price, s.entry_price < 1 ? 4 : 2)} · ${sizeLabel} · Order submitted` });
			onResolved(id);
		} catch (e) {
			toast.error("Approval failed", { description: String(e instanceof Error ? e.message : e) });
		} finally {
			setBusy((b) => ({
				...b,
				[id]: void 0
			}));
		}
	}
	async function reject(s) {
		const id = idOf(s);
		if (!id) {
			toast.error("Reject failed", { description: "Signal is missing an id" });
			return;
		}
		setBusy((b) => ({
			...b,
			[id]: "reject"
		}));
		try {
			if (!isLocal(id)) await backendApi.rejectSignal(id);
			toast(`Rejected ${s.coin_symbol}`);
			onResolved(id);
		} catch (e) {
			toast.error("Reject failed", { description: String(e instanceof Error ? e.message : e) });
		} finally {
			setBusy((b) => ({
				...b,
				[id]: void 0
			}));
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "glass p-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 border-b border-border/60 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							className: "h-4 w-4 text-primary",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-sm font-bold tracking-tight",
							children: "Pending Signals"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							variant: "outline",
							className: "border-primary/40 text-primary",
							children: [ranked.length, ranked.length !== signals.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-1 text-muted-foreground",
								children: ["/ ", signals.length]
							})]
						}),
						best && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-1 hidden items-center gap-1 rounded-md border border-warning/40 bg-warning/10 px-2 py-0.5 text-[10px] uppercase tracking-widest text-warning sm:inline-flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
									className: "h-3 w-3",
									"aria-hidden": true
								}),
								"Best match · ",
								best.coin_symbol,
								" · ",
								Math.round((best.confidence ?? 0) * 100),
								"%"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionPill, { connection }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlgoManager, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-[10px] uppercase tracking-widest text-muted-foreground",
							children: [
								mode === "auto" ? "Auto-approve on" : "Manual approval",
								" · Trade ≥ ",
								Math.round(TRADE_THRESHOLD * 100),
								"%"
							]
						})
					]
				})]
			}),
			signals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2 border-b border-border/60 bg-background/30 px-4 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: coinQuery,
							onChange: (e) => setCoinQuery(e.target.value),
							placeholder: "Coin…",
							"aria-label": "Filter by coin",
							className: "h-8 w-[130px] pl-7 text-xs"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: algoFilter,
						onValueChange: setAlgoFilter,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-8 w-[140px] text-xs",
							"aria-label": "Filter by algorithm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Algorithm" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: "all",
							children: "All algorithms"
						}), availableAlgos.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: k,
							children: ALGO_META[k]?.label ?? k
						}, k))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: sideFilter,
						onValueChange: (v) => setSideFilter(v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-8 w-[100px] text-xs",
							"aria-label": "Filter by side",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All sides"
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: statusFilter,
						onValueChange: (v) => setStatusFilter(v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "h-8 w-[110px] text-xs",
							"aria-label": "Filter by status",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All status"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "trade",
								children: "Trade"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "wait",
								children: "Wait"
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "ml-auto flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase tracking-widest text-muted-foreground",
								children: "Sort"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: sortBy,
								onValueChange: (v) => setSortBy(v),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "h-8 w-[140px] text-xs",
									"aria-label": "Sort by",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "confidence",
										children: "Confidence"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "coin",
										children: "Coin"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "side",
										children: "Side"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "algo",
										children: "Algorithm"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "expires",
										children: "Expires"
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "h-8 px-2 text-xs",
								onClick: () => setSortDir((d) => d === "asc" ? "desc" : "asc"),
								title: sortDir === "desc" ? "Descending" : "Ascending",
								"aria-label": `Sort direction: ${sortDir === "desc" ? "descending" : "ascending"}`,
								children: sortDir === "desc" ? "↓" : "↑"
							}),
							activeFilterCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-8 px-2 text-xs",
								onClick: resetFilters,
								title: "Clear filters",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, {
										className: "mr-1 h-3 w-3",
										"aria-hidden": true
									}),
									"Clear (",
									activeFilterCount,
									")"
								]
							})
						]
					})
				]
			}),
			ranked.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 py-10 text-center text-xs text-muted-foreground",
				children: signals.length === 0 ? "No pending signals — waiting for the strategy engine." : "No signals match the current filters."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border/60",
				children: pageItems.map((s, idx) => {
					const sid = idOf(s);
					const conf = Math.round((s.confidence ?? 0) * 100);
					const tradeable = (s.confidence ?? 0) >= TRADE_THRESHOLD;
					const algo = algoInfo(s);
					const isBest = page === 1 && idx === 0 && ranked.length > 1 && sortBy === "confidence" && sortDir === "desc";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: `relative p-4 transition ${isBest ? "bg-warning/5 ring-1 ring-inset ring-warning/20" : ""}`,
						children: [
							isBest && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: "pointer-events-none absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-warning via-warning/60 to-transparent"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: [
												isBest && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
													className: "gap-1 bg-warning/20 text-warning hover:bg-warning/30",
													title: "Highest-confidence pending signal",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
														className: "h-3 w-3",
														"aria-hidden": true
													}), " Best"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-display text-base font-bold",
													children: s.coin_symbol
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RiskFlag, { symbol: s.coin_symbol }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
													variant: "outline",
													className: s.position_side === "LONG" ? "border-bull/40 text-bull" : "border-bear/40 text-bear",
													children: [s.position_side === "LONG" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, {
														className: "mr-1 h-3 w-3",
														"aria-hidden": true
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, {
														className: "mr-1 h-3 w-3",
														"aria-hidden": true
													}), s.position_side]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
													variant: "outline",
													className: algo.tone,
													title: `Best match: ${algo.label} · ${conf}%`,
													children: [
														algo.label,
														" · ",
														conf,
														"%"
													]
												}),
												s.agreements && s.agreements.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
													variant: "outline",
													className: "border-primary/30 bg-primary/5 text-primary",
													title: "Number of algorithms firing on this coin/side",
													children: [s.agreements.length, "× algos agree"]
												}),
												s.timeframe && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													variant: "outline",
													className: "border-border text-muted-foreground",
													children: s.timeframe
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusPill, { tradeable })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfidenceMeter, {
												pct: conf,
												tradeable,
												threshold: TRADE_THRESHOLD
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `num text-sm font-bold ${tradeable ? "text-bull" : "text-warning"}`,
												"aria-label": `Confidence ${conf} percent`,
												children: [conf, "%"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 max-w-xl text-xs leading-relaxed text-muted-foreground",
											children: s.rationale
										}),
										s.agreements && s.agreements.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex flex-wrap items-center gap-1.5",
											"aria-label": "Algorithm agreements",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[9px] uppercase tracking-widest text-muted-foreground",
													children: "Algo consensus"
												}),
												s.agreements.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: `inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] ${a.tone}`,
													title: `${a.label}: ${Math.round(a.confidence * 100)}% · ${a.tradeable ? "Trade" : "Wait"}`,
													children: [a.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "num font-semibold",
														children: [Math.round(a.confidence * 100), "%"]
													})]
												}, `${a.algo}-${i}`)),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "ml-1 text-[10px] text-muted-foreground",
													children: [
														"avg ",
														Math.round(s.avgConfidence * 100),
														"%"
													]
												})
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:flex-col sm:items-stretch",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										onClick: () => approve(s),
										disabled: !!busy[sid],
										className: tradeable ? "min-h-9 gap-1 bg-bull font-semibold text-primary-foreground shadow-sm shadow-bull/20 hover:bg-bull/90 sm:min-w-[9rem]" : "min-h-9 gap-1 bg-warning font-semibold text-primary-foreground shadow-sm shadow-warning/20 hover:bg-warning/90 sm:min-w-[9rem]",
										title: tradeable ? "Confidence at or above trade threshold" : "Below trade threshold — approve to override",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "h-3.5 w-3.5",
											"aria-hidden": true
										}), busy[sid] === "approve" ? "Placing…" : tradeable ? "Trade" : "Approve anyway"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => reject(s),
										disabled: !!busy[sid],
										className: "min-h-9 gap-1 border-bear/40 text-bear hover:bg-bear-soft sm:min-w-[9rem]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
											className: "h-3.5 w-3.5",
											"aria-hidden": true
										}), " Reject"]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kv, {
										label: "Entry",
										value: fmtNum(s.entry_price, s.entry_price < 1 ? 4 : 2)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kv, {
										label: "Stop",
										value: fmtNum(s.stop_loss, s.stop_loss < 1 ? 4 : 2),
										tone: "bear"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kv, {
										label: "Target",
										value: fmtNum(s.take_profit, s.take_profit < 1 ? 4 : 2),
										tone: "bull"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizeEditor, {
										signalId: sid,
										initialType: riskProfile.sizingType,
										initialValue: riskProfile.sizingValue,
										override: sizeOverrides[sid],
										onChange: (next) => setSizeOverrides((m) => ({
											...m,
											[sid]: next
										})),
										disabled: !!busy[sid]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeverageEditor, {
										signalId: sid,
										initialValue: riskProfile.leverage,
										override: levOverrides[sid],
										onChange: (n) => setLevOverrides((m) => ({
											...m,
											[sid]: n
										})),
										disabled: !!busy[sid]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground",
								children: [
									s.indicators?.rsi != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["RSI ", Number(s.indicators.rsi).toFixed(0)] }),
									s.indicators?.macd && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["MACD ", s.indicators.macd] }),
									s.indicators?.ema && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["EMA ", s.indicators.ema] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
												className: "h-3 w-3",
												"aria-hidden": true
											}),
											" expires",
											" ",
											new Date(s.expires_at).toLocaleTimeString([], {
												hour: "2-digit",
												minute: "2-digit"
											})
										]
									})
								]
							})
						]
					}, sid || `${s.coin_symbol}-${idx}`);
				})
			}),
			ranked.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 border-t border-border/60 px-4 py-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rows" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: String(pageSize),
							onValueChange: (v) => {
								setPageSize(Number(v));
								setPage(1);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "h-7 w-[70px]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: PAGE_SIZES.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: String(n),
								children: n
							}, n)) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							pageStart + 1,
							"-",
							Math.min(pageStart + pageSize, ranked.length),
							" of ",
							ranked.length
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
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
								className: "h-3.5 w-3.5",
								"aria-hidden": true
							})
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
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
								className: "h-3.5 w-3.5",
								"aria-hidden": true
							})
						})
					]
				})]
			})
		]
	});
}
function RiskFlag({ symbol }) {
	const meta = RISK_META[getCoinRisk(symbol)];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${meta.tone}`,
		title: `${meta.label} — ${meta.description}`,
		"aria-label": `Risk tier: ${meta.label}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: `h-1.5 w-1.5 rounded-full ${meta.dot}`,
			"aria-hidden": true
		}), meta.label]
	});
}
function StatusPill({ tradeable }) {
	return tradeable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1 rounded-md border border-bull/50 bg-bull/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-bull",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
			className: "h-3 w-3",
			"aria-hidden": true
		}), " Trade"]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1 rounded-md border border-warning/50 bg-warning/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-warning",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hourglass, {
			className: "h-3 w-3",
			"aria-hidden": true
		}), " Wait"]
	});
}
function ConfidenceMeter({ pct, tradeable, threshold = .6 }) {
	const TRADE_THRESHOLD = threshold;
	const clamped = Math.max(0, Math.min(100, pct));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-1.5 w-40 overflow-hidden rounded-full bg-muted/40",
		role: "progressbar",
		"aria-valuenow": clamped,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-label": "Signal confidence",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `h-full rounded-full transition-[width] ${tradeable ? "bg-bull" : "bg-warning"}`,
			style: { width: `${clamped}%` }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-y-0 w-px bg-foreground/40",
			style: { left: `${TRADE_THRESHOLD * 100}%` },
			title: `Trade threshold ${Math.round(TRADE_THRESHOLD * 100)}%`,
			"aria-hidden": true
		})]
	});
}
function SizeEditor({ signalId, initialType, initialValue, override, onChange, disabled }) {
	const type = override?.type ?? initialType;
	const value = override?.value ?? initialValue;
	const isPct = type === "PERCENTAGE";
	const inputId = `size-${signalId}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border bg-background/30 px-2 py-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: inputId,
				className: "text-[9px] uppercase tracking-widest text-muted-foreground",
				children: "Size"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "inline-flex overflow-hidden rounded border border-border/60",
				role: "group",
				"aria-label": "Sizing type",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled,
					"aria-pressed": !isPct,
					onClick: () => onChange({
						type: "FIXED_AMOUNT",
						value
					}),
					className: `px-1 text-[9px] uppercase tracking-widest transition ${!isPct ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`,
					title: "Fixed USD amount",
					children: "$"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled,
					"aria-pressed": isPct,
					onClick: () => onChange({
						type: "PERCENTAGE",
						value
					}),
					className: `px-1 text-[9px] uppercase tracking-widest transition ${isPct ? "bg-primary/20 text-primary" : "text-muted-foreground hover:text-foreground"}`,
					title: "Percent of equity",
					children: "%"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-0.5 flex items-baseline gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: inputId,
				type: "number",
				inputMode: "decimal",
				min: 0,
				step: isPct ? .5 : 1,
				value: Number.isFinite(value) ? value : "",
				disabled,
				onChange: (e) => {
					const v = Number(e.target.value);
					onChange({
						type,
						value: Number.isFinite(v) ? v : 0
					});
				},
				"aria-label": isPct ? "Percent of equity" : "Fixed amount in USD",
				className: "num h-6 w-full min-w-0 rounded bg-transparent px-1 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[10px] text-muted-foreground",
				children: isPct ? "% eq" : "USD"
			})]
		})]
	});
}
function LeverageEditor({ signalId, initialValue, override, onChange, disabled }) {
	const value = override ?? initialValue;
	const inputId = `lev-${signalId}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border bg-background/30 px-2 py-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: inputId,
			className: "block text-[9px] uppercase tracking-widest text-muted-foreground",
			children: "Leverage"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-0.5 flex items-baseline gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: inputId,
				type: "number",
				inputMode: "numeric",
				min: 1,
				max: 125,
				step: 1,
				value: Number.isFinite(value) ? value : "",
				disabled,
				onChange: (e) => {
					const v = Number(e.target.value);
					onChange(Number.isFinite(v) && v > 0 ? v : 1);
				},
				"aria-label": "Leverage multiplier",
				className: "num h-6 w-full min-w-0 rounded bg-transparent px-1 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[10px] text-muted-foreground",
				children: "x"
			})]
		})]
	});
}
function Kv({ label, value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border bg-background/30 px-2 py-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[9px] uppercase tracking-widest text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `num text-xs font-semibold ${tone === "bull" ? "text-bull" : tone === "bear" ? "text-bear" : "text-foreground"}`,
			children: value
		})]
	});
}
function ConnectionPill({ connection }) {
	const state = connection?.state ?? "idle";
	const attempt = connection?.attempt ?? 0;
	let icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
		className: "h-3 w-3 animate-spin",
		"aria-hidden": true
	});
	let label = "Idle";
	let cls = "border-border/60 text-muted-foreground bg-muted/30";
	if (state === "open") {
		icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wifi, {
			className: "h-3 w-3",
			"aria-hidden": true
		});
		label = "Connected";
		cls = "border-bull/40 text-bull bg-bull/10";
	} else if (state === "connecting") {
		icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
			className: "h-3 w-3 animate-spin",
			"aria-hidden": true
		});
		label = "Connecting…";
		cls = "border-warning/40 text-warning bg-warning/10";
	} else if (state === "reconnecting") {
		icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
			className: "h-3 w-3 animate-spin",
			"aria-hidden": true
		});
		label = attempt > 0 ? `Reconnecting · #${attempt}` : "Reconnecting…";
		cls = "border-warning/40 text-warning bg-warning/10";
	} else if (state === "closed") {
		icon = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
			className: "h-3 w-3",
			"aria-hidden": true
		});
		label = "Disconnected";
		cls = "border-bear/40 text-bear bg-bear/10";
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		role: "status",
		"aria-live": "polite",
		title: `Backend WebSocket · ${label}`,
		className: `inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] uppercase tracking-widest ${cls}`,
		children: [icon, label]
	});
}
var ENDPOINTS = ["https://api.india.delta.exchange/v2/tickers", "https://api.delta.exchange/v2/tickers"];
async function fetchAllTickers() {
	for (const url of ENDPOINTS) try {
		const r = await fetch(url, { cache: "no-store" });
		if (!r.ok) continue;
		const j = await r.json();
		const list = Array.isArray(j?.result) ? j.result : [];
		if (!list.length) continue;
		const rows = [];
		for (const row of list) {
			const symbol = row?.symbol;
			if (!symbol) continue;
			const contract_type = row.contract_type || "";
			if (contract_type && !contract_type.includes("perpetual")) continue;
			if (!/USDT?$/.test(symbol)) continue;
			const price = Number(row.mark_price ?? row.close ?? row.spot_price ?? row.last_price);
			if (!Number.isFinite(price) || price <= 0) continue;
			const open = Number(row.open ?? row.open_price ?? price);
			const change24h = row.change_24h != null ? Number(row.change_24h) : open ? (price - open) / open * 100 : void 0;
			const volume24h = Number(row.volume ?? 0) || void 0;
			const turnover = Number(row.turnover_usd ?? row.turnover ?? 0) || void 0;
			rows.push({
				symbol,
				price,
				change24h,
				volume24h,
				turnover,
				contract_type
			});
		}
		rows.sort((a, b) => {
			const ta = a.turnover ?? 0;
			const tb = b.turnover ?? 0;
			if (tb !== ta) return tb - ta;
			return Math.abs(b.change24h ?? 0) - Math.abs(a.change24h ?? 0);
		});
		return rows;
	} catch {}
	return [];
}
function useTrendingTickers(pollMs = 15e3) {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		async function pull() {
			try {
				const r = await fetchAllTickers();
				if (cancelled) return;
				if (r.length === 0) setError("No tickers available");
				else {
					setRows(r);
					setError(null);
				}
			} catch (e) {
				if (!cancelled) setError(e instanceof Error ? e.message : "Failed to load");
			} finally {
				if (!cancelled) setLoading(false);
			}
		}
		pull();
		const iv = window.setInterval(pull, pollMs);
		return () => {
			cancelled = true;
			window.clearInterval(iv);
		};
	}, [pollMs]);
	return {
		rows,
		loading,
		error
	};
}
function sma(values, period) {
	const out = [];
	let sum = 0;
	for (let i = 0; i < values.length; i++) {
		sum += values[i];
		if (i >= period) sum -= values[i - period];
		out.push(i >= period - 1 ? sum / period : NaN);
	}
	return out;
}
function ema(values, period) {
	const out = [];
	const k = 2 / (period + 1);
	let prev = NaN;
	for (let i = 0; i < values.length; i++) {
		const v = values[i];
		if (i < period - 1) {
			out.push(NaN);
			continue;
		}
		if (i === period - 1) {
			let s = 0;
			for (let j = 0; j < period; j++) s += values[j];
			prev = s / period;
			out.push(prev);
			continue;
		}
		prev = v * k + prev * (1 - k);
		out.push(prev);
	}
	return out;
}
function rsi(values, period = 14) {
	const out = new Array(values.length).fill(NaN);
	let gain = 0, loss = 0;
	for (let i = 1; i <= period && i < values.length; i++) {
		const d = values[i] - values[i - 1];
		if (d >= 0) gain += d;
		else loss -= d;
	}
	gain /= period;
	loss /= period;
	out[period] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
	for (let i = period + 1; i < values.length; i++) {
		const d = values[i] - values[i - 1];
		const g = d > 0 ? d : 0;
		const l = d < 0 ? -d : 0;
		gain = (gain * (period - 1) + g) / period;
		loss = (loss * (period - 1) + l) / period;
		out[i] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
	}
	return out;
}
function macd(values, fast = 12, slow = 26, signal = 9) {
	const emaFast = ema(values, fast);
	const emaSlow = ema(values, slow);
	const line = values.map((_, i) => emaFast[i] - emaSlow[i]);
	const sig = ema(line.map((v) => Number.isFinite(v) ? v : 0), signal);
	return {
		line,
		signal: sig,
		hist: line.map((v, i) => v - sig[i])
	};
}
function atr(candles, period = 14) {
	const trs = [];
	for (let i = 0; i < candles.length; i++) {
		if (i === 0) {
			trs.push(candles[i].high - candles[i].low);
			continue;
		}
		const prev = candles[i - 1].close;
		trs.push(Math.max(candles[i].high - candles[i].low, Math.abs(candles[i].high - prev), Math.abs(candles[i].low - prev)));
	}
	const out = new Array(candles.length).fill(NaN);
	let sum = 0;
	for (let i = 0; i < period && i < trs.length; i++) sum += trs[i];
	out[period - 1] = sum / period;
	for (let i = period; i < trs.length; i++) out[i] = (out[i - 1] * (period - 1) + trs[i]) / period;
	return out;
}
function bollinger(values, period = 20, mult = 2) {
	const mid = sma(values, period);
	const upper = [], lower = [];
	for (let i = 0; i < values.length; i++) {
		if (i < period - 1) {
			upper.push(NaN);
			lower.push(NaN);
			continue;
		}
		let s = 0;
		for (let j = i - period + 1; j <= i; j++) s += (values[j] - mid[i]) ** 2;
		const sd = Math.sqrt(s / period);
		upper.push(mid[i] + mult * sd);
		lower.push(mid[i] - mult * sd);
	}
	return {
		mid,
		upper,
		lower
	};
}
var UNIVERSE = [
	"BTCUSD",
	"ETHUSD",
	"SOLUSD",
	"XRPUSD",
	"DOGEUSD",
	"BNBUSD",
	"AVAXUSD",
	"LINKUSD"
];
var TIMEFRAMES = [{
	tf: "15m",
	deltaRes: "15m",
	bucketSec: 900
}, {
	tf: "1h",
	deltaRes: "1h",
	bucketSec: 3600
}];
var BASES = ["https://api.india.delta.exchange", "https://api.delta.exchange"];
var POLL_MS = 2e4;
async function fetchCandles(symbol, resolution, bucketSec) {
	const end = Math.floor(Date.now() / 1e3);
	const start = end - bucketSec * 300;
	const qs = `resolution=${resolution}&symbol=${encodeURIComponent(symbol)}&start=${start}&end=${end}`;
	for (const base of BASES) try {
		const r = await fetch(`${base}/v2/history/candles?${qs}`, { cache: "no-store" });
		if (!r.ok) continue;
		const j = await r.json();
		const rows = Array.isArray(j?.result) ? j.result : [];
		if (!rows.length) continue;
		return rows.map((x) => ({
			time: Number(x.time),
			open: Number(x.open),
			high: Number(x.high),
			low: Number(x.low),
			close: Number(x.close),
			volume: Number(x.volume) || 0
		})).filter((b) => Number.isFinite(b.close)).sort((a, b) => a.time - b.time);
	} catch {}
	return [];
}
function evaluate(candles, tf) {
	if (candles.length < 60) return [];
	const closes = candles.map((c) => c.close);
	const last = closes.length - 1;
	const price = closes[last];
	const rsiArr = rsi(closes, 14);
	const emaFast = ema(closes, 20);
	const emaSlow = ema(closes, 50);
	const m = macd(closes, 12, 26, 9);
	const bb = bollinger(closes, 20, 2);
	const r = rsiArr[last];
	const ef = emaFast[last], es = emaSlow[last];
	const efP = emaFast[last - 1], esP = emaSlow[last - 1];
	const mh = m.hist[last], mhP = m.hist[last - 1];
	const bbU = bb.upper[last], bbL = bb.lower[last];
	const enabled = getEnabledMap();
	const isOn = (k) => enabled[k] !== false;
	const setups = [];
	if (isOn("ema_cross") && Number.isFinite(ef) && Number.isFinite(es) && Number.isFinite(efP) && Number.isFinite(esP)) {
		if (efP <= esP && ef > es) setups.push({
			algo: "ema_cross",
			algo_name: "EMA Cross",
			side: "LONG",
			confidence: .62,
			reasons: ["EMA20 crossed above EMA50"],
			ind: { ema: `EMA20>${ef.toFixed(2)} > EMA50 ${es.toFixed(2)}` }
		});
		else if (efP >= esP && ef < es) setups.push({
			algo: "ema_cross",
			algo_name: "EMA Cross",
			side: "SHORT",
			confidence: .62,
			reasons: ["EMA20 crossed below EMA50"],
			ind: { ema: `EMA20 ${ef.toFixed(2)} < EMA50 ${es.toFixed(2)}` }
		});
	}
	if (isOn("rsi_reversal") && Number.isFinite(r)) {
		if (r < 30) setups.push({
			algo: "rsi_reversal",
			algo_name: "RSI Reversal",
			side: "LONG",
			confidence: .58 + (30 - r) / 100,
			reasons: [`RSI oversold at ${r.toFixed(1)}`],
			ind: { rsi: r }
		});
		else if (r > 70) setups.push({
			algo: "rsi_reversal",
			algo_name: "RSI Reversal",
			side: "SHORT",
			confidence: .58 + (r - 70) / 100,
			reasons: [`RSI overbought at ${r.toFixed(1)}`],
			ind: { rsi: r }
		});
	}
	if (isOn("macd_momentum") && Number.isFinite(mh) && Number.isFinite(mhP)) {
		if (mhP <= 0 && mh > 0) setups.push({
			algo: "macd_momentum",
			algo_name: "MACD Momentum",
			side: "LONG",
			confidence: .6,
			reasons: ["MACD histogram flipped positive"],
			ind: { macd: "bull cross" }
		});
		else if (mhP >= 0 && mh < 0) setups.push({
			algo: "macd_momentum",
			algo_name: "MACD Momentum",
			side: "SHORT",
			confidence: .6,
			reasons: ["MACD histogram flipped negative"],
			ind: { macd: "bear cross" }
		});
	}
	if (isOn("bb_reversion") && Number.isFinite(bbU) && Number.isFinite(bbL)) {
		if (price <= bbL) setups.push({
			algo: "bb_reversion",
			algo_name: "BB Reversion",
			side: "LONG",
			confidence: .57,
			reasons: ["Price tagged lower Bollinger band"],
			ind: {}
		});
		else if (price >= bbU) setups.push({
			algo: "bb_reversion",
			algo_name: "BB Reversion",
			side: "SHORT",
			confidence: .57,
			reasons: ["Price tagged upper Bollinger band"],
			ind: {}
		});
	}
	if (isOn("confluence")) {
		const bull = (ef > es ? 1 : 0) + (r < 45 ? 1 : 0) + (mh > 0 ? 1 : 0);
		const bear = (ef < es ? 1 : 0) + (r > 55 ? 1 : 0) + (mh < 0 ? 1 : 0);
		if (bull >= 2) setups.push({
			algo: "confluence",
			algo_name: "Confluence",
			side: "LONG",
			confidence: .6 + bull * .06,
			reasons: ["Trend + momentum + RSI aligned bullish"],
			ind: {
				rsi: r,
				macd: mh > 0 ? "bull" : "neutral",
				ema: ef > es ? "up" : "flat"
			}
		});
		if (bear >= 2) setups.push({
			algo: "confluence",
			algo_name: "Confluence",
			side: "SHORT",
			confidence: .6 + bear * .06,
			reasons: ["Trend + momentum + RSI aligned bearish"],
			ind: {
				rsi: r,
				macd: mh < 0 ? "bear" : "neutral",
				ema: ef < es ? "down" : "flat"
			}
		});
	}
	const snap = {
		rsi: Number.isFinite(r) ? r : NaN,
		ema_fast_gt_slow: Number.isFinite(ef) && Number.isFinite(es) ? ef > es ? 1 : 0 : NaN,
		macd_hist: Number.isFinite(mh) ? mh : NaN,
		price_vs_bb_upper: Number.isFinite(bbU) ? price >= bbU ? 1 : 0 : NaN,
		price_vs_bb_lower: Number.isFinite(bbL) ? price <= bbL ? 1 : 0 : NaN
	};
	for (const c of getCustomAlgos()) {
		if (!isOn(c.key)) continue;
		if (c.timeframe !== "any" && c.timeframe !== tf) continue;
		const hit = evaluateCustom(c, snap);
		if (hit) setups.push({
			algo: c.key,
			algo_name: c.label,
			side: hit.side,
			confidence: hit.confidence,
			reasons: hit.reasons.length ? hit.reasons : [c.description ?? "Custom rule matched"],
			ind: {
				rsi: snap.rsi,
				macd: snap.macd_hist > 0 ? "bull" : "bear",
				ema: snap.ema_fast_gt_slow ? "up" : "down"
			}
		});
	}
	return setups;
}
function toSignal(symbol, tf, setup, candles) {
	const price = candles[candles.length - 1].close;
	const a = atr(candles, 14);
	const atrVal = Number.isFinite(a[a.length - 1]) ? a[a.length - 1] : price * .01;
	const dir = setup.side === "LONG" ? 1 : -1;
	const sl = price - dir * atrVal * 1.5;
	const tp = price + dir * atrVal * 2.5;
	const now = /* @__PURE__ */ new Date();
	return {
		_id: `local-${symbol}-${tf}-${setup.algo}-${setup.side}-${Math.floor(now.getTime() / 6e4)}`,
		coin_symbol: symbol,
		position_side: setup.side,
		entry_price: Number(price.toFixed(price < 1 ? 5 : 2)),
		stop_loss: Number(sl.toFixed(price < 1 ? 5 : 2)),
		take_profit: Number(tp.toFixed(price < 1 ? 5 : 2)),
		order_sizing_type: "PERCENTAGE",
		order_size_value: 2,
		leverage: 5,
		confidence: Math.min(.95, Math.max(.4, setup.confidence)),
		rationale: setup.reasons.join(" · "),
		indicators: setup.ind,
		created_at: now.toISOString(),
		expires_at: new Date(now.getTime() + 240 * 6e4).toISOString(),
		algo: setup.algo,
		algo_name: setup.algo_name,
		timeframe: tf
	};
}
/**
* Returns pending signals generated in-browser from live Delta candles.
* `enabled` should typically be `backendSignals.length === 0` so we only kick
* in when the Node engine isn't feeding data.
*/
function useClientSignals(enabled) {
	const [signals, setSignals] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!enabled) {
			setSignals([]);
			return;
		}
		let alive = true;
		let scanId = 0;
		async function scan() {
			const myScan = ++scanId;
			setLoading(true);
			const map = /* @__PURE__ */ new Map();
			const allowed = getAllowedCoins();
			const universe = allowed.length ? Array.from(/* @__PURE__ */ new Set([...UNIVERSE.filter((s) => allowed.includes(s)), ...allowed])) : [...UNIVERSE];
			for (const symbol of universe) {
				if (!alive || myScan !== scanId) return;
				for (const { tf, deltaRes, bucketSec } of TIMEFRAMES) {
					const candles = await fetchCandles(symbol, deltaRes, bucketSec);
					if (!candles.length) continue;
					for (const setup of evaluate(candles, tf)) {
						if (setup.confidence < .55) continue;
						const sig = toSignal(symbol, tf, setup, candles);
						const k = `${sig.coin_symbol}|${sig.position_side}|${sig.algo}|${sig.timeframe}`;
						const prev = map.get(k);
						if (!prev || (sig.confidence ?? 0) > (prev.confidence ?? 0)) map.set(k, sig);
					}
				}
				if (alive && myScan === scanId) {
					const merged = Array.from(map.values()).sort((a, b) => (b.confidence ?? 0) - (a.confidence ?? 0));
					setSignals(merged);
				}
			}
			if (alive && myScan === scanId) setLoading(false);
		}
		scan();
		const t = setInterval(scan, POLL_MS);
		return () => {
			alive = false;
			clearInterval(t);
		};
	}, [enabled]);
	return (0, import_react.useMemo)(() => ({
		signals,
		loading
	}), [signals, loading]);
}
function trendOf(change24h) {
	if (change24h == null) return "SIDEWAYS";
	if (change24h > .4) return "BULLISH";
	if (change24h < -.4) return "BEARISH";
	return "SIDEWAYS";
}
function TrendPill({ trend }) {
	const cfg = {
		BULLISH: {
			icon: TrendingUp,
			cls: "bg-bull-soft text-bull"
		},
		BEARISH: {
			icon: TrendingDown,
			cls: "bg-bear-soft text-bear"
		},
		SIDEWAYS: {
			icon: Minus,
			cls: "bg-muted text-muted-foreground"
		}
	}[trend];
	const Icon = cfg.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${cfg.cls}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3 w-3" }),
			" ",
			trend
		]
	});
}
var CoinCard = (0, import_react.memo)(function CoinCard({ symbol, t, isFavorite, onToggleFavorite, onTrade }) {
	const trend = trendOf(t?.change24h);
	const price = t?.price;
	const glow = trend === "BULLISH" ? "hover:card-glow-bull" : trend === "BEARISH" ? "hover:card-glow-bear" : "hover:card-glow-primary";
	const changeLabel = t?.change24h != null ? `${t.change24h > 0 ? "+" : ""}${t.change24h.toFixed(2)}%` : "—";
	const priceLabel = price != null ? fmtNum(price, price < 1 ? 4 : 2) : "no data";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		role: "group",
		"aria-label": `${symbol} · ${trend.toLowerCase()} · price ${priceLabel} · 24 hour change ${changeLabel}`,
		className: `glass group relative flex min-h-[11rem] flex-col overflow-hidden p-4 outline-none transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 focus-within:ring-2 focus-within:ring-primary/60 ${glow}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onToggleFavorite,
				"aria-pressed": isFavorite,
				"aria-label": isFavorite ? `Unpin ${symbol}` : `Pin ${symbol}`,
				className: `absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-md transition ${isFavorite ? "text-warning" : "text-muted-foreground hover:text-warning"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `h-4 w-4 ${isFavorite ? "fill-current" : ""}` })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2 pr-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate font-display text-sm font-bold tracking-wide",
								children: symbol
							}), t?.stale && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-sm border border-warning/40 bg-warning/10 px-1 py-px text-[9px] font-bold uppercase tracking-wider text-warning",
								title: "No ticks received in the last 10 seconds",
								children: "stale"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `num mt-1 text-2xl font-bold ${t?.flash === "up" ? "flash-up" : t?.flash === "down" ? "flash-down" : ""} ${t?.stale ? "opacity-50" : ""}`,
							title: t?.bid != null && t?.ask != null ? `Mid of best bid ${fmtNum(t.bid, t.bid < 1 ? 4 : 2)} / ask ${fmtNum(t.ask, t.ask < 1 ? 4 : 2)}` : t?.source === "mark" ? "Delta mark price" : "Last trade price",
							children: price != null ? fmtNum(price, price < 1 ? 4 : 2) : "—"
						}),
						t?.bid != null && t?.ask != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 flex items-center gap-2 text-[10px] text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "num",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-bull",
											children: "B"
										}),
										" ",
										fmtNum(t.bid, t.bid < 1 ? 4 : 2)
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "num",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-bear",
											children: "A"
										}),
										" ",
										fmtNum(t.ask, t.ask < 1 ? 4 : 2)
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `num ${(t.spread_bps ?? 0) > 20 ? "text-warning" : "text-muted-foreground"}`,
									title: "Bid/ask spread in basis points",
									children: ["Δ ", fmtSpreadBps(t.spread_bps)]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendPill, { trend })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-3 gap-2 text-[11px]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicroStat, {
						label: "24h",
						value: changeLabel,
						tone: (t?.change24h ?? 0) >= 0 ? "bull" : "bear"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicroStat, {
						label: "Vol",
						value: t?.volume24h ? fmtCompact(t.volume24h) : "—",
						tone: "neutral"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-md border border-border/60 bg-secondary/20 px-2 py-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[9px] uppercase tracking-wider text-muted-foreground",
							children: "Tick"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-0.5 text-[11px] font-semibold",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TickLatency, { lastUpdate: t?.lastUpdate })
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-auto pt-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					onClick: onTrade,
					"aria-label": `Take a trade on ${symbol}`,
					className: "w-full gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLine, { className: "h-3.5 w-3.5" }), "Take Trade"]
				})
			})
		]
	});
});
function Dashboard() {
	const navigate = useNavigate();
	const { favorites, coinCount, toggleFavorite } = useTrendMatrixPrefs();
	const { rows: trending, loading: trendingLoading, error: trendingError } = useTrendingTickers();
	const watchlist = (0, import_react.useMemo)(() => {
		const favSet = new Set(favorites);
		const trendingSymbols = trending.map((r) => r.symbol);
		const availableFavs = favorites.filter((s) => trendingSymbols.includes(s) || s.length > 0);
		const nonFav = trendingSymbols.filter((s) => !favSet.has(s));
		const take = Math.max(0, coinCount - availableFavs.length);
		return [...availableFavs, ...nonFav.slice(0, take)];
	}, [
		favorites,
		trending,
		coinCount
	]);
	const seed = (0, import_react.useMemo)(() => {
		const m = {};
		for (const r of trending) m[r.symbol] = {
			symbol: r.symbol,
			price: r.price,
			change24h: r.change24h,
			volume24h: r.volume24h,
			lastUpdate: Date.now()
		};
		return m;
	}, [trending]);
	const { positions, setPositions, signals, setSignals, account, connection: backendConn } = useBackendStream();
	const subscribeSymbols = (0, import_react.useMemo)(() => {
		const set = new Set(watchlist);
		for (const p of positions) if (p?.coin_symbol) set.add(p.coin_symbol);
		return Array.from(set);
	}, [watchlist, positions]);
	const { tickers: liveTickers, connection: deltaConn } = useDeltaTickers(subscribeSymbols);
	useAlertsEngine(liveTickers);
	const tickers = (0, import_react.useMemo)(() => {
		const merged = { ...seed };
		for (const s of subscribeSymbols) if (liveTickers[s]) merged[s] = liveTickers[s];
		return merged;
	}, [
		seed,
		liveTickers,
		subscribeSymbols
	]);
	useConnectionToasts("Delta feed", deltaConn);
	useConnectionToasts("Backend", backendConn);
	const livePositions = (0, import_react.useMemo)(() => {
		return positions.map((p) => {
			const anyP = p;
			const t = tickers[p.coin_symbol];
			const px = t ? [
				t.price,
				t.mark_price,
				t.last_price
			].find((v) => Number.isFinite(v)) : void 0;
			if (!Number.isFinite(px)) return p;
			const dir = p.position_side === "LONG" ? 1 : -1;
			const entry = Number(p.entry_price) || 0;
			const leverage = Number(p.leverage) || 1;
			const size = Number(p.size ?? anyP.order_size_value ?? anyP.filled_size ?? 0) || 0;
			const pnl_pct = entry ? (px - entry) / entry * 100 * dir * leverage : 0;
			const pnl = pnl_pct / 100 * size;
			const opened_at = p.opened_at ?? anyP.timestamp ?? p.opened_at;
			return {
				...p,
				opened_at,
				current_price: px,
				pnl,
				pnl_pct
			};
		});
	}, [positions, tickers]);
	const livePnl = livePositions.reduce((s, t) => s + (Number.isFinite(t.pnl) ? t.pnl : 0), 0);
	const dayPnl = (0, import_react.useMemo)(() => {
		const startOfDay = /* @__PURE__ */ new Date();
		startOfDay.setHours(0, 0, 0, 0);
		const cutoff = startOfDay.getTime();
		return livePositions.reduce((s, t) => {
			const opened = t.opened_at ? new Date(t.opened_at).getTime() : NaN;
			if (Number.isFinite(opened) && opened >= cutoff && Number.isFinite(t.pnl)) return s + t.pnl;
			return s;
		}, 0);
	}, [livePositions]);
	const [selected, setSelected] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [bulkBusy, setBulkBusy] = (0, import_react.useState)(false);
	const toggleSelected = (id) => {
		setSelected((prev) => {
			const next = new Set(prev);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
	};
	const [coinFilter, setCoinFilter] = (0, import_react.useState)("all");
	const [algoFilter, setAlgoFilter] = (0, import_react.useState)("all");
	const [sortBy, setSortBy] = (0, import_react.useState)("none");
	const coinOptions = (0, import_react.useMemo)(() => Array.from(new Set(livePositions.map((p) => p.coin_symbol).filter(Boolean))).sort(), [livePositions]);
	const algoOptions = (0, import_react.useMemo)(() => Array.from(new Set(livePositions.map((p) => (p.algo_name || p.algo || "").trim()).filter((s) => s.length > 0))).sort(), [livePositions]);
	const startOfDayMs = (0, import_react.useMemo)(() => {
		const d = /* @__PURE__ */ new Date();
		d.setHours(0, 0, 0, 0);
		return d.getTime();
	}, []);
	const dayPnlOf = (p) => {
		const opened = p.opened_at ? Date.parse(p.opened_at) : NaN;
		return Number.isFinite(opened) && opened >= startOfDayMs && Number.isFinite(p.pnl) ? p.pnl : 0;
	};
	const visiblePositions = (0, import_react.useMemo)(() => {
		let arr = livePositions;
		if (coinFilter !== "all") arr = arr.filter((p) => p.coin_symbol === coinFilter);
		if (algoFilter !== "all") arr = arr.filter((p) => (p.algo_name || p.algo || "").trim() === algoFilter);
		if (sortBy !== "none") arr = [...arr].sort((a, b) => {
			if (sortBy === "pnl_desc" || sortBy === "pnl_asc") {
				const av = Number.isFinite(a.pnl) ? a.pnl : 0;
				const bv = Number.isFinite(b.pnl) ? b.pnl : 0;
				return sortBy === "pnl_desc" ? bv - av : av - bv;
			}
			const av = dayPnlOf(a);
			const bv = dayPnlOf(b);
			return sortBy === "day_desc" ? bv - av : av - bv;
		});
		return arr;
	}, [
		livePositions,
		coinFilter,
		algoFilter,
		sortBy,
		startOfDayMs
	]);
	const filtersActive = coinFilter !== "all" || algoFilter !== "all";
	const allIds = visiblePositions.map((p) => p._id);
	const everyId = livePositions.map((p) => p._id);
	const allSelected = allIds.length > 0 && allIds.every((id) => selected.has(id));
	const someSelected = allIds.some((id) => selected.has(id));
	const toggleSelectAll = () => {
		setSelected((prev) => {
			if (allSelected) {
				const next = new Set(prev);
				allIds.forEach((id) => next.delete(id));
				return next;
			}
			const next = new Set(prev);
			allIds.forEach((id) => next.add(id));
			return next;
		});
	};
	async function closeMany(ids) {
		if (!ids.length) return;
		setBulkBusy(true);
		const results = await Promise.allSettled(ids.map((id) => backendApi.closePosition(id)));
		const ok = results.filter((r) => r.status === "fulfilled").length;
		const fail = results.length - ok;
		setPositions((prev) => prev.filter((x) => {
			const idx = ids.indexOf(x._id);
			if (idx === -1) return true;
			return results[idx]?.status !== "fulfilled";
		}));
		setSelected((prev) => {
			const next = new Set(prev);
			ids.forEach((id) => next.delete(id));
			return next;
		});
		setBulkBusy(false);
		if (ok) toast.success(`Closed ${ok} position${ok === 1 ? "" : "s"}`);
		if (fail) toast.error(`${fail} close request${fail === 1 ? "" : "s"} failed`);
	}
	async function closeTrade(t) {
		try {
			await backendApi.closePosition(t._id);
			setPositions((prev) => prev.filter((x) => x._id !== t._id));
			toast.success(`Close submitted · ${t.coin_symbol}`, { description: `Market close at ${fmtNum(t.current_price)}` });
		} catch (e) {
			toast.error("Close failed", { description: String(e instanceof Error ? e.message : e) });
		}
	}
	function handleTakeTrade(symbol) {
		openChartForSymbol(symbol);
		navigate({ to: "/chart" });
		toast.info(`Opening chart · ${symbol}`, { description: "Configure size, SL/TP, then place the trade." });
	}
	function handleToggleFav(symbol) {
		const wasFav = favorites.includes(symbol);
		toggleFavorite(symbol);
		toast.success(wasFav ? `${symbol} unpinned` : `${symbol} pinned to top`);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionPill$1, {
						label: "Delta feed",
						state: deltaConn.state,
						attempt: deltaConn.attempt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedHealth, {
						tickers: liveTickers,
						connectionState: deltaConn.state
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConnectionPill$1, {
						label: "Backend",
						state: backendConn.state,
						attempt: backendConn.attempt
					}),
					account?.connected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
						variant: "outline",
						className: "border-primary/40 text-primary",
						children: ["Account · ", account.email ?? account.account_id]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendingSignalsSection, {
				backendSignals: signals,
				connection: backendConn,
				activeCount: livePositions.length,
				openPositions: livePositions,
				onResolved: (id) => setSignals((prev) => prev.filter((s) => s._id !== id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: Layers,
						label: "Open Positions",
						value: String(livePositions.length),
						tone: "neutral"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: DollarSign,
						label: "Unrealized PnL",
						value: fmtUsd(livePnl),
						tone: livePnl >= 0 ? "bull" : "bear"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: Activity,
						label: "Coins Streaming",
						value: String(watchlist.length),
						tone: "neutral"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						icon: Wallet,
						label: "Account Equity",
						value: account?.balance != null ? fmtUsd(account.balance) : "—",
						tone: "neutral"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "trend-matrix-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
					title: "Multi-Coin Trend Matrix",
					subtitle: trendingLoading ? "Fetching trending Delta perpetuals…" : trendingError ? `Delta REST unavailable · ${trendingError}` : `Top ${watchlist.length} by 24h turnover${favorites.length ? ` · ${favorites.length} pinned` : ""}`,
					titleId: "trend-matrix-title"
				}), watchlist.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "glass p-8 text-center text-sm text-muted-foreground",
					children: trendingLoading ? "Loading trending coins…" : "No trending coins available right now."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "list",
					"aria-label": `${watchlist.length} coins streaming`,
					className: "grid auto-rows-fr grid-cols-[repeat(auto-fill,minmax(min(100%,15rem),1fr))] gap-3",
					children: watchlist.map((symbol) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "listitem",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoinCard, {
							symbol,
							t: tickers[symbol],
							isFavorite: favorites.includes(symbol),
							onToggleFavorite: () => handleToggleFav(symbol),
							onTrade: () => handleTakeTrade(symbol)
						})
					}, symbol))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex flex-wrap items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-lg font-bold tracking-tight",
									children: "Active Trades"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded-full border border-border bg-secondary/40 px-2 py-0.5 text-[11px] font-semibold tabular-nums",
									children: [livePositions.length, " open"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums ${livePnl >= 0 ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-rose-500/40 bg-rose-500/10 text-rose-300"}`,
									title: "Unrealized PnL across all open positions",
									children: [
										"Current PnL ",
										livePnl >= 0 ? "+" : "",
										fmtNum(livePnl)
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `rounded-full border px-2 py-0.5 text-[11px] font-semibold tabular-nums ${dayPnl >= 0 ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-rose-500/40 bg-rose-500/10 text-rose-300"}`,
									title: "Unrealized PnL for positions opened today",
									children: [
										"Day PnL ",
										dayPnl >= 0 ? "+" : "",
										fmtNum(dayPnl)
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: ["Synced from Delta · order lifecycle live", someSelected && ` · ${allIds.filter((id) => selected.has(id)).length} selected`]
						})]
					}), livePositions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmCloseButton, {
								label: `Close selected${someSelected ? ` (${allIds.filter((id) => selected.has(id)).length})` : ""}`,
								disabled: !someSelected || bulkBusy,
								variant: "outline",
								title: "Close all selected",
								description: "This will submit market-close orders for every selected position. Continue?",
								onConfirm: () => closeMany(allIds.filter((id) => selected.has(id)))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmCloseButton, {
								label: `Close filtered (${visiblePositions.length})`,
								disabled: bulkBusy || visiblePositions.length === 0 || !filtersActive,
								variant: "outline",
								title: "Close filtered positions",
								description: "This will submit market-close orders for every position matching the current filters. Continue?",
								onConfirm: () => closeMany(allIds)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanicCloseButton, {
								count: livePositions.length,
								disabled: bulkBusy || livePositions.length === 0,
								onConfirm: () => closeMany(everyId)
							})
						]
					})]
				}),
				livePositions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex flex-wrap items-center gap-2 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "uppercase tracking-widest text-muted-foreground",
								children: "Coin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: coinFilter,
								onChange: (e) => setCoinFilter(e.target.value),
								className: "min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1 text-xs",
								"aria-label": "Filter by coin",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "all",
									children: [
										"All (",
										coinOptions.length,
										")"
									]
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
								children: "Strategy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: algoFilter,
								onChange: (e) => setAlgoFilter(e.target.value),
								className: "min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1 text-xs",
								"aria-label": "Filter by strategy",
								disabled: algoOptions.length === 0,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: algoOptions.length === 0 ? "No strategy tags" : `All (${algoOptions.length})`
								}), algoOptions.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: a,
									children: a
								}, a))]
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
								className: "min-h-8 rounded-md border border-border bg-secondary/40 px-2 py-1 text-xs",
								"aria-label": "Sort positions",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "none",
										children: "Default"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "pnl_desc",
										children: "Current PnL · high → low"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "pnl_asc",
										children: "Current PnL · low → high"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "day_desc",
										children: "Day PnL · high → low"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "day_asc",
										children: "Day PnL · low → high"
									})
								]
							})]
						}),
						(filtersActive || sortBy !== "none") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							variant: "ghost",
							className: "h-8 px-2 text-xs",
							onClick: () => {
								setCoinFilter("all");
								setAlgoFilter("all");
								setSortBy("none");
							},
							children: "Reset"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-auto text-muted-foreground",
							children: [
								"Showing ",
								visiblePositions.length,
								" of ",
								livePositions.length
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					className: "glass overflow-hidden p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full min-w-[1050px] text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-secondary/30 text-left text-[11px] uppercase tracking-wider text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-3 py-3 w-8",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
											checked: allSelected ? true : someSelected ? "indeterminate" : false,
											onCheckedChange: toggleSelectAll,
											"aria-label": "Select all open positions"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Symbol"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Type"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Side"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Size · Lev"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Entry / Fill"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Mark"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "SL / TP"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "PnL"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3",
										children: "Wait"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "px-4 py-3 text-right",
										children: "Action"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [visiblePositions.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TradeRow, {
								t,
								selected: selected.has(t._id),
								onToggle: () => toggleSelected(t._id),
								onClose: () => closeTrade(t)
							}, t._id)), visiblePositions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 12,
								className: "px-4 py-12 text-center text-muted-foreground",
								children: livePositions.length === 0 ? "No open positions — approve a signal above or wait for the engine." : "No positions match the current filters."
							}) })] })]
						})
					})
				})
			] })
		]
	});
}
function OrderStatusBadge({ status }) {
	const map = {
		PENDING_APPROVAL: {
			label: "Pending",
			cls: "border-warning/40 text-warning"
		},
		SUBMITTED: {
			label: "Submitted",
			cls: "border-primary/40 text-primary"
		},
		PARTIALLY_FILLED: {
			label: "Partial",
			cls: "border-warning/40 text-warning"
		},
		FILLED: {
			label: "Filled",
			cls: "border-bull/40 text-bull"
		},
		CANCELED: {
			label: "Canceled",
			cls: "border-border text-muted-foreground"
		},
		REJECTED: {
			label: "Rejected",
			cls: "border-bear/40 text-bear"
		}
	};
	const cfg = map[status] ?? map.SUBMITTED;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: cfg.cls,
		children: cfg.label
	});
}
function Stat({ label, value, tone, icon: Icon }) {
	const c = tone === "bull" ? "text-bull" : tone === "bear" ? "text-bear" : "text-foreground";
	const ring = tone === "bull" ? "border-bull/30" : tone === "bear" ? "border-bear/30" : "border-border";
	const accent = tone === "bull" ? "from-bull/60 via-bull/20 to-transparent" : tone === "bear" ? "from-bear/60 via-bear/20 to-transparent" : "from-primary/50 via-primary/10 to-transparent";
	const iconBg = tone === "bull" ? "bg-bull/10 text-bull" : tone === "bear" ? "bg-bear/10 text-bear" : "bg-primary/10 text-primary";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: `glass group relative overflow-hidden p-4 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg ${ring}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				className: `pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] uppercase tracking-widest text-muted-foreground",
					children: label
				}), Icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `grid h-8 w-8 shrink-0 place-items-center rounded-lg ${iconBg} ring-1 ring-inset ring-white/5 transition group-hover:scale-105`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `num mt-2 text-2xl font-bold tracking-tight ${c}`,
				children: value
			})
		]
	});
}
function MicroStat({ label, value, tone }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-md border border-border bg-background/30 px-2 py-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-[9px] uppercase tracking-widest text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `num text-xs font-semibold ${tone === "bull" ? "text-bull" : tone === "bear" ? "text-bear" : "text-foreground"}`,
			children: value
		})]
	});
}
function SectionHeader({ title, subtitle, titleId }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-3 flex items-end justify-between",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			id: titleId,
			className: "font-display text-lg font-bold tracking-tight",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted-foreground",
			children: subtitle
		})] })
	});
}
function TradeRow({ t, selected, onToggle, onClose }) {
	const pnl = Number.isFinite(t.pnl) ? t.pnl : 0;
	const profit = pnl >= 0;
	const openedMs = t.opened_at ? Date.parse(t.opened_at) : NaN;
	const maxWaitMs = Number.isFinite(t.max_wait_time_minutes) && t.max_wait_time_minutes > 0 ? t.max_wait_time_minutes * 6e4 : 0;
	const remaining = Number.isFinite(openedMs) && maxWaitMs > 0 ? Math.max(0, maxWaitMs - (Date.now() - openedMs)) : NaN;
	const waitLabel = Number.isFinite(remaining) ? `${Math.floor(remaining / 6e4)}:${Math.floor(remaining % 6e4 / 1e3).toString().padStart(2, "0")}` : "—";
	const fillNote = t.filled_size != null && t.size ? ` · ${Math.round(t.filled_size / t.size * 100)}%` : "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
		className: `border-t border-border/60 transition hover:bg-secondary/20 ${selected ? "bg-primary/5" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "px-3 py-3 w-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
					checked: selected,
					onCheckedChange: onToggle,
					"aria-label": `Select ${t.coin_symbol} position`
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "px-4 py-3 font-display font-bold",
				children: t.coin_symbol
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "outline",
					className: t.execution_mode === "live" ? "border-bull/50 bg-bull/10 text-bull text-[10px] uppercase tracking-widest" : "border-primary/40 bg-primary/10 text-primary text-[10px] uppercase tracking-widest",
					title: t.execution_mode === "live" ? "Routed to Delta Exchange" : "Simulated (paper) trade",
					children: t.execution_mode === "live" ? "Live" : "Paper"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "outline",
					className: t.position_side === "LONG" ? "border-bull/40 text-bull" : "border-bear/40 text-bear",
					children: t.position_side
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: "px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderStatusBadge, { status: t.order_status }), fillNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-0.5 text-[10px] text-muted-foreground",
					children: ["Filled", fillNote]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: "px-4 py-3 num text-xs",
				children: [
					t.size ? fmtUsd(t.size) : "—",
					" · ",
					t.leverage ?? 1,
					"x"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: "px-4 py-3 num text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: fmtNum(t.entry_price, (t.entry_price ?? 0) < 1 ? 4 : 2) }), t.fill_price != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-[10px] text-muted-foreground",
					children: ["fill ", fmtNum(t.fill_price, t.fill_price < 1 ? 4 : 2)]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "px-4 py-3 num font-semibold",
				children: Number.isFinite(t.current_price) ? fmtNum(t.current_price, t.current_price < 1 ? 4 : 2) : "—"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: "px-4 py-3 num text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-bear",
					children: ["SL ", fmtNum(t.stop_loss, 2)]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-bull",
					children: ["TP ", fmtNum(t.take_profit, 2)]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
				className: `px-4 py-3 num font-bold ${profit ? "text-bull" : "text-bear"}`,
				children: [
					profit ? "+" : "",
					fmtUsd(pnl),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-[10px] font-normal opacity-70",
						children: Number.isFinite(t.pnl_pct) ? `${profit ? "+" : ""}${t.pnl_pct.toFixed(2)}%` : "—"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "px-4 py-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-1 rounded-md bg-warning/10 px-2 py-1 text-xs text-warning num",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-3 w-3" }),
						" ",
						waitLabel
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
				className: "px-4 py-3 text-right",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "destructive",
					size: "sm",
					onClick: onClose,
					"aria-label": `Manually close ${t.coin_symbol} position`,
					className: "min-h-9 gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
							className: "h-3.5 w-3.5",
							"aria-hidden": true
						}),
						" Close",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "h-3.5 w-3.5",
							"aria-hidden": true
						})
					]
				})
			})
		]
	});
}
/** Destructive confirmation dialog trigger used for bulk-close actions. */
function ConfirmCloseButton({ label, disabled, variant, title, description, onConfirm }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "sm",
			variant,
			disabled,
			className: "gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
				className: "h-3.5 w-3.5",
				"aria-hidden": true
			}), label]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
		onClick: onConfirm,
		className: "bg-bear text-primary-foreground hover:bg-bear/90",
		children: "Confirm close"
	})] })] })] });
}
function PendingSignalsSection({ backendSignals, connection, activeCount, openPositions, onResolved }) {
	const { signals: clientSignals } = useClientSignals(backendSignals.length === 0);
	const [dismissed, setDismissed] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const merged = (backendSignals.length > 0 ? backendSignals : clientSignals).filter((s) => !dismissed.has(s._id));
	const handleResolved = (id) => {
		if (id.startsWith("local-")) setDismissed((prev) => {
			const next = new Set(prev);
			next.add(id);
			return next;
		});
		else onResolved(id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendingApprovals, {
		signals: merged,
		onResolved: handleResolved,
		connection,
		activeCount,
		openPositions
	});
}
/** Big red emergency panic-close button with a confirmation dialog. */
function PanicCloseButton({ count, disabled, onConfirm }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialog, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			size: "sm",
			variant: "destructive",
			disabled,
			className: "gap-1 font-bold uppercase tracking-widest shadow-[0_0_0_1px_rgba(255,0,0,0.35)]",
			"aria-label": "Panic close all open positions",
			title: "Emergency market-close every open position",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OctagonAlert, {
				className: "h-4 w-4",
				"aria-hidden": true
			}), "Panic close all"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogTitle, {
		className: "flex items-center gap-2 text-bear",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OctagonAlert, {
			className: "h-5 w-5",
			"aria-hidden": true
		}), "PANIC CLOSE ALL"]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogDescription, { children: [
		"This will submit ",
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "market-close orders" }),
		" for every one of your",
		" ",
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: count }),
		" open position",
		count === 1 ? "" : "s",
		" — live and paper — immediately. This action can't be undone. Confirm only if you really want to flatten everything right now."
	] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
		onClick: onConfirm,
		className: "bg-bear text-primary-foreground hover:bg-bear/90",
		children: "Yes — close everything"
	})] })] })] });
}
//#endregion
export { Dashboard as component };
