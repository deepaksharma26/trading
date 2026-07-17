import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/trade-approval-BlLe5SYA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var KEY = "delta.trade_approval_mode";
var THRESHOLD_KEY = "delta.trade_threshold";
var DEFAULT_TRADE_THRESHOLD = .6;
function getApprovalMode() {
	if (typeof window === "undefined") return "manual";
	return localStorage.getItem(KEY) || "manual";
}
function setApprovalMode(mode) {
	localStorage.setItem(KEY, mode);
	window.dispatchEvent(new CustomEvent("delta:approval-mode", { detail: mode }));
}
function useApprovalMode() {
	const [mode, setMode] = (0, import_react.useState)("manual");
	(0, import_react.useEffect)(() => {
		setMode(getApprovalMode());
		const onChange = (e) => setMode(e.detail);
		const onStorage = (e) => {
			if (e.key === KEY && e.newValue) setMode(e.newValue);
		};
		window.addEventListener("delta:approval-mode", onChange);
		window.addEventListener("storage", onStorage);
		return () => {
			window.removeEventListener("delta:approval-mode", onChange);
			window.removeEventListener("storage", onStorage);
		};
	}, []);
	return [mode, (m) => {
		setApprovalMode(m);
		setMode(m);
	}];
}
function readThreshold() {
	if (typeof window === "undefined") return DEFAULT_TRADE_THRESHOLD;
	const raw = Number(localStorage.getItem(THRESHOLD_KEY));
	return Number.isFinite(raw) && raw > 0 && raw <= 1 ? raw : DEFAULT_TRADE_THRESHOLD;
}
function setTradeThreshold(v) {
	const clamped = Math.min(.99, Math.max(.3, v));
	localStorage.setItem(THRESHOLD_KEY, String(clamped));
	window.dispatchEvent(new CustomEvent("delta:trade-threshold", { detail: clamped }));
}
function useTradeThreshold() {
	const [v, setV] = (0, import_react.useState)(DEFAULT_TRADE_THRESHOLD);
	(0, import_react.useEffect)(() => {
		setV(readThreshold());
		const onChange = (e) => setV(e.detail);
		const onStorage = (e) => {
			if (e.key === THRESHOLD_KEY) setV(readThreshold());
		};
		window.addEventListener("delta:trade-threshold", onChange);
		window.addEventListener("storage", onStorage);
		return () => {
			window.removeEventListener("delta:trade-threshold", onChange);
			window.removeEventListener("storage", onStorage);
		};
	}, []);
	return [v, (n) => {
		setTradeThreshold(n);
		setV(Math.min(.99, Math.max(.3, n)));
	}];
}
//#endregion
export { useApprovalMode as n, useTradeThreshold as r, getApprovalMode as t };
