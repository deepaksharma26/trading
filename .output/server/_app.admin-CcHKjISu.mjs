import { i as __toESM } from "./_runtime.mjs";
import { n as backendApi } from "./_ssr/backend-client-BPfsMkWj.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useAuth, n as authApi } from "./_ssr/auth-DxJ3-IY5.mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { I as LoaderCircle, S as Settings2, T as Save, b as ShieldAlert, c as UserRoundCog, w as ScrollText, y as ShieldCheck } from "./_libs/lucide-react.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { _ as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { t as Switch } from "./_ssr/switch-Cn1w-cIH.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./_ssr/tabs-CCJRliUM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.admin-CcHKjISu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminPage() {
	const { user, loading, impersonate } = useAuth();
	const nav = useNavigate();
	const [rows, setRows] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const isRealAdmin = user?.role === "admin" && !user.impersonating;
	(0, import_react.useEffect)(() => {
		if (loading || !user) return;
		if (user.role !== "admin") {
			toast.error("Admin access required", { description: "You don't have permission to view the admin panel." });
			nav({
				to: "/dashboard",
				replace: true
			});
		}
	}, [
		loading,
		user,
		nav
	]);
	async function load() {
		setError(null);
		try {
			setRows(await authApi.listUsers());
		} catch (e) {
			setError(e instanceof Error ? e.message : "Failed to load users");
		}
	}
	(0, import_react.useEffect)(() => {
		if (isRealAdmin) load();
	}, [isRealAdmin]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass-strong p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), "Checking permissions…"]
		})
	});
	if (user?.role !== "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass-strong p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-destructive",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4" }), "Admin access required. Redirecting…"]
		})
	});
	if (user.impersonating) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass-strong p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), "Admin panel is disabled during an impersonation session. Exit impersonation to manage users."]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
		defaultValue: "users",
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
				className: "w-fit",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "users",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRoundCog, { className: "mr-1 h-3.5 w-3.5" }), "Users"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "audit",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollText, { className: "mr-1 h-3.5 w-3.5" }), "Audit log"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: "settings",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, { className: "mr-1 h-3.5 w-3.5" }), "App Settings"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "users",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "glass-strong p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-base font-semibold",
								children: "All users"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									"Impersonation sessions are ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "read-only" }),
									": you can view positions & signals but never approve, close, or modify trades on behalf of a user."
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: load,
								children: "Refresh"
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 rounded-md border border-destructive/40 bg-destructive/10 p-2 text-xs text-destructive",
							children: error
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "text-xs uppercase text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "text-left",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2",
												children: "Email"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2",
												children: "Role"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2",
												children: "Delta"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2",
												children: "Last login"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
												className: "py-2 text-right",
												children: "Action"
											})
										]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 5,
									className: "py-6 text-center text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto h-4 w-4 animate-spin" })
								}) }) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 5,
									className: "py-6 text-center text-muted-foreground",
									children: "No users yet."
								}) }) : rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-border/60",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: r.email
											}), r.id === user.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-2 rounded bg-primary/20 px-1.5 py-0.5 text-[10px] uppercase text-primary",
												children: "You"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2 capitalize",
											children: r.role
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2",
											children: r.delta_linked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-300",
												children: "linked"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] text-muted-foreground",
												children: "—"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2 text-xs text-muted-foreground",
											children: r.last_login_at ? new Date(r.last_login_at).toLocaleString() : "—"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2 text-right",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: r.id === user.id || r.role === "admin" ? "ghost" : "outline",
												disabled: r.id === user.id || r.role === "admin" || busy === r.id,
												onClick: async () => {
													setBusy(r.id);
													try {
														await impersonate(r.id);
														toast.success(`Now viewing as ${r.email}`);
													} catch (e) {
														toast.error(e instanceof Error ? e.message : "Impersonation failed");
													} finally {
														setBusy(null);
													}
												},
												children: busy === r.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRoundCog, { className: "mr-1 h-3.5 w-3.5" }), "Impersonate"] })
											})
										})
									]
								}, r.id)) })]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "audit",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditPanel, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: "settings",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSettingsPanel, {})
			})
		]
	});
}
function AppSettingsPanel() {
	const [s, setS] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [secrets, setSecrets] = (0, import_react.useState)({
		google: "",
		facebook: "",
		x: ""
	});
	(0, import_react.useEffect)(() => {
		backendApi.getAdminSettings().then(setS).catch((e) => toast.error(e instanceof Error ? e.message : "Load failed"));
	}, []);
	if (!s) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
		className: "glass-strong p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto h-5 w-5 animate-spin text-muted-foreground" })
	});
	async function save() {
		setBusy(true);
		try {
			const patch = {
				branding: s.branding,
				features: s.features,
				oauth: {
					google: {
						client_id: s.oauth.google.client_id,
						redirect_uri: s.oauth.google.redirect_uri,
						...secrets.google ? { client_secret: secrets.google } : {}
					},
					facebook: {
						client_id: s.oauth.facebook.client_id,
						redirect_uri: s.oauth.facebook.redirect_uri,
						...secrets.facebook ? { client_secret: secrets.facebook } : {}
					},
					x: {
						client_id: s.oauth.x.client_id,
						redirect_uri: s.oauth.x.redirect_uri,
						...secrets.x ? { client_secret: secrets.x } : {}
					}
				}
			};
			const next = await backendApi.saveAdminSettings(patch);
			setS(next);
			setSecrets({
				google: "",
				facebook: "",
				x: ""
			});
			toast.success("Settings saved — reload to apply branding");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Save failed");
		} finally {
			setBusy(false);
		}
	}
	const updateBranding = (k, v) => setS({
		...s,
		branding: {
			...s.branding,
			[k]: v
		}
	});
	const updateFeature = (k, v) => setS({
		...s,
		features: {
			...s.features,
			[k]: v
		}
	});
	const updateOAuth = (p, k, v) => setS({
		...s,
		oauth: {
			...s.oauth,
			[p]: {
				...s.oauth[p],
				[k]: v
			}
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-semibold",
						children: "Branding"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-xs text-muted-foreground",
						children: "Applied globally on next load."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "App title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: s.branding.app_title,
									onChange: (e) => updateBranding("app_title", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Meta description" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: s.branding.app_description,
									onChange: (e) => updateBranding("app_description", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Logo URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: s.branding.logo_url,
									onChange: (e) => updateBranding("logo_url", e.target.value),
									placeholder: "https://…/logo.png"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Favicon URL" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: s.branding.favicon_url,
									onChange: (e) => updateBranding("favicon_url", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Primary color" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "color",
										value: s.branding.primary_color,
										onChange: (e) => updateBranding("primary_color", e.target.value),
										className: "h-10 w-14 p-1"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: s.branding.primary_color,
										onChange: (e) => updateBranding("primary_color", e.target.value)
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Accent color" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "color",
										value: s.branding.accent_color,
										onChange: (e) => updateBranding("accent_color", e.target.value),
										className: "h-10 w-14 p-1"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: s.branding.accent_color,
										onChange: (e) => updateBranding("accent_color", e.target.value)
									})]
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-semibold",
						children: "Feature toggles"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-xs text-muted-foreground",
						children: "Master switches for auth providers and app features."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
								label: "Allow new user registration",
								checked: s.features.registration_enabled,
								onChange: (v) => updateFeature("registration_enabled", v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
								label: "Auto-approve trade signals (skip manual review)",
								checked: s.features.auto_approve_trades,
								onChange: (v) => updateFeature("auto_approve_trades", v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
								label: "Google login",
								checked: s.features.google_login_enabled,
								onChange: (v) => updateFeature("google_login_enabled", v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
								label: "Facebook login",
								checked: s.features.facebook_login_enabled,
								onChange: (v) => updateFeature("facebook_login_enabled", v)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
								label: "X (Twitter) login",
								checked: s.features.x_login_enabled,
								onChange: (v) => updateFeature("x_login_enabled", v)
							})
						]
					})
				]
			}),
			[
				"google",
				"facebook",
				"x"
			].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "glass-strong p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "font-display text-base font-semibold capitalize",
						children: [p === "x" ? "X (Twitter)" : p, " OAuth"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-xs text-muted-foreground",
						children: "Add the credentials from the provider's developer console. Redirect URI must match exactly."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Client ID" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: s.oauth[p].client_id,
									onChange: (e) => updateOAuth(p, "client_id", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Redirect URI" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: s.oauth[p].redirect_uri,
									onChange: (e) => updateOAuth(p, "redirect_uri", e.target.value),
									placeholder: `https://api.example.com/api/auth/oauth/${p}/callback`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5 md:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, { children: ["Client secret ", s.oauth[p].has_secret && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 text-[10px] uppercase text-emerald-400",
									children: "saved"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "password",
									value: secrets[p],
									onChange: (e) => setSecrets({
										...secrets,
										[p]: e.target.value
									}),
									placeholder: s.oauth[p].has_secret ? "•••••• (leave blank to keep existing)" : "Paste secret"
								})]
							})
						]
					})
				]
			}, p)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: save,
					disabled: busy,
					children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }), "Save all settings"]
				})
			})
		]
	});
}
function ToggleRow({ label, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between rounded-md border border-border/50 bg-background/30 px-3 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			checked,
			onCheckedChange: onChange
		})]
	});
}
function AuditPanel() {
	const [rows, setRows] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [filter, setFilter] = (0, import_react.useState)("");
	async function load() {
		setError(null);
		try {
			setRows(await backendApi.listAudit({ limit: 300 }));
		} catch (e) {
			setError(e instanceof Error ? e.message : "Failed to load audit log");
		}
	}
	(0, import_react.useEffect)(() => {
		load();
	}, []);
	const filtered = (rows ?? []).filter((r) => {
		if (!filter.trim()) return true;
		const q = filter.toLowerCase();
		return r.action.toLowerCase().includes(q) || (r.actor_email ?? "").toLowerCase().includes(q) || (r.subject_email ?? "").toLowerCase().includes(q);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "glass-strong p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-base font-semibold",
					children: "Audit trail"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Every impersonation session and trade modification, in order."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: filter,
						onChange: (e) => setFilter(e.target.value),
						placeholder: "Filter by action or email…",
						className: "h-9 w-64 rounded-md border border-border/60 bg-transparent px-3 text-sm outline-none focus:border-primary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: load,
						children: "Refresh"
					})]
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-3 rounded-md border border-destructive/40 bg-destructive/10 p-2 text-xs text-destructive",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-xs uppercase text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "When"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "Actor"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "Subject"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "Action"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "Details"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: 5,
						className: "py-6 text-center text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto h-4 w-4 animate-spin" })
					}) }) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						colSpan: 5,
						className: "py-6 text-center text-muted-foreground",
						children: "No matching entries."
					}) }) : filtered.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-border/60 align-top",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 whitespace-nowrap text-xs text-muted-foreground",
								children: new Date(r.ts).toLocaleString()
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "py-2",
								children: [r.actor_email ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "—"
								}), r.impersonating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-2 rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] uppercase text-amber-300",
									children: "impersonating"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2",
								children: r.subject_email ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "—"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "rounded bg-muted/40 px-1.5 py-0.5 text-[11px]",
									children: r.action
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "py-2 text-xs text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
									className: "whitespace-pre-wrap break-all",
									children: JSON.stringify(r.meta)
								})
							})
						]
					}, r.id)) })]
				})
			})
		]
	});
}
//#endregion
export { AdminPage as component };
