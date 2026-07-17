import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { n as authApi } from "./auth-DxJ3-IY5.mjs";
import { t as Button } from "./button-CGJeNFJt.mjs";
import { I as LoaderCircle, b as ShieldAlert } from "../_libs/lucide-react.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Card } from "./card-BXjpJ96D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/oauth-callback-DsL7Dv1f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function OAuthCallback() {
	const nav = useNavigate();
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const params = new URLSearchParams(window.location.search);
		const token = params.get("token");
		const err = params.get("error");
		if (err) {
			setError(params.get("detail") ? `${err}: ${params.get("detail")}` : err);
			return;
		}
		if (!token) {
			setError("Missing token");
			return;
		}
		window.localStorage.setItem("delta-terminal-token", token);
		authApi.me(token).then((u) => {
			window.localStorage.setItem("delta-terminal-user", JSON.stringify(u));
			window.dispatchEvent(new Event("delta-auth-changed"));
			nav({ to: "/dashboard" });
		}).catch((e) => setError(e instanceof Error ? e.message : "Failed to load account"));
	}, [nav]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "glass-strong w-full max-w-md p-8 text-center",
			children: error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mx-auto mb-3 h-8 w-8 text-destructive" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-lg font-semibold",
					children: "Sign-in failed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground break-all",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4",
					onClick: () => nav({ to: "/login" }),
					children: "Back to sign in"
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto mb-3 h-8 w-8 animate-spin text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-lg font-semibold",
					children: "Completing sign-in…"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "One moment while we set up your session."
				})
			] })
		})
	});
}
//#endregion
export { OAuthCallback as component };
