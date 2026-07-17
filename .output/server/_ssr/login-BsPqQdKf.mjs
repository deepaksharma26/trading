import { i as __toESM } from "../_runtime.mjs";
import { t as API_BASE_URL } from "./backend-client-BPfsMkWj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useAuth } from "./auth-DxJ3-IY5.mjs";
import { t as Button } from "./button-CGJeNFJt.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { I as LoaderCircle, X as Eye, Z as EyeOff, bt as Activity, dt as ChartLine, t as Zap, y as ShieldCheck } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Card } from "./card-BXjpJ96D.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as useAppSettings } from "./app-settings-DXPNEDXM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-BsPqQdKf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function GoogleIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "h-4 w-4",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#EA4335",
			d: "M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.5 14.6 2.5 12 2.5 6.8 2.5 2.6 6.7 2.6 12S6.8 21.5 12 21.5c6.9 0 9.5-4.8 9.5-8.4 0-.6-.1-1-.1-1.6H12z"
		})
	});
}
function FacebookIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "h-4 w-4",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "#1877F2",
			d: "M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.3h-1.2c-1.2 0-1.5.7-1.5 1.5v1.8h2.6l-.4 2.9h-2.2v7A10 10 0 0 0 22 12z"
		})
	});
}
function XIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className: "h-4 w-4",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			fill: "currentColor",
			d: "M18.244 2H21l-6.53 7.46L22 22h-6.828l-4.77-6.24L4.9 22H2.144l7-8L2 2h6.914l4.3 5.7L18.244 2zm-2.393 18h1.87L7.24 4h-2.01l10.62 16z"
		})
	});
}
function Login() {
	const nav = useNavigate();
	const { signIn } = useAuth();
	const settings = useAppSettings();
	const [email, setEmail] = (0, import_react.useState)("");
	const [pw, setPw] = (0, import_react.useState)("");
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [socialBusy, setSocialBusy] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	async function onSubmit(e) {
		e.preventDefault();
		setBusy(true);
		setError(null);
		try {
			await signIn(email, pw);
			toast.success("Signed in");
			nav({ to: "/dashboard" });
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Sign in failed";
			setError(msg);
			toast.error(msg);
		} finally {
			setBusy(false);
		}
	}
	async function startOAuth(provider) {
		setSocialBusy(provider);
		try {
			const res = await fetch(`${API_BASE_URL}/auth/oauth/${provider}/start`);
			const body = await res.json().catch(() => ({}));
			if (!res.ok || !body.url) throw new Error(body.error ?? "OAuth unavailable");
			window.location.href = body.url;
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "OAuth failed");
			setSocialBusy(null);
		}
	}
	const anySocial = settings.features.google_login_enabled || settings.features.facebook_login_enabled || settings.features.x_login_enabled;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative grid min-h-dvh lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative hidden overflow-hidden border-r border-border/60 lg:flex lg:flex-col lg:justify-between lg:p-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "absolute inset-0 -z-10",
					style: { background: "radial-gradient(700px 400px at 20% 10%, color-mix(in oklab, var(--primary) 25%, transparent), transparent 60%), radial-gradient(600px 400px at 90% 90%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 60%)" }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-11 w-11 place-items-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30",
						children: settings.branding.logo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: settings.branding.logo_url,
							alt: "",
							className: "h-8 w-8 object-contain"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-6 w-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-display text-xl font-bold tracking-tight",
						children: settings.branding.app_title
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-4xl font-bold leading-tight tracking-tight",
							children: [
								"The ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "gradient-text",
									children: "real-time trading terminal"
								}),
								" built for Delta Exchange."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted-foreground",
							children: "Multi-algo signal engine, live P&L, trailing exits and a full activity ledger — in one glass-morphic terminal."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 grid gap-4 text-sm",
							children: [
								{
									icon: Activity,
									label: "Live WebSocket tick streaming with reconnect & health"
								},
								{
									icon: ChartLine,
									label: "6 parallel strategies with best-match consensus"
								},
								{
									icon: ShieldCheck,
									label: "RSA-256 auth · encrypted API keys · full audit log"
								}
							].map(({ icon: Icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary/15 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-foreground/90",
									children: label
								})]
							}, label))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-xs text-muted-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ",
						settings.branding.app_title,
						". All rights reserved."
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "grid place-items-center px-4 py-10 sm:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong w-full max-w-md rounded-2xl p-6 sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 flex items-center gap-3 lg:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground",
							children: settings.branding.logo_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: settings.branding.logo_url,
								alt: "",
								className: "h-7 w-7 object-contain"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg font-bold tracking-tight",
							children: settings.branding.app_title
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold tracking-tight",
							children: "Welcome back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Sign in to access your terminal."
						})]
					}),
					anySocial && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-5 grid gap-2",
						children: [
							settings.features.google_login_enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								className: "w-full justify-center gap-2 border-border/70 bg-secondary/50 text-foreground hover:bg-secondary/70",
								disabled: Boolean(socialBusy),
								onClick: () => startOAuth("google"),
								children: [socialBusy === "google" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleIcon, {}), "Continue with Google"]
							}),
							settings.features.facebook_login_enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								className: "w-full justify-center gap-2 border-border/70 bg-secondary/50 text-foreground hover:bg-secondary/70",
								disabled: Boolean(socialBusy),
								onClick: () => startOAuth("facebook"),
								children: [socialBusy === "facebook" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FacebookIcon, {}), "Continue with Facebook"]
							}),
							settings.features.x_login_enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								className: "w-full justify-center gap-2 border-border/70 bg-secondary/50 text-foreground hover:bg-secondary/70",
								disabled: Boolean(socialBusy),
								onClick: () => startOAuth("x"),
								children: [socialBusy === "x" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(XIcon, {}), "Continue with X"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "my-2 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border/60" }),
									"or continue with email",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border/60" })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit,
						className: "grid gap-4",
						noValidate: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									type: "email",
									required: true,
									autoComplete: "email",
									autoFocus: true,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "you@trader.io",
									"aria-invalid": error ? true : void 0
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "pw",
										children: "Password"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/login",
										className: "text-xs text-muted-foreground hover:text-primary hover:underline",
										children: "Forgot?"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "pw",
										type: showPw ? "text" : "password",
										required: true,
										autoComplete: "current-password",
										value: pw,
										onChange: (e) => setPw(e.target.value),
										placeholder: "••••••••",
										className: "pr-10",
										"aria-invalid": error ? true : void 0
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPw((v) => !v),
										className: "absolute inset-y-0 right-0 grid w-10 place-items-center text-muted-foreground hover:text-foreground focus-visible:text-foreground",
										"aria-label": showPw ? "Hide password" : "Show password",
										"aria-pressed": showPw,
										tabIndex: 0,
										children: showPw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
									})]
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "alert",
								"aria-live": "polite",
								className: "rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive-foreground",
								children: error
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								size: "lg",
								className: "mt-1 w-full font-bold",
								disabled: busy,
								children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }), "Enter Terminal"]
							})
						]
					}),
					settings.features.registration_enabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-center text-xs text-muted-foreground",
						children: [
							"No account?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/register",
								className: "font-semibold text-primary hover:underline",
								children: "Create one"
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { Login as component };
