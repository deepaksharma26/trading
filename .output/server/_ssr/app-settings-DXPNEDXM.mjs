import { i as __toESM } from "../_runtime.mjs";
import { t as API_BASE_URL } from "./backend-client-BPfsMkWj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/app-settings-DXPNEDXM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK = {
	branding: {
		app_title: "Delta Terminal",
		app_description: "Production-grade real-time trading terminal.",
		logo_url: "",
		favicon_url: "/favicon.ico",
		primary_color: "#7c3aed",
		accent_color: "#22d3ee"
	},
	features: {
		registration_enabled: true,
		auto_approve_trades: false,
		google_login_enabled: false,
		facebook_login_enabled: false,
		x_login_enabled: false
	},
	oauth: {
		google: {
			client_id: "",
			configured: false
		},
		facebook: {
			client_id: "",
			configured: false
		},
		x: {
			client_id: "",
			configured: false
		}
	}
};
var Ctx = (0, import_react.createContext)(FALLBACK);
function hexToHsl(hex) {
	const m = hex.match(/^#?([0-9a-f]{6})$/i);
	if (!m) return null;
	const n = parseInt(m[1], 16);
	const r = (n >> 16 & 255) / 255;
	const g = (n >> 8 & 255) / 255;
	const b = (n & 255) / 255;
	const max = Math.max(r, g, b), min = Math.min(r, g, b);
	const l = (max + min) / 2;
	let h = 0, s = 0;
	if (max !== min) {
		const d = max - min;
		s = l > .5 ? d / (2 - max - min) : d / (max + min);
		switch (max) {
			case r:
				h = (g - b) / d + (g < b ? 6 : 0);
				break;
			case g:
				h = (b - r) / d + 2;
				break;
			case b:
				h = (r - g) / d + 4;
				break;
		}
		h /= 6;
	}
	return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}
function applyBranding(s) {
	if (typeof document === "undefined") return;
	document.title = s.branding.app_title;
	const root = document.documentElement;
	const primary = hexToHsl(s.branding.primary_color);
	const accent = hexToHsl(s.branding.accent_color);
	if (primary) root.style.setProperty("--primary", primary);
	if (accent) root.style.setProperty("--accent", accent);
	if (s.branding.favicon_url) {
		let link = document.querySelector("link[rel~='icon']");
		if (!link) {
			link = document.createElement("link");
			link.rel = "icon";
			document.head.appendChild(link);
		}
		link.href = s.branding.favicon_url;
	}
}
function AppSettingsProvider({ children }) {
	const [settings, setSettings] = (0, import_react.useState)(FALLBACK);
	(0, import_react.useEffect)(() => {
		let alive = true;
		fetch(`${API_BASE_URL}/settings/public`).then((r) => r.ok ? r.json() : null).then((s) => {
			if (!alive || !s) return;
			setSettings(s);
			applyBranding(s);
		}).catch(() => {});
		return () => {
			alive = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: settings,
		children
	});
}
function useAppSettings() {
	return (0, import_react.useContext)(Ctx);
}
//#endregion
export { useAppSettings as n, AppSettingsProvider as t };
