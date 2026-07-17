import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useAuth } from "./auth-DxJ3-IY5.mjs";
import { t as Button } from "./button-CGJeNFJt.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { I as LoaderCircle, X as Eye, Z as EyeOff, t as Zap, ut as Check } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Card } from "./card-BXjpJ96D.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { n as useAppSettings } from "./app-settings-DXPNEDXM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-TsZpExVS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function pwScore(pw) {
	let s = 0;
	if (pw.length >= 8) s++;
	if (/[A-Z]/.test(pw)) s++;
	if (/[0-9]/.test(pw)) s++;
	if (/[^A-Za-z0-9]/.test(pw)) s++;
	if (pw.length >= 12) s++;
	return {
		score: s,
		...[
			{
				label: "Too short",
				tone: "bg-destructive"
			},
			{
				label: "Weak",
				tone: "bg-destructive"
			},
			{
				label: "Fair",
				tone: "bg-warning"
			},
			{
				label: "Good",
				tone: "bg-primary"
			},
			{
				label: "Strong",
				tone: "bg-bull"
			},
			{
				label: "Excellent",
				tone: "bg-bull"
			}
		][s]
	};
}
function Register() {
	const nav = useNavigate();
	const { signUp } = useAuth();
	const settings = useAppSettings();
	const [firstName, setFirstName] = (0, import_react.useState)("");
	const [lastName, setLastName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [pw, setPw] = (0, import_react.useState)("");
	const [showPw, setShowPw] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const strength = pwScore(pw);
	async function onSubmit(e) {
		e.preventDefault();
		setBusy(true);
		setError(null);
		try {
			await signUp(email, pw, firstName.trim(), lastName.trim());
			toast.success("Account created");
			nav({ to: "/settings" });
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Registration failed";
			setError(msg);
			toast.error(msg);
		} finally {
			setBusy(false);
		}
	}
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
								"Start trading in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "gradient-text",
									children: "seconds"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted-foreground",
							children: "Paper trade, tune your algos and go live when you're ready — no credit card required."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 grid gap-3 text-sm",
							children: [
								"Paper-trading mode from day one",
								"Multi-algo consensus signals",
								"Encrypted API keys with region auto-detect",
								"Full audit trail of every action"
							].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/15 text-primary",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" })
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
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-lg font-bold tracking-tight",
							children: settings.branding.app_title
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-bold tracking-tight",
							children: "Create your account"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Free forever · start in paper mode."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit,
						className: "grid gap-4",
						noValidate: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "firstName",
										children: "First name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "firstName",
										required: true,
										autoComplete: "given-name",
										value: firstName,
										onChange: (e) => setFirstName(e.target.value)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "lastName",
										children: "Last name"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "lastName",
										required: true,
										autoComplete: "family-name",
										value: lastName,
										onChange: (e) => setLastName(e.target.value)
									})]
								})]
							}),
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
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "you@trader.io"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "pw",
										children: "Password"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "pw",
											type: showPw ? "text" : "password",
											required: true,
											minLength: 8,
											autoComplete: "new-password",
											value: pw,
											onChange: (e) => setPw(e.target.value),
											className: "pr-10",
											"aria-describedby": "pw-hint"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowPw((v) => !v),
											className: "absolute inset-y-0 right-0 grid w-10 place-items-center text-muted-foreground hover:text-foreground focus-visible:text-foreground",
											"aria-label": showPw ? "Hide password" : "Show password",
											"aria-pressed": showPw,
											children: showPw ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
										})]
									}),
									pw.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										"aria-live": "polite",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex flex-1 gap-1",
											"aria-hidden": "true",
											children: [
												0,
												1,
												2,
												3,
												4
											].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 flex-1 rounded-full ${i < strength.score ? strength.tone : "bg-border/60"}` }, i))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-medium text-muted-foreground",
											children: strength.label
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										id: "pw-hint",
										className: "text-[11px] text-muted-foreground",
										children: "Minimum 8 characters. Add numbers & symbols for extra strength."
									})
								]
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
								children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }), "Create account"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-center text-xs text-muted-foreground",
						children: [
							"Have an account?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/login",
								className: "font-semibold text-primary hover:underline",
								children: "Sign in"
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { Register as component };
