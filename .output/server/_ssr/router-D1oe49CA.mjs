import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as AuthProvider } from "./auth-DxJ3-IY5.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { n as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { A as redirect, c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppSettingsProvider } from "./app-settings-DXPNEDXM.mjs";
import processModule from "node:process";
import { createHmac } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/router-D1oe49CA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-ZcTzgDyh.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/dashboard",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/dashboard",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$16 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Delta Terminal · Real-Time Trading" },
			{
				name: "description",
				content: "Production-grade real-time trading terminal for Delta Exchange with multi-coin screener, live PnL, and TA-Lib signals."
			},
			{
				property: "og:title",
				content: "Delta Terminal · Real-Time Trading"
			},
			{
				property: "og:description",
				content: "Multi-coin trend matrix, live positions, and one-tap manual close for Delta Exchange."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		htmlAttrs: {
			lang: "en",
			class: "dark"
		},
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$16.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSettingsProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) })
	});
}
var $$splitComponentImporter$12 = () => import("./register-TsZpExVS.mjs");
var Route$15 = createFileRoute("/register")({
	head: () => ({ meta: [{ title: "Register · Delta Terminal" }] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./oauth-callback-DsL7Dv1f.mjs");
var Route$14 = createFileRoute("/oauth-callback")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./login-BsPqQdKf.mjs");
var Route$13 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Sign in · Delta Terminal" }] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("../_app-DN3Cng09.mjs");
var Route$12 = createFileRoute("/_app")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var Route$11 = createFileRoute("/")({ beforeLoad: () => {
	throw redirect({ to: "/login" });
} });
var $$splitComponentImporter$8 = () => import("../_app.signals-DuzWONX9.mjs");
var Route$10 = createFileRoute("/_app/signals")({
	head: () => ({ meta: [{ title: "Signals History — Delta Terminal" }, {
		name: "description",
		content: "Trade signal history with multi-algorithm comparison, outcome tracking, filters, pagination and hit-rate stats."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("../_app.settings-B1ZkFTwG.mjs");
var Route$9 = createFileRoute("/_app/settings")({
	head: () => ({ meta: [{ title: "Settings · API Profile" }, {
		name: "description",
		content: "Manage Delta Exchange API credentials and risk sizing rules."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("../_app.screener-DKGivOjv.mjs");
var Route$8 = createFileRoute("/_app/screener")({
	head: () => ({ meta: [{ title: "Multi-Coin Screener · Delta Terminal" }, {
		name: "description",
		content: "Scan every Delta Exchange perpetual for Long and Short setups in real time."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("../_app.reports-ChfGLZTh.mjs");
var Route$7 = createFileRoute("/_app/reports")({
	head: () => ({ meta: [{ title: "Performance & Balance Sheet" }, {
		name: "description",
		content: "Daily, weekly, and monthly NAV growth with exportable balance sheet."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("../_app.positions-DwWtFFQp.mjs");
var Route$6 = createFileRoute("/_app/positions")({
	head: () => ({ meta: [{ title: "Positions · Delta Terminal" }, {
		name: "description",
		content: "Open positions with live PnL, plus history of previous closed trades."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitErrorComponentImporter = () => import("../_app.dashboard-ZIKUc9Bf.mjs");
var $$splitComponentImporter$3 = () => import("../_app.dashboard-UVWlF2Nk.mjs");
var Route$5 = createFileRoute("/_app/dashboard")({
	head: () => ({ meta: [{ title: "Live Terminal · Delta Exchange" }, {
		name: "description",
		content: "Realtime multi-coin trend matrix, active positions, and one-tap manual close."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent")
});
/** Destructive confirmation dialog trigger used for bulk-close actions. */
/** Big red emergency panic-close button with a confirmation dialog. */
var $$splitComponentImporter$2 = () => import("../_app.chart-BVtIuUiS.mjs");
var Route$4 = createFileRoute("/_app/chart")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("../_app.admin-CcHKjISu.mjs");
var Route$3 = createFileRoute("/_app/admin")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("../_app.activity-DkJv2xEV.mjs");
var Route$2 = createFileRoute("/_app/activity")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	head: () => ({ meta: [{ title: "Auto-Exit Activity Log · Delta Terminal" }, {
		name: "description",
		content: "Timestamped record of every auto-close and trailing-stop adjustment, including signal values, thresholds, and executed order details."
	}] })
});
var CORS$1 = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "POST, OPTIONS",
	"Access-Control-Allow-Headers": "Content-Type, Authorization"
};
var BASES = {
	india: "https://api.india.delta.exchange",
	global: "https://api.delta.exchange"
};
function json$1(body, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"Content-Type": "application/json",
			...CORS$1
		}
	});
}
function sign(secret, payload) {
	return createHmac("sha256", secret).update(payload).digest("hex");
}
async function callDelta(base, key, secret, path) {
	const timestamp = Math.floor(Date.now() / 1e3).toString();
	const method = "GET";
	const signature = sign(secret, method + timestamp + path);
	const res = await fetch(base + path, {
		method,
		headers: {
			"api-key": key,
			signature,
			timestamp,
			"User-Agent": "delta-terminal/1.0",
			Accept: "application/json"
		}
	});
	const text = await res.text();
	let body = null;
	try {
		body = JSON.parse(text);
	} catch {
		body = { raw: text };
	}
	return {
		ok: res.ok,
		status: res.status,
		body
	};
}
var Route$1 = createFileRoute("/api/delta/account")({ server: { handlers: {
	OPTIONS: async () => new Response(null, {
		status: 204,
		headers: CORS$1
	}),
	POST: async ({ request }) => {
		let payload;
		try {
			payload = await request.json();
		} catch {
			return json$1({
				connected: false,
				error: "Invalid JSON body"
			}, 400);
		}
		const key = payload.api_key?.trim();
		const secret = payload.api_secret?.trim();
		const region = (payload.region ?? "india").toLowerCase();
		if (!key || !secret) return json$1({
			connected: false,
			error: "api_key and api_secret are required"
		}, 400);
		const primaryRegion = region;
		const fallbackRegion = primaryRegion === "india" ? "global" : "india";
		const attempts = [];
		async function tryRegion(r) {
			const b = BASES[r] ?? BASES.india;
			const [profile, wallet] = await Promise.all([callDelta(b, key, secret, "/v2/profile"), callDelta(b, key, secret, "/v2/wallet/balances")]);
			const errBody = profile.body;
			attempts.push({
				region: r,
				status: profile.status,
				code: errBody?.error?.code
			});
			return {
				profile,
				wallet,
				region: r,
				base: b
			};
		}
		try {
			let result = await tryRegion(primaryRegion);
			if (!result.profile.ok && result.profile.status === 401) result = await tryRegion(fallbackRegion);
			const { profile, wallet, region: usedRegion } = result;
			if (!profile.ok) {
				const err = profile.body;
				const code = err?.error?.code ?? "";
				const isAuth = profile.status === 401 || code === "invalid_api_key" || code === "unauthorized";
				return json$1({
					connected: false,
					error: code || err?.message || `Delta rejected the request (${profile.status})`,
					hint: isAuth ? "Delta rejected these credentials. Most common causes:\n1) IP whitelist on the API key — this request comes from a Lovable server IP, not yours. Remove IP restrictions on the key OR run the self-hosted backend.\n2) Wrong region — India keys only work with api.india.delta.exchange, Global keys only with api.delta.exchange.\n3) Key or secret has a stray space/newline." : void 0,
					status: profile.status,
					attempts,
					key_prefix: key.slice(0, 4),
					key_suffix: key.slice(-4),
					key_length: key.length
				}, 200);
			}
			const prof = profile.body.result ?? {};
			const balances = (wallet.body.result ?? []).map((b) => ({
				asset: String(b.asset_symbol ?? b.asset ?? ""),
				balance: Number(b.balance ?? 0),
				available: Number(b.available_balance ?? b.balance ?? 0)
			})).filter((b) => b.asset);
			const usd = balances.filter((b) => /USD|USDT|USDC/i.test(b.asset)).reduce((s, b) => s + b.balance, 0);
			const primary = balances.find((b) => /USDT/i.test(b.asset)) ?? balances[0];
			return json$1({
				connected: true,
				account_id: String(prof.id ?? prof.user_id ?? ""),
				email: String(prof.email ?? ""),
				balance: usd || (primary?.balance ?? 0),
				currency: primary?.asset ?? "USDT",
				balances,
				permissions: Array.isArray(prof.permissions) ? prof.permissions : void 0,
				region: usedRegion,
				last_synced_at: (/* @__PURE__ */ new Date()).toISOString()
			});
		} catch (e) {
			return json$1({
				connected: false,
				error: e instanceof Error ? e.message : String(e),
				hint: "Network error reaching Delta Exchange from the server."
			}, 502);
		}
	}
} } });
var CORS = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Methods": "POST, OPTIONS",
	"Access-Control-Allow-Headers": "Content-Type, Authorization"
};
function json(body, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			"Content-Type": "application/json",
			...CORS
		}
	});
}
var SYSTEM = `You are a quantitative trading assistant. Convert the user's plain-English trading idea into a strict JSON rule spec that a runtime evaluator can execute.

Available indicators (exact names — do NOT invent):
- rsi                 // 0..100
- ema_fast_gt_slow    // 1 if EMA20>EMA50 else 0
- macd_hist           // signed number
- price_vs_bb_upper   // 1 if close>=upper Bollinger band else 0
- price_vs_bb_lower   // 1 if close<=lower Bollinger band else 0

Ops: ">", "<", ">=", "<=", "=="

Return ONLY valid JSON, no prose, matching this shape:
{
  "label": string,                       // short human name
  "timeframe": "15m" | "1h" | "any",
  "confidence": number,                  // 0.5..0.9
  "side_rules": {
    "long":  [ { "indicator": string, "op": string, "value": number }, ... ],
    "short": [ { "indicator": string, "op": string, "value": number }, ... ]
  }
}
Each side is AND-ed. At least one side must have >=1 rule. Keep rules simple (2-4 per side).`;
var Route = createFileRoute("/api/algo/generate")({ server: { handlers: {
	OPTIONS: async () => new Response(null, {
		status: 204,
		headers: CORS
	}),
	POST: async ({ request }) => {
		const apiKey = processModule.env.LOVABLE_API_KEY;
		if (!apiKey) return json({ error: "LOVABLE_API_KEY missing" }, 500);
		let body;
		try {
			body = await request.json();
		} catch {
			return json({ error: "Invalid JSON body" }, 400);
		}
		const name = (body.name ?? "").trim();
		const description = (body.description ?? "").trim();
		if (!name) return json({ error: "name is required" }, 400);
		const userMsg = `Algo name: ${name}\nDescription: ${description || "(none provided — infer sensible defaults from the name)"}\nReturn the JSON spec now.`;
		try {
			const r = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"Lovable-API-Key": apiKey,
					"X-Lovable-AIG-SDK": "raw-fetch"
				},
				body: JSON.stringify({
					model: "google/gemini-3-flash-preview",
					response_format: { type: "json_object" },
					messages: [{
						role: "system",
						content: SYSTEM
					}, {
						role: "user",
						content: userMsg
					}]
				})
			});
			if (r.status === 429) return json({ error: "AI rate-limited, please retry shortly" }, 429);
			if (r.status === 402) return json({ error: "AI credits exhausted for this workspace" }, 402);
			if (!r.ok) {
				const t = await r.text().catch(() => "");
				return json({
					error: `AI gateway ${r.status}`,
					detail: t.slice(0, 300)
				}, 502);
			}
			const text = (await r.json()).choices?.[0]?.message?.content ?? "";
			let spec;
			try {
				spec = JSON.parse(text);
			} catch {
				const stripped = text.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
				spec = JSON.parse(stripped);
			}
			return json({
				spec,
				name,
				description
			});
		} catch (e) {
			return json({ error: e instanceof Error ? e.message : "AI generation failed" }, 502);
		}
	}
} } });
var RegisterRoute = Route$15.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$16
});
var OauthCallbackRoute = Route$14.update({
	id: "/oauth-callback",
	path: "/oauth-callback",
	getParentRoute: () => Route$16
});
var LoginRoute = Route$13.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$16
});
var AppRoute = Route$12.update({
	id: "/_app",
	getParentRoute: () => Route$16
});
var IndexRoute = Route$11.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$16
});
var AppSignalsRoute = Route$10.update({
	id: "/signals",
	path: "/signals",
	getParentRoute: () => AppRoute
});
var AppSettingsRoute = Route$9.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AppRoute
});
var AppScreenerRoute = Route$8.update({
	id: "/screener",
	path: "/screener",
	getParentRoute: () => AppRoute
});
var AppReportsRoute = Route$7.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => AppRoute
});
var AppPositionsRoute = Route$6.update({
	id: "/positions",
	path: "/positions",
	getParentRoute: () => AppRoute
});
var AppDashboardRoute = Route$5.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AppRoute
});
var AppChartRoute = Route$4.update({
	id: "/chart",
	path: "/chart",
	getParentRoute: () => AppRoute
});
var AppAdminRoute = Route$3.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AppRoute
});
var AppActivityRoute = Route$2.update({
	id: "/activity",
	path: "/activity",
	getParentRoute: () => AppRoute
});
var ApiDeltaAccountRoute = Route$1.update({
	id: "/api/delta/account",
	path: "/api/delta/account",
	getParentRoute: () => Route$16
});
var ApiAlgoGenerateRoute = Route.update({
	id: "/api/algo/generate",
	path: "/api/algo/generate",
	getParentRoute: () => Route$16
});
var AppRouteChildren = {
	AppActivityRoute,
	AppAdminRoute,
	AppChartRoute,
	AppDashboardRoute,
	AppPositionsRoute,
	AppReportsRoute,
	AppScreenerRoute,
	AppSettingsRoute,
	AppSignalsRoute
};
var rootRouteChildren = {
	IndexRoute,
	AppRoute: AppRoute._addFileChildren(AppRouteChildren),
	LoginRoute,
	OauthCallbackRoute,
	RegisterRoute,
	ApiAlgoGenerateRoute,
	ApiDeltaAccountRoute
};
var routeTree = Route$16._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
