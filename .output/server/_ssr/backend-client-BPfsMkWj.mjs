//#region node_modules/.nitro/vite/services/ssr/assets/backend-client-BPfsMkWj.js
var API_BASE_URL = "http://localhost:4000/api";
var WS_URL = API_BASE_URL.replace(/^http/, "ws").replace(/\/api\/?$/, "") + "/ws";
async function req(path, init = {}) {
	const token = typeof window !== "undefined" ? window.localStorage.getItem("delta-terminal-token") : null;
	const res = await fetch(`${API_BASE_URL}${path}`, {
		...init,
		headers: {
			"Content-Type": "application/json",
			...token ? { Authorization: `Bearer ${token}` } : {},
			...init.headers ?? {}
		}
	});
	if (!res.ok) throw new Error(`${res.status} ${await res.text().catch(() => res.statusText)}`);
	return res.status === 204 ? null : await res.json();
}
var backendApi = {
	health() {
		return req("/health", { method: "GET" });
	},
	saveDeltaCredentials(body) {
		return req("/delta/credentials", {
			method: "POST",
			body: JSON.stringify(body)
		});
	},
	testDeltaCredentials() {
		return req("/delta/account", { method: "GET" });
	},
	listPositions() {
		return req("/positions", { method: "GET" });
	},
	listSignals() {
		return req("/signals?status=pending", { method: "GET" });
	},
	approveSignal(id, overrides) {
		return req(`/signals/${id}/approve`, {
			method: "POST",
			body: JSON.stringify(overrides ?? {})
		});
	},
	rejectSignal(id, reason) {
		return req(`/signals/${id}/reject`, {
			method: "POST",
			body: JSON.stringify({ reason })
		});
	},
	closePosition(id) {
		return req(`/positions/${id}/close`, { method: "POST" });
	},
	placeManualTrade(body) {
		return req("/positions/manual", {
			method: "POST",
			body: JSON.stringify(body)
		});
	},
	updatePositionSlTp(id, body) {
		return req(`/positions/${id}/sl-tp`, {
			method: "POST",
			body: JSON.stringify(body)
		});
	},
	listAudit(params = {}) {
		const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v != null).map(([k, v]) => [k, String(v)])).toString();
		return req(`/admin/audit${qs ? `?${qs}` : ""}`, { method: "GET" });
	},
	getAdminSettings() {
		return req("/settings/admin", { method: "GET" });
	},
	saveAdminSettings(body) {
		return req("/settings/admin", {
			method: "POST",
			body: JSON.stringify(body)
		});
	},
	listSignalHistory(params = {}) {
		const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== "").map(([k, v]) => [k, String(v)])).toString();
		return req(`/signals/history${qs ? `?${qs}` : ""}`, { method: "GET" });
	},
	listAlgoStats(params = {}) {
		const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== "").map(([k, v]) => [k, String(v)])).toString();
		return req(`/signals/algo-stats${qs ? `?${qs}` : ""}`, { method: "GET" });
	},
	getLiveTrading() {
		return req("/delta/live-trading", { method: "GET" });
	},
	setLiveTrading(enabled) {
		return req("/delta/live-trading", {
			method: "POST",
			body: JSON.stringify({ enabled })
		});
	}
};
var BackendWs = class BackendWs {
	url;
	ws = null;
	listeners = /* @__PURE__ */ new Set();
	stateListeners = /* @__PURE__ */ new Set();
	state = {
		state: "idle",
		attempt: 0
	};
	timer = null;
	stopped = false;
	heartbeatTimer = null;
	lastPongAt = 0;
	static HEARTBEAT_MS = 25e3;
	static HEARTBEAT_TIMEOUT_MS = 6e4;
	constructor(url = WS_URL) {
		this.url = url;
	}
	onEvent(fn) {
		this.listeners.add(fn);
		return () => this.listeners.delete(fn);
	}
	onState(fn) {
		this.stateListeners.add(fn);
		fn(this.state);
		return () => this.stateListeners.delete(fn);
	}
	start() {
		this.stopped = false;
		if (!this.ws) this.connect();
	}
	stop() {
		this.stopped = true;
		if (this.timer) clearTimeout(this.timer);
		this.clearHeartbeat();
		this.ws?.close();
		this.ws = null;
		this.setState({
			state: "closed",
			attempt: 0
		});
	}
	setState(s) {
		this.state = s;
		this.stateListeners.forEach((l) => l(s));
	}
	clearHeartbeat() {
		if (this.heartbeatTimer) {
			clearInterval(this.heartbeatTimer);
			this.heartbeatTimer = null;
		}
	}
	startHeartbeat() {
		this.clearHeartbeat();
		this.lastPongAt = Date.now();
		this.heartbeatTimer = window.setInterval(() => {
			if (!this.ws || this.ws.readyState !== 1) return;
			if (Date.now() - this.lastPongAt > BackendWs.HEARTBEAT_TIMEOUT_MS) {
				try {
					this.ws.close();
				} catch {}
				return;
			}
			try {
				this.ws.send(JSON.stringify({
					type: "ping",
					ts: Date.now()
				}));
			} catch {}
		}, BackendWs.HEARTBEAT_MS);
	}
	connect() {
		if (this.stopped) return;
		this.setState({
			state: this.state.attempt === 0 ? "connecting" : "reconnecting",
			attempt: this.state.attempt
		});
		const token = typeof window !== "undefined" ? window.localStorage.getItem("delta-terminal-token") : null;
		const url = token ? `${this.url}?token=${encodeURIComponent(token)}` : this.url;
		try {
			this.ws = new WebSocket(url);
		} catch {
			this.scheduleReconnect();
			return;
		}
		this.ws.addEventListener("open", () => {
			this.setState({
				state: "open",
				attempt: 0
			});
			this.startHeartbeat();
		});
		this.ws.addEventListener("message", (e) => {
			try {
				const evt = JSON.parse(typeof e.data === "string" ? e.data : "");
				this.lastPongAt = Date.now();
				if (evt?.type === "pong") return;
				this.listeners.forEach((l) => l(evt));
			} catch {}
		});
		this.ws.addEventListener("close", () => {
			this.clearHeartbeat();
			this.scheduleReconnect();
		});
		this.ws.addEventListener("error", () => this.ws?.close());
	}
	scheduleReconnect() {
		if (this.stopped) return;
		const attempt = this.state.attempt + 1;
		const base = Math.min(3e4, 500 * 2 ** (attempt - 1));
		const delay = base / 2 + Math.random() * base;
		this.setState({
			state: "reconnecting",
			attempt
		});
		this.timer = window.setTimeout(() => this.connect(), delay);
	}
};
var backendSingleton = null;
function getBackendWs() {
	if (typeof window === "undefined") throw new Error("BackendWs is browser-only");
	if (!backendSingleton) backendSingleton = new BackendWs();
	return backendSingleton;
}
//#endregion
export { backendApi as n, getBackendWs as r, API_BASE_URL as t };
