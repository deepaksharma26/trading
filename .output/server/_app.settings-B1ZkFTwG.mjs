import { i as __toESM } from "./_runtime.mjs";
import { n as backendApi } from "./_ssr/backend-client-BPfsMkWj.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { $ as DollarSign, A as Plus, D as RotateCcw, H as KeyRound, K as Globe, L as ListOrdered, O as RefreshCw, R as Link2, _ as Star, gt as BellOff, ht as Bell, j as Percent, n as X, p as Trash2, q as Gauge, rt as CircleCheck, t as Zap, tt as Copy, u as TriangleAlert, ut as Check, y as ShieldCheck, z as LayoutGrid } from "./_libs/lucide-react.mjs";
import { r as fmtUsd } from "./_ssr/mock-data-BjF7e4fg.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { a as pushSupported, i as getPushPermission, n as ensurePushPermission, o as readPushEnabled, r as firePushNotification, s as useAlertRules, t as DEFAULT_THRESHOLDS, u as writePushEnabled } from "./_ssr/alert-rules-D1ADZ9mN.mjs";
import { n as useApprovalMode, r as useTradeThreshold } from "./_ssr/trade-approval-BlLe5SYA.mjs";
import { a as loadCreds, n as clearCreds, o as saveCreds, r as fetchDeltaAccount, s as useAutoExit, t as Separator } from "./_ssr/delta-account-VkuS7nC1.mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { t as Switch } from "./_ssr/switch-Cn1w-cIH.mjs";
import { c as useAllowedCoins, d as useTradeLimits, l as useRiskProfile, r as countTradesToday, t as SIGNALS_PAGE_SIZE_OPTIONS, u as useSignalsPageSize } from "./_ssr/user-prefs-ClCEiTot.mjs";
import { n as RISK_META, o as useAllowedRiskLevels, s as useTrendMatrixPrefs, t as COIN_RISK_LEVELS } from "./_ssr/trend-matrix-prefs-Cbv-U9lw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.settings-B1ZkFTwG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Shows the user's public IP so they can whitelist it in Delta. */
function IpBadge() {
	const [ip, setIp] = (0, import_react.useState)(null);
	const [err, setErr] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		(async () => {
			for (const url of ["https://api.ipify.org?format=json", "https://ipapi.co/json/"]) try {
				const j = await (await fetch(url)).json();
				const found = j.ip ?? j.query;
				if (found && !cancelled) {
					setIp(String(found));
					return;
				}
			} catch {}
			if (!cancelled) setErr("Could not detect IP");
		})();
		return () => {
			cancelled = true;
		};
	}, []);
	const copy = async () => {
		if (!ip) return;
		await navigator.clipboard.writeText(ip);
		setCopied(true);
		setTimeout(() => setCopied(false), 1500);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-border/60 bg-background/40 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
					className: "h-3.5 w-3.5",
					"aria-hidden": true
				}), "Your public IP"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1.5 flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
					className: "num rounded bg-muted/40 px-2 py-1 text-sm font-semibold",
					children: ip ?? (err ? "—" : "Detecting…")
				}), ip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: copy,
					"aria-label": "Copy IP to clipboard",
					className: "inline-flex h-7 items-center gap-1 rounded border border-border/60 px-2 text-xs hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3 text-bull" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3 w-3" }), copied ? "Copied" : "Copy"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-[11px] leading-relaxed text-muted-foreground",
				children: [
					"Whitelist this IP on your Delta API key ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "only if you run the self-hosted backend from this machine" }),
					". The in-browser Lovable proxy runs on Cloudflare — its IP changes and can't be whitelisted. Easiest fix: remove IP restrictions on the key."
				]
			}),
			err && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[11px] text-bear",
				children: err
			})
		]
	});
}
function NumField({ id, label, suffix, value, onChange, min = 0, step = 1, disabled }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			className: "text-xs",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id,
				type: "number",
				inputMode: "decimal",
				value: Number.isFinite(value) ? value : 0,
				min,
				step,
				disabled,
				onChange: (e) => {
					const n = Number(e.target.value);
					if (Number.isFinite(n)) onChange(n);
				},
				className: "num pr-12"
			}), suffix && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "pointer-events-none absolute inset-y-0 right-2 flex items-center text-[10px] uppercase tracking-wider text-muted-foreground",
				children: suffix
			})]
		})]
	});
}
function ThresholdBlock({ values, onChange, compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: compact ? "grid gap-3 md:grid-cols-2" : "grid gap-4 md:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-lg border border-border/60 bg-secondary/20 p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] uppercase tracking-wider text-muted-foreground",
					children: "Spread"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm font-semibold",
					children: "Bid/ask spread (bps)"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: values.spreadEnabled,
					onCheckedChange: (v) => onChange({ spreadEnabled: v }),
					"aria-label": "Enable spread alert"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
					id: "spread-warn",
					label: "Warn ≥",
					suffix: "bps",
					value: values.spreadWarnBps,
					onChange: (n) => onChange({ spreadWarnBps: Math.max(0, n) }),
					disabled: !values.spreadEnabled
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
					id: "spread-crit",
					label: "Critical ≥",
					suffix: "bps",
					value: values.spreadCritBps,
					onChange: (n) => onChange({ spreadCritBps: Math.max(0, n) }),
					disabled: !values.spreadEnabled
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-lg border border-border/60 bg-secondary/20 p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] uppercase tracking-wider text-muted-foreground",
					children: "Latency"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm font-semibold",
					children: "Tick freshness"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: values.latencyEnabled,
					onCheckedChange: (v) => onChange({ latencyEnabled: v }),
					"aria-label": "Enable latency alert"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
					id: "lat-warn",
					label: "Warn ≥",
					suffix: "ms",
					value: values.latencyWarnMs,
					onChange: (n) => onChange({ latencyWarnMs: Math.max(100, n) }),
					step: 100,
					min: 100,
					disabled: !values.latencyEnabled
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NumField, {
					id: "lat-crit",
					label: "Critical ≥",
					suffix: "ms",
					value: values.latencyCritMs,
					onChange: (n) => onChange({ latencyCritMs: Math.max(200, n) }),
					step: 100,
					min: 200,
					disabled: !values.latencyEnabled
				})]
			})]
		})]
	});
}
function AlertRulesCard() {
	const { rules, update, setGlobal, setOverride, reset } = useAlertRules();
	const [newSymbol, setNewSymbol] = (0, import_react.useState)("");
	const [pushEnabled, setPushEnabled] = (0, import_react.useState)(() => readPushEnabled());
	const [pushPerm, setPushPerm] = (0, import_react.useState)(() => getPushPermission());
	(0, import_react.useEffect)(() => {
		const onChange = () => {
			setPushEnabled(readPushEnabled());
			setPushPerm(getPushPermission());
		};
		window.addEventListener("delta:push-enabled-changed", onChange);
		return () => window.removeEventListener("delta:push-enabled-changed", onChange);
	}, []);
	async function togglePush(next) {
		if (!next) {
			writePushEnabled(false);
			setPushEnabled(false);
			toast.message("Background push notifications disabled");
			return;
		}
		if (!pushSupported()) {
			toast.error("This browser doesn't support notifications");
			return;
		}
		const perm = await ensurePushPermission();
		setPushPerm(perm);
		if (perm !== "granted") {
			toast.error(perm === "denied" ? "Notifications are blocked — enable them in your browser site settings." : "Notification permission not granted.");
			return;
		}
		writePushEnabled(true);
		setPushEnabled(true);
		toast.success("Background alerts enabled");
		firePushNotification({
			title: "Delta Terminal · Alerts armed",
			body: "You'll be notified when spread or tick latency crosses your thresholds.",
			severity: "warn",
			tag: "delta:test"
		});
	}
	const overrideSymbols = Object.keys(rules.overrides).sort();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "glass p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							rules.enabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BellOff, { className: "h-4 w-4 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-semibold",
								children: "Alert Rules"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "outline",
								className: "border-border/60 text-[10px]",
								children: "Spread · Latency"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "Toast notifications when bid/ask spread or tick staleness cross warning or critical levels. Per-symbol overrides win over the global default and cause the terminal to keep those symbols subscribed on every page."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "alerts-enabled",
						className: "text-xs text-muted-foreground",
						children: rules.enabled ? "On" : "Off"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: "alerts-enabled",
						checked: rules.enabled,
						onCheckedChange: (v) => update({ enabled: v }),
						"aria-label": "Master alert switch"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/60 bg-secondary/20 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] uppercase tracking-wider text-muted-foreground",
							children: "Background delivery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm font-semibold",
							children: "Browser push notifications"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-[11px] text-muted-foreground",
							children: "Get an OS-level notification when this browser tab is hidden or backgrounded. Toasts always fire on the active tab; push is added on top for critical breaches."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "outline",
						className: pushPerm === "granted" ? "border-primary/40 text-[10px] text-primary" : pushPerm === "denied" ? "border-destructive/40 text-[10px] text-destructive" : "border-border/60 text-[10px] text-muted-foreground",
						children: pushPerm === "unsupported" ? "Unsupported" : pushPerm
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						id: "alerts-push",
						checked: pushEnabled && pushPerm === "granted",
						onCheckedChange: togglePush,
						disabled: pushPerm === "unsupported",
						"aria-label": "Enable background push notifications"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
					children: "Global defaults"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-[11px] text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cooldown" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: 5,
								step: 5,
								value: Math.round(rules.cooldownMs / 1e3),
								onChange: (e) => {
									const s = Math.max(5, Number(e.target.value) || 60);
									update({ cooldownMs: s * 1e3 });
								},
								className: "num h-7 w-16",
								"aria-label": "Cooldown seconds"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "s" })
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThresholdBlock, {
				values: rules.global,
				onChange: (p) => setGlobal(p)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
					children: "Per-symbol overrides"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] text-muted-foreground",
					children: overrideSymbols.length ? `${overrideSymbols.length} configured` : "None — the global rule applies to every symbol."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex items-center gap-2",
					onSubmit: (e) => {
						e.preventDefault();
						const raw = newSymbol.trim().toUpperCase();
						if (!raw) return;
						if (rules.overrides[raw]) {
							toast.info(`${raw} already has an override`);
							return;
						}
						setOverride(raw, {
							...DEFAULT_THRESHOLDS,
							...rules.global
						});
						setNewSymbol("");
						toast.success(`Added override for ${raw}`);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: newSymbol,
						onChange: (e) => setNewSymbol(e.target.value),
						placeholder: "e.g. BTCUSD",
						"aria-label": "Symbol",
						className: "h-9 w-40 uppercase"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						size: "sm",
						variant: "secondary",
						className: "h-9 gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), " Add"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: overrideSymbols.map((sym) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-lg border border-border/60 bg-background/40 p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5 text-warning" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-sm font-bold tracking-wide",
									children: sym
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "outline",
									className: "border-primary/40 text-[10px] text-primary",
									children: "Override"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							size: "sm",
							className: "h-7 gap-1 text-bear hover:text-bear",
							onClick: () => {
								setOverride(sym, null);
								toast.message(`Removed override for ${sym}`);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), "Remove"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThresholdBlock, {
						compact: true,
						values: rules.overrides[sym],
						onChange: (p) => setOverride(sym, p)
					})]
				}, sym))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-4" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-[11px] text-muted-foreground",
					children: "Alerts fire once per severity and re-arm after the cooldown, or immediately on warn → critical escalation."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					onClick: () => {
						reset();
						toast.success("Alert rules reset to defaults");
					},
					className: "gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), "Reset defaults"]
				})]
			})
		]
	});
}
function Settings() {
	const [risk, setRisk] = useRiskProfile();
	const usePct = risk.sizingType === "PERCENTAGE";
	const setUsePct = (v) => setRisk({ sizingType: v ? "PERCENTAGE" : "FIXED_AMOUNT" });
	const pct = usePct ? risk.sizingValue : 2;
	const setPct = (n) => setRisk({
		sizingType: "PERCENTAGE",
		sizingValue: n
	});
	const fixed = !usePct ? risk.sizingValue : 100;
	const setFixed = (n) => setRisk({
		sizingType: "FIXED_AMOUNT",
		sizingValue: n
	});
	const leverage = risk.leverage;
	const setLeverage = (n) => setRisk({ leverage: n });
	const maxRisk = risk.maxRiskPct;
	const setMaxRisk = (n) => setRisk({ maxRiskPct: n });
	const [apiKey, setApiKey] = (0, import_react.useState)("");
	const [apiSecret, setApiSecret] = (0, import_react.useState)("");
	const [label, setLabel] = (0, import_react.useState)("");
	const [region, setRegion] = (0, import_react.useState)("india");
	const [approvalMode, setApprovalMode] = useApprovalMode();
	const [tradeThreshold, setTradeThreshold] = useTradeThreshold();
	const [autoExit, updateAutoExit] = useAutoExit();
	const { favorites, coinCount, removeFavorite, setCoinCount } = useTrendMatrixPrefs();
	const [signalsPageSize, setSignalsPageSize] = useSignalsPageSize();
	const tradeLimits = useTradeLimits();
	const allowedCoins = useAllowedCoins();
	const riskLevels = useAllowedRiskLevels();
	const [coinDraft, setCoinDraft] = (0, import_react.useState)("");
	const [account, setAccount] = (0, import_react.useState)(null);
	const [testing, setTesting] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [hasStored, setHasStored] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const c = loadCreds();
		if (c) {
			setApiKey(c.api_key);
			setLabel(c.label ?? "");
			setRegion(c.region);
			setHasStored(true);
			(async () => {
				setTesting(true);
				try {
					setAccount(await fetchDeltaAccount(c));
				} finally {
					setTesting(false);
				}
			})();
		}
	}, []);
	async function testCurrent() {
		if (!apiKey || !apiSecret) {
			const stored = loadCreds();
			if (!stored) {
				toast.error("Enter API key and secret first");
				return;
			}
			setTesting(true);
			try {
				setAccount(await fetchDeltaAccount(stored));
			} finally {
				setTesting(false);
			}
			return;
		}
		setTesting(true);
		try {
			const resp = await fetchDeltaAccount({
				api_key: apiKey,
				api_secret: apiSecret,
				region,
				label
			});
			setAccount(resp);
			if (!resp.connected) toast.error("Delta rejected credentials", { description: resp.hint ?? resp.error });
		} catch (e) {
			toast.error("Network error", { description: e instanceof Error ? e.message : String(e) });
		} finally {
			setTesting(false);
		}
	}
	async function saveCredentials() {
		if (!apiKey || !apiSecret) {
			toast.error("Enter both API key and secret");
			return;
		}
		setSaving(true);
		try {
			const resp = await fetchDeltaAccount({
				api_key: apiKey,
				api_secret: apiSecret,
				region,
				label
			});
			setAccount(resp);
			if (!resp.connected) {
				toast.error("Failed to link account", { description: resp.hint ?? resp.error });
				return;
			}
			saveCreds({
				api_key: apiKey,
				api_secret: apiSecret,
				region,
				label
			});
			setHasStored(true);
			try {
				await backendApi.saveDeltaCredentials({
					api_key: apiKey,
					api_secret: apiSecret,
					account_label: label
				});
			} catch {}
			setApiSecret("");
			toast.success("Delta account linked", { description: resp.email ? `Signed in as ${resp.email}` : `Balance ${fmtUsd(resp.balance ?? 0)}` });
		} catch (e) {
			toast.error("Failed to link account", { description: e instanceof Error ? e.message : String(e) });
		} finally {
			setSaving(false);
		}
	}
	function unlink() {
		clearCreds();
		setAccount(null);
		setApiKey("");
		setApiSecret("");
		setHasStored(false);
		toast.success("Delta credentials removed from this browser");
	}
	function resetForm() {
		const c = loadCreds();
		setApiKey(c?.api_key ?? "");
		setApiSecret("");
		setLabel(c?.label ?? "");
		setRegion(c?.region ?? "india");
		toast.success("Form reset", { description: c ? "Reverted to saved credentials" : "Cleared all fields" });
	}
	function saveRisk() {
		toast.success("Risk profile saved", { description: `${usePct ? `${pct}% of equity` : fmtUsd(fixed)} · ${leverage}x · max ${maxRisk}%` });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-5xl gap-6 lg:grid-cols-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "font-display text-lg font-bold",
										children: "Delta Exchange API"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Stored in this browser only. Signed server-side per request — never sent to Delta from your browser."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountStatus, {
									account,
									onRefresh: testCurrent,
									refreshing: testing
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Region" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setRegion("india"),
											className: `rounded-md border px-3 py-2 text-sm ${region === "india" ? "border-primary bg-primary/10 text-primary" : "border-border bg-background/40"}`,
											children: ["Delta India", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-muted-foreground",
												children: "api.india.delta.exchange"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setRegion("global"),
											className: `rounded-md border px-3 py-2 text-sm ${region === "global" ? "border-primary bg-primary/10 text-primary" : "border-border bg-background/40"}`,
											children: ["Delta Global", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "text-[10px] text-muted-foreground",
												children: "api.delta.exchange"
											})]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IpBadge, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "apiLabel",
										children: "Account label (optional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "apiLabel",
										placeholder: "Main · India · Trading",
										value: label,
										onChange: (e) => setLabel(e.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "apiKey",
										children: "API Key"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "apiKey",
										placeholder: "delta_pk_…",
										value: apiKey,
										onChange: (e) => setApiKey(e.target.value)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: "apiSecret",
										children: ["API Secret ", hasStored && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: "(re-enter to update)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "apiSecret",
										type: "password",
										placeholder: hasStored ? "•••••••• (saved)" : "••••••••••••",
										value: apiSecret,
										onChange: (e) => setApiSecret(e.target.value)
									})]
								}),
								account && !account.connected && (account.error || account.hint) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-bear/40 bg-bear/10 p-3 text-xs text-bear",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Delta rejected the request:" }),
										" ",
										account.error,
										account.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 text-muted-foreground",
											children: account.hint
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg border border-warning/30 bg-warning/5 p-3 text-xs text-warning",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mr-1 inline h-3.5 w-3.5" }),
										"Grant only ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold",
											children: "Trade + Read"
										}),
										" permissions. Never enable Withdraw. If Delta requires IP whitelisting, allow the origin server IP."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											onClick: saveCredentials,
											disabled: saving,
											className: "gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-4 w-4" }), saving ? "Linking…" : account?.connected ? "Update Credentials" : "Link Account"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											onClick: testCurrent,
											disabled: testing,
											className: "gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-4 w-4 ${testing ? "animate-spin" : ""}` }), "Test connection"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											onClick: resetForm,
											className: "gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), "Reset"]
										}),
										hasStored && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "ghost",
											onClick: unlink,
											className: "gap-2 text-bear hover:text-bear",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), "Unlink"]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveTradingToggle, { hasCredentials: !!account?.connected || hasStored })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold",
							children: "Trade Sizing"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Applies to every auto-generated entry."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between rounded-lg border border-border bg-background/40 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-sm",
								children: [usePct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "h-4 w-4 text-primary" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium",
									children: usePct ? "Percentage of equity" : "Fixed USD amount"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: usePct,
								onCheckedChange: setUsePct
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-3",
							children: [
								usePct ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Percent of balance per trade" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-[minmax(0,1fr)_auto] gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											min: .1,
											max: 50,
											step: .1,
											value: pct,
											onChange: (e) => setPct(+e.target.value),
											className: "num"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid place-items-center rounded-md border border-border px-3 text-sm text-muted-foreground",
											children: "%"
										})]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Fixed amount" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-[auto_minmax(0,1fr)] gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid place-items-center rounded-md border border-border px-3 text-sm text-muted-foreground",
											children: "$"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											min: 10,
											step: 10,
											value: fixed,
											onChange: (e) => setFixed(+e.target.value),
											className: "num"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Default leverage" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 1,
										max: 100,
										value: leverage,
										onChange: (e) => setLeverage(+e.target.value),
										className: "num"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Max risk / trade (%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: .1,
										max: 10,
										step: .1,
										value: maxRisk,
										onChange: (e) => setMaxRisk(+e.target.value),
										className: "num"
									})]
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold",
								children: "Trade Execution Mode"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Choose whether new signals require your approval before hitting Delta Exchange."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setApprovalMode("manual"),
								className: `flex items-start gap-3 rounded-lg border p-4 text-left transition ${approvalMode === "manual" ? "border-primary bg-primary/10" : "border-border bg-background/40 hover:border-primary/40"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: `mt-0.5 h-5 w-5 shrink-0 ${approvalMode === "manual" ? "text-primary" : "text-muted-foreground"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-sm font-bold",
										children: "Ask for approval"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: "Every signal shows up as a pending trade. You approve or reject before it's placed."
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setApprovalMode("auto"),
								className: `flex items-start gap-3 rounded-lg border p-4 text-left transition ${approvalMode === "auto" ? "border-primary bg-primary/10" : "border-border bg-background/40 hover:border-primary/40"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: `mt-0.5 h-5 w-5 shrink-0 ${approvalMode === "auto" ? "text-primary" : "text-muted-foreground"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-display text-sm font-bold",
										children: "Auto approve"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: "Signals are executed automatically using your sizing and leverage rules above."
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 rounded-lg border border-border bg-background/40 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "tradeThreshold",
										className: "text-sm font-semibold",
										children: "Trade confidence threshold"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "Signals at or above this confidence show as TRADE; below they surface as WAIT."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "num rounded-md border border-primary/40 bg-primary/10 px-2 py-1 text-sm font-bold text-primary",
									children: [Math.round(tradeThreshold * 100), "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "tradeThreshold",
								type: "range",
								min: .3,
								max: .95,
								step: .05,
								value: tradeThreshold,
								onChange: (e) => setTradeThreshold(Number(e.target.value)),
								className: "mt-3"
							})]
						}),
						approvalMode === "auto" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 rounded-lg border border-warning/30 bg-warning/5 p-3 text-xs text-warning",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mr-1 inline h-3.5 w-3.5" }), "Auto-approval is active. Trades will be placed on Delta without confirmation — make sure your sizing and max-risk limits are correct."]
						}),
						approvalMode === "auto" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between gap-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-bold",
								children: "Auto-exit rules"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Close trades early when the signal reverses, and trail the stop as price runs in your favour."
							})] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-border bg-background/40 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-semibold",
											children: "Close on trend reversal"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Exit immediately if a fresh opposite-side signal appears above the confidence threshold — don't wait for SL."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: autoExit.reverseExit,
										onCheckedChange: (v) => updateAutoExit({ reverseExit: v })
									})]
								}), autoExit.reverseExit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
										htmlFor: "revConf",
										className: "text-xs",
										children: [
											"Min opposing confidence · ",
											(autoExit.reverseMinConfidence * 100).toFixed(0),
											"%"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "revConf",
										type: "range",
										min: .4,
										max: .95,
										step: .05,
										value: autoExit.reverseMinConfidence,
										onChange: (e) => updateAutoExit({ reverseMinConfidence: Number(e.target.value) })
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-border bg-background/40 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-sm font-semibold",
											children: "Trailing stop loss"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Ratchet SL behind the best price seen — only tightens, never loosens."
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
										checked: autoExit.trailingSl,
										onCheckedChange: (v) => updateAutoExit({ trailingSl: v })
									})]
								}), autoExit.trailingSl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "trailDist",
											className: "text-xs",
											children: "Trail distance (% of entry)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "trailDist",
											type: "number",
											min: .1,
											step: .1,
											value: autoExit.trailingDistancePct,
											onChange: (e) => updateAutoExit({ trailingDistancePct: Math.max(.1, Number(e.target.value) || 0) })
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "trailArm",
											className: "text-xs",
											children: "Arm after profit ≥ (%)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "trailArm",
											type: "number",
											min: 0,
											step: .1,
											value: autoExit.trailingActivatePct,
											onChange: (e) => updateAutoExit({ trailingActivatePct: Math.max(0, Number(e.target.value) || 0) })
										})]
									})]
								})]
							})]
						})] })] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold",
								children: "Trend Matrix"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Choose how many trending Delta perpetuals appear on the dashboard, and manage pinned favourites."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-5 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "coinCount",
										children: "Coins to display"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-[minmax(0,1fr)_auto] gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "coinCount",
											type: "number",
											min: 4,
											max: 60,
											value: coinCount,
											onChange: (e) => setCoinCount(+e.target.value || 4),
											className: "num"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid place-items-center rounded-md border border-border px-3 text-sm text-muted-foreground",
											children: [
												4,
												"–",
												60
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-muted-foreground",
										children: "Ranked by 24h turnover from Delta. Favourites always pin to the top and count toward this total."
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Pinned favourites" }), favorites.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-md border border-dashed border-border p-3 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "mr-1 inline h-3.5 w-3.5" }), "Tap the star on any coin card to pin it to the top of the matrix."]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: favorites.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => removeFavorite(s),
										className: "group inline-flex items-center gap-1 rounded-md border border-primary/40 bg-primary/10 px-2 py-1 text-xs text-primary hover:border-bear/50 hover:bg-bear/10 hover:text-bear",
										"aria-label": `Unpin ${s}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-3 w-3 fill-current" }),
											s,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3 opacity-60 group-hover:opacity-100" })
										]
									}, s))
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListOrdered, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold",
								children: "Signals list"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Choose how many rows to show per page on the Signals history table."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-2 md:max-w-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Rows per page" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: SIGNALS_PAGE_SIZE_OPTIONS.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSignalsPageSize(n),
										className: `rounded-md border px-3 py-1.5 text-sm ${signalsPageSize === n ? "border-primary bg-primary/10 text-primary" : "border-border bg-background/40 text-muted-foreground hover:text-foreground"}`,
										"aria-pressed": signalsPageSize === n,
										children: [n, " / page"]
									}, n))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground",
									children: "Default is 10. Applies immediately to the Signals page for this browser."
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold",
								children: "Trade limits"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Cap the number of open positions and/or new trades per day. Leave a field ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "empty" }),
									" for no restriction."
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "max-active",
										children: "Max concurrent open positions"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "max-active",
										inputMode: "numeric",
										placeholder: "Unlimited",
										value: tradeLimits.activeRaw,
										onChange: (e) => tradeLimits.setActive(e.target.value.replace(/[^0-9]/g, ""))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-muted-foreground",
										children: tradeLimits.limits.maxActive == null ? "No cap — approve as many signals as you want." : `Approvals are blocked once ${tradeLimits.limits.maxActive} position${tradeLimits.limits.maxActive === 1 ? " is" : "s are"} open.`
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "max-daily",
										children: "Max trades per day"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "max-daily",
										inputMode: "numeric",
										placeholder: "Unlimited",
										value: tradeLimits.dailyRaw,
										onChange: (e) => tradeLimits.setDaily(e.target.value.replace(/[^0-9]/g, ""))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-muted-foreground",
										children: [
											"Today: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: countTradesToday() }),
											" initiated",
											tradeLimits.limits.maxPerDay != null && ` / ${tradeLimits.limits.maxPerDay}`,
											". Resets at midnight local time."
										]
									})
								]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold",
								children: "Tradable coins"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Restrict signal generation and approvals to a specific list of symbols. Leave the list ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "empty" }),
									" to allow all coins."
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											placeholder: "e.g. BTCUSD",
											value: coinDraft,
											onChange: (e) => setCoinDraft(e.target.value.toUpperCase()),
											onKeyDown: (e) => {
												if (e.key === "Enter" && coinDraft.trim()) {
													e.preventDefault();
													allowedCoins.add(coinDraft);
													setCoinDraft("");
												}
											},
											className: "max-w-[220px] uppercase"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "outline",
											onClick: () => {
												if (!coinDraft.trim()) return;
												allowedCoins.add(coinDraft);
												setCoinDraft("");
											},
											children: "Add"
										}),
										allowedCoins.coins.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "ghost",
											onClick: allowedCoins.clear,
											className: "text-muted-foreground",
											children: "Clear all"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2",
									children: allowedCoins.coins.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] text-muted-foreground",
										children: "All coins are currently tradable. Add symbols to restrict."
									}) : allowedCoins.coins.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										variant: "outline",
										className: "gap-1 border-primary/40 bg-primary/10 text-primary",
										children: [c, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => allowedCoins.remove(c),
											className: "ml-1 rounded-sm hover:bg-primary/20",
											"aria-label": `Remove ${c}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
										})]
									}, c))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-muted-foreground",
									children: "Applies to the browser strategy engine and Pending Signal approvals. Approvals for excluded coins are blocked with a toast."
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-5 w-5" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold",
								children: "Risk tiers"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Every coin is flagged ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Safe" }),
									", ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Moderate" }),
									" or",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Vulnerable" }),
									" based on liquidity and market depth. Disable a tier to hide those coins from Pending Signals and block their approvals."
								]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, { className: "my-5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-2 sm:grid-cols-3",
							children: COIN_RISK_LEVELS.map((lvl) => {
								const meta = RISK_META[lvl];
								const on = riskLevels.levels.includes(lvl);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => riskLevels.toggle(lvl),
									"aria-pressed": on,
									className: `group flex items-start gap-3 rounded-lg border p-3 text-left transition ${on ? `${meta.tone} ring-1 ring-inset ring-current/20` : "border-border/60 bg-background/30 text-muted-foreground hover:border-border"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${meta.dot}`,
										"aria-hidden": true
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-sm font-bold uppercase tracking-widest",
												children: meta.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-[10px] uppercase tracking-widest ${on ? "" : "opacity-60"}`,
												children: on ? "Shown" : "Hidden"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block text-[11px] leading-snug opacity-80",
											children: meta.description
										})]
									})]
								}, lvl);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-[11px] text-muted-foreground",
							children: "At least one tier is always kept on. Disabling all resets to showing every tier."
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertRulesCard, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: saveRisk,
					className: "w-full sm:w-auto",
					children: "Save Risk Profile"
				})
			})
		]
	});
}
function AccountStatus({ account, onRefresh, refreshing }) {
	if (!account || !account.connected) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
		variant: "outline",
		className: "border-bear/40 text-bear",
		children: "Not linked"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2 text-right text-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
			variant: "outline",
			className: "border-bull/40 text-bull",
			children: ["Live · ", account.email ?? account.account_id]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1 text-muted-foreground",
			children: [account.balance != null ? `${fmtUsd(account.balance)} ${account.currency ?? ""}` : "", account.permissions?.length ? ` · ${account.permissions.join(", ")}` : ""]
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: onRefresh,
			className: "rounded-md border border-border p-1.5 text-muted-foreground hover:text-foreground",
			title: "Refresh",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}` })
		})]
	});
}
function LiveTradingToggle({ hasCredentials }) {
	const [enabled, setEnabled] = (0, import_react.useState)(false);
	const [envEnabled, setEnvEnabled] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [unreachable, setUnreachable] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let alive = true;
		backendApi.getLiveTrading().then((r) => {
			if (!alive) return;
			setEnabled(!!r.live_trading_enabled);
			setEnvEnabled(!!r.env_enabled);
			setUnreachable(false);
		}).catch(() => alive && setUnreachable(true)).finally(() => alive && setLoading(false));
		return () => {
			alive = false;
		};
	}, []);
	async function toggle(next) {
		if (next && !hasCredentials) {
			toast.error("Link your Delta API credentials first");
			return;
		}
		setSaving(true);
		try {
			const r = await backendApi.setLiveTrading(next);
			setEnabled(!!r.live_trading_enabled);
			toast.success(next ? "Live routing enabled" : "Switched to paper mode", { description: next ? "New trades will be routed to Delta Exchange." : "New trades will simulate against live prices without hitting Delta." });
		} catch (e) {
			toast.error("Failed to update", { description: e.message });
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `grid h-10 w-10 shrink-0 place-items-center rounded-xl ${enabled ? "bg-bull/15 text-bull" : "bg-muted/40 text-muted-foreground"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-bold",
							children: "Live Order Routing"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: enabled ? "border-bull/50 bg-bull/10 text-bull" : "border-border text-muted-foreground",
							children: enabled ? "LIVE" : "PAPER"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: enabled ? "Approved signals and manual trades are placed on Delta Exchange with real capital." : "Trades are simulated against live prices — nothing is sent to Delta."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: enabled,
					onCheckedChange: toggle,
					disabled: loading || saving || unreachable || !hasCredentials && !enabled,
					"aria-label": "Toggle live order routing"
				})
			]
		}),
		!envEnabled && !unreachable && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 rounded-lg border border-warning/30 bg-warning/5 p-3 text-xs text-warning",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mr-1 inline h-3.5 w-3.5" }),
				"Server flag ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
					className: "font-mono",
					children: "DELTA_LIVE_ORDERS=1"
				}),
				" is off. Trades will remain in paper mode until an operator enables it."
			]
		}),
		!hasCredentials && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 rounded-lg border border-border bg-background/40 p-3 text-xs text-muted-foreground",
			children: "Link your Delta API credentials above before enabling live routing."
		}),
		unreachable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 rounded-lg border border-border bg-background/40 p-3 text-xs text-muted-foreground",
			children: "Backend unreachable — live routing status unavailable."
		})
	] });
}
//#endregion
export { Settings as component };
