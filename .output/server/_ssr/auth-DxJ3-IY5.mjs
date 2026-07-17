import { i as __toESM } from "../_runtime.mjs";
import { t as API_BASE_URL } from "./backend-client-BPfsMkWj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-DxJ3-IY5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function displayName(u) {
	if (!u) return "";
	return `${u.first_name ?? ""} ${u.last_name ?? ""}`.trim() || u.email;
}
var TOKEN_KEY = "delta-terminal-token";
var USER_KEY = "delta-terminal-user";
var ADMIN_TOKEN_KEY = "delta-terminal-admin-token";
function getToken() {
	return typeof window !== "undefined" ? window.localStorage.getItem(TOKEN_KEY) : null;
}
function setToken(t) {
	if (typeof window === "undefined") return;
	if (t) window.localStorage.setItem(TOKEN_KEY, t);
	else window.localStorage.removeItem(TOKEN_KEY);
	window.dispatchEvent(new Event("delta-auth-changed"));
}
function readUser() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(USER_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function writeUser(u) {
	if (typeof window === "undefined") return;
	if (u) window.localStorage.setItem(USER_KEY, JSON.stringify(u));
	else window.localStorage.removeItem(USER_KEY);
}
async function api(path, init = {}, token) {
	const t = token ?? getToken();
	const res = await fetch(`${API_BASE_URL}${path}`, {
		...init,
		headers: {
			"Content-Type": "application/json",
			...t ? { Authorization: `Bearer ${t}` } : {},
			...init.headers ?? {}
		}
	});
	const body = await res.json().catch(() => ({}));
	if (!res.ok) throw new Error(body.error ?? `${res.status}`);
	return body;
}
var authApi = {
	register(email, password, firstName, lastName) {
		return api("/auth/register", {
			method: "POST",
			body: JSON.stringify({
				email,
				password,
				first_name: firstName,
				last_name: lastName
			})
		});
	},
	login(email, password) {
		return api("/auth/login", {
			method: "POST",
			body: JSON.stringify({
				email,
				password
			})
		});
	},
	me(token) {
		return api("/auth/me", { method: "GET" }, token);
	},
	listUsers() {
		return api("/admin/users");
	},
	impersonate(userId) {
		return api(`/admin/impersonate/${userId}`, { method: "POST" });
	}
};
var Ctx = (0, import_react.createContext)(null);
function AuthProvider({ children }) {
	const BYPASS_USER = {
		id: "dev-admin",
		email: "ds75279@gmail.com",
		first_name: "Deepak",
		last_name: "Sharma",
		role: "admin",
		impersonating: null
	};
	if (typeof window !== "undefined") {
		const existing = readUser();
		if (!getToken() && !existing) {
			writeUser(BYPASS_USER);
			window.localStorage.setItem(TOKEN_KEY, "dev-bypass-token");
		} else if (existing && existing.email === BYPASS_USER.email && (!existing.first_name || !existing.last_name)) writeUser({
			...existing,
			first_name: BYPASS_USER.first_name,
			last_name: BYPASS_USER.last_name
		});
	}
	const [user, setUser] = (0, import_react.useState)(readUser() ?? BYPASS_USER);
	const [loading, setLoading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let alive = true;
		const tok = getToken();
		if (!tok || tok === "dev-bypass-token") {
			setLoading(false);
			return;
		}
		authApi.me().then((u) => {
			if (!alive) return;
			writeUser(u);
			setUser(u);
		}).catch(() => {
			setToken(null);
			writeUser(null);
			setUser(null);
		}).finally(() => alive && setLoading(false));
		return () => {
			alive = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onChange = () => setUser(readUser());
		window.addEventListener("delta-auth-changed", onChange);
		return () => window.removeEventListener("delta-auth-changed", onChange);
	}, []);
	const ctx = {
		user,
		loading,
		async signIn(email, password) {
			const { token, user: u } = await authApi.login(email, password);
			setToken(token);
			writeUser(u);
			setUser(u);
		},
		async signUp(email, password, firstName, lastName) {
			const { token, user: u } = await authApi.register(email, password, firstName, lastName);
			setToken(token);
			writeUser(u);
			setUser(u);
		},
		signOut() {
			setToken(null);
			writeUser(null);
			window.localStorage.removeItem(ADMIN_TOKEN_KEY);
			setUser(null);
		},
		async impersonate(userId) {
			const adminToken = getToken();
			if (!adminToken) throw new Error("Not signed in");
			const { token } = await authApi.impersonate(userId);
			window.localStorage.setItem(ADMIN_TOKEN_KEY, adminToken);
			setToken(token);
			const me = await authApi.me(token);
			writeUser(me);
			setUser(me);
		},
		stopImpersonation() {
			const adminToken = window.localStorage.getItem(ADMIN_TOKEN_KEY);
			if (!adminToken) return;
			window.localStorage.removeItem(ADMIN_TOKEN_KEY);
			setToken(adminToken);
			authApi.me(adminToken).then((u) => {
				writeUser(u);
				setUser(u);
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: ctx,
		children
	});
}
function useAuth() {
	const c = (0, import_react.useContext)(Ctx);
	if (!c) throw new Error("useAuth outside AuthProvider");
	return c;
}
//#endregion
export { useAuth as i, authApi as n, displayName as r, AuthProvider as t };
