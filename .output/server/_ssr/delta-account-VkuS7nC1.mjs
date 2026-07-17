import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Root } from "../_libs/radix-ui__react-separator.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/delta-account-VkuS7nC1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Separator = import_react.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	decorative,
	orientation,
	className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className),
	...props
}));
Separator.displayName = Root.displayName;
var KEY = "delta.auto_exit_settings";
var DEFAULT_AUTO_EXIT = {
	reverseExit: true,
	reverseMinConfidence: .65,
	trailingSl: true,
	trailingDistancePct: 1.5,
	trailingActivatePct: .6
};
function getAutoExit() {
	if (typeof window === "undefined") return DEFAULT_AUTO_EXIT;
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return DEFAULT_AUTO_EXIT;
		return {
			...DEFAULT_AUTO_EXIT,
			...JSON.parse(raw)
		};
	} catch {
		return DEFAULT_AUTO_EXIT;
	}
}
function setAutoExit(s) {
	localStorage.setItem(KEY, JSON.stringify(s));
	window.dispatchEvent(new CustomEvent("delta:auto-exit", { detail: s }));
}
function useAutoExit() {
	const [state, setState] = (0, import_react.useState)(DEFAULT_AUTO_EXIT);
	(0, import_react.useEffect)(() => {
		setState(getAutoExit());
		const onChange = (e) => setState(e.detail);
		const onStorage = (e) => {
			if (e.key === KEY) setState(getAutoExit());
		};
		window.addEventListener("delta:auto-exit", onChange);
		window.addEventListener("storage", onStorage);
		return () => {
			window.removeEventListener("delta:auto-exit", onChange);
			window.removeEventListener("storage", onStorage);
		};
	}, []);
	return [state, (patch) => {
		const next = {
			...state,
			...patch
		};
		setAutoExit(next);
		setState(next);
	}];
}
var CREDS_KEY = "delta-terminal-creds";
function loadCreds() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(CREDS_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function saveCreds(c) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(CREDS_KEY, JSON.stringify(c));
	window.dispatchEvent(new Event("delta-creds-changed"));
}
function clearCreds() {
	if (typeof window === "undefined") return;
	window.localStorage.removeItem(CREDS_KEY);
	window.dispatchEvent(new Event("delta-creds-changed"));
}
async function fetchDeltaAccount(creds) {
	return await (await fetch("/api/delta/account", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(creds)
	})).json();
}
//#endregion
export { loadCreds as a, getAutoExit as i, clearCreds as n, saveCreds as o, fetchDeltaAccount as r, useAutoExit as s, Separator as t };
