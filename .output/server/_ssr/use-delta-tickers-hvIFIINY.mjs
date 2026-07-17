import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-delta-tickers-hvIFIINY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var DEFAULT_URL = "wss://socket.india.delta.exchange";
var DeltaWsClient = class {
	url;
	ws = null;
	subs = /* @__PURE__ */ new Map();
	listeners = /* @__PURE__ */ new Set();
	stateListeners = /* @__PURE__ */ new Set();
	state = "idle";
	attempt = 0;
	lastMessageAt = null;
	reconnectTimer = null;
	heartbeat = null;
	stopped = false;
	constructor(url = DEFAULT_URL) {
		this.url = url;
	}
	get connectionState() {
		return this.state;
	}
	onTick(fn) {
		this.listeners.add(fn);
		return () => this.listeners.delete(fn);
	}
	onState(fn) {
		this.stateListeners.add(fn);
		fn({
			state: this.state,
			attempt: this.attempt,
			lastMessageAt: this.lastMessageAt
		});
		return () => this.stateListeners.delete(fn);
	}
	subscribe(symbols) {
		const added = [];
		for (const s of symbols) {
			const n = this.subs.get(s) ?? 0;
			this.subs.set(s, n + 1);
			if (n === 0) added.push(s);
		}
		if (added.length && this.state === "open") this.sendSubscribe(added);
		if (this.state === "idle" || this.state === "closed") this.connect();
	}
	unsubscribe(symbols) {
		const removed = [];
		for (const s of symbols) {
			const n = this.subs.get(s) ?? 0;
			if (n <= 1) {
				this.subs.delete(s);
				if (n === 1) removed.push(s);
			} else this.subs.set(s, n - 1);
		}
		if (removed.length && this.state === "open") this.ws?.send(JSON.stringify({
			type: "unsubscribe",
			payload: { channels: [{
				name: "v2/ticker",
				symbols: removed
			}, {
				name: "l1_orderbook",
				symbols: removed
			}] }
		}));
	}
	start() {
		this.stopped = false;
		if (!this.ws) this.connect();
	}
	stop() {
		this.stopped = true;
		if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
		if (this.heartbeat) clearInterval(this.heartbeat);
		this.ws?.close();
		this.ws = null;
		this.setState("closed");
	}
	setState(s) {
		this.state = s;
		this.stateListeners.forEach((l) => l({
			state: s,
			attempt: this.attempt,
			lastMessageAt: this.lastMessageAt
		}));
	}
	connect() {
		if (this.stopped) return;
		this.setState(this.attempt === 0 ? "connecting" : "reconnecting");
		try {
			this.ws = new WebSocket(this.url);
		} catch {
			this.scheduleReconnect();
			return;
		}
		this.ws.addEventListener("open", () => {
			this.attempt = 0;
			this.setState("open");
			if (this.subs.size) this.sendSubscribe([...this.subs.keys()]);
			if (this.heartbeat) clearInterval(this.heartbeat);
			this.heartbeat = window.setInterval(() => {
				try {
					this.ws?.send(JSON.stringify({ type: "ping" }));
				} catch {}
			}, 25e3);
		});
		this.ws.addEventListener("message", (e) => {
			this.lastMessageAt = Date.now();
			let msg;
			try {
				msg = JSON.parse(typeof e.data === "string" ? e.data : "");
			} catch {
				return;
			}
			const symbol = msg.symbol ?? "";
			if (!symbol) return;
			const bid = num(msg.best_bid ?? msg.buy_price);
			const ask = num(msg.best_ask ?? msg.sell_price);
			if (bid != null && ask != null && bid > 0 && ask > 0 && ask >= bid) {
				const mid = (bid + ask) / 2;
				const update = {
					symbol,
					price: mid,
					bid,
					ask,
					spread_bps: (ask - bid) / mid * 1e4,
					mark_price: num(msg.mark_price),
					last_price: num(msg.close ?? msg.last_price),
					timestamp: Date.now(),
					source: "l1"
				};
				this.listeners.forEach((l) => l(update));
				return;
			}
			if (msg.close != null || msg.mark_price != null || msg.spot_price != null) {
				const mark = num(msg.mark_price);
				const last = num(msg.close ?? msg.last_price);
				const price = mark ?? last ?? num(msg.spot_price);
				if (price == null || price <= 0) return;
				const update = {
					symbol,
					price,
					mark_price: mark,
					last_price: last,
					change24h: num(msg.mark_change_24h ?? msg.change_24h),
					volume24h: num(msg.volume ?? msg.turnover),
					timestamp: Date.now(),
					source: mark != null ? "mark" : "ticker"
				};
				this.listeners.forEach((l) => l(update));
			}
		});
		this.ws.addEventListener("close", () => this.scheduleReconnect());
		this.ws.addEventListener("error", () => this.ws?.close());
	}
	sendSubscribe(symbols) {
		this.ws?.send(JSON.stringify({
			type: "subscribe",
			payload: { channels: [{
				name: "v2/ticker",
				symbols
			}, {
				name: "l1_orderbook",
				symbols
			}] }
		}));
	}
	scheduleReconnect() {
		if (this.heartbeat) {
			clearInterval(this.heartbeat);
			this.heartbeat = null;
		}
		if (this.stopped) return;
		this.attempt += 1;
		const base = Math.min(3e4, 500 * 2 ** (this.attempt - 1));
		const delay = base / 2 + Math.random() * base;
		this.setState("reconnecting");
		this.reconnectTimer = window.setTimeout(() => this.connect(), delay);
	}
};
function num(v) {
	if (v == null) return void 0;
	const n = typeof v === "string" ? parseFloat(v) : typeof v === "number" ? v : NaN;
	return Number.isFinite(n) ? n : void 0;
}
var singleton = null;
function getDeltaWs() {
	if (typeof window === "undefined") throw new Error("DeltaWsClient is browser-only");
	if (!singleton) singleton = new DeltaWsClient();
	return singleton;
}
/**
* Subscribes to Delta public tickers for the given symbols and returns a
* `{symbol: TickerState}` map that updates in place. Also exposes the
* connection state so the UI can render a health indicator.
*/
function useDeltaTickers(symbols) {
	const [tickers, setTickers] = (0, import_react.useState)({});
	const [connection, setConnection] = (0, import_react.useState)({
		state: "idle",
		attempt: 0,
		lastMessageAt: null
	});
	const flashTimers = (0, import_react.useRef)({});
	const key = symbols.join(",");
	const lastWsMessageAtRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		let timer = null;
		const wanted = new Set(symbols);
		const endpoints = ["https://api.india.delta.exchange/v2/tickers", "https://api.delta.exchange/v2/tickers"];
		async function pull() {
			for (const url of endpoints) try {
				const r = await fetch(url, { cache: "no-store" });
				if (!r.ok) continue;
				const j = await r.json();
				const list = Array.isArray(j?.result) ? j.result : [];
				if (cancelled || !list.length) return;
				const now = Date.now();
				const wsFresh = now - lastWsMessageAtRef.current < 3e3;
				setTickers((prev) => {
					const next = { ...prev };
					for (const row of list) {
						const symbol = row?.symbol;
						if (!symbol || !wanted.has(symbol)) continue;
						const mark = Number(row.mark_price);
						const last = Number(row.close ?? row.last_price);
						const restPrice = Number.isFinite(mark) ? mark : Number.isFinite(last) ? last : Number(row.spot_price);
						if (!Number.isFinite(restPrice)) continue;
						const open = Number(row.open ?? row.open_price ?? restPrice);
						const change24h = row.change_24h != null ? Number(row.change_24h) : open ? (restPrice - open) / open * 100 : void 0;
						const volume24h = Number(row.volume ?? row.turnover_usd ?? row.turnover ?? 0) || void 0;
						const prevRow = next[symbol];
						const price = wsFresh && prevRow ? prevRow.price : restPrice;
						next[symbol] = {
							...prevRow,
							symbol,
							price,
							mark_price: Number.isFinite(mark) ? mark : prevRow?.mark_price,
							last_price: Number.isFinite(last) ? last : prevRow?.last_price,
							change24h: change24h ?? prevRow?.change24h,
							volume24h: volume24h ?? prevRow?.volume24h,
							flash: prevRow && !wsFresh ? price > prevRow.price ? "up" : price < prevRow.price ? "down" : prevRow.flash : prevRow?.flash,
							lastUpdate: wsFresh && prevRow ? prevRow.lastUpdate : now,
							stale: false,
							source: wsFresh && prevRow ? prevRow.source : "rest"
						};
					}
					return next;
				});
				return;
			} catch {}
		}
		const schedule = () => {
			if (cancelled) return;
			const delay = Date.now() - lastWsMessageAtRef.current < 3e3 ? 3e4 : 5e3;
			timer = window.setTimeout(async () => {
				await pull();
				schedule();
			}, delay);
		};
		pull().then(schedule);
		return () => {
			cancelled = true;
			if (timer) window.clearTimeout(timer);
		};
	}, [key]);
	(0, import_react.useEffect)(() => {
		const iv = window.setInterval(() => {
			const now = Date.now();
			setTickers((prev) => {
				let changed = false;
				const next = { ...prev };
				for (const s in prev) {
					const t = prev[s];
					const isStale = now - t.lastUpdate > 1e4;
					if (Boolean(t.stale) !== isStale) {
						next[s] = {
							...t,
							stale: isStale
						};
						changed = true;
					}
				}
				return changed ? next : prev;
			});
		}, 2e3);
		return () => window.clearInterval(iv);
	}, []);
	(0, import_react.useEffect)(() => {
		const ws = getDeltaWs();
		const pending = {};
		let raf = 0;
		const flush = () => {
			raf = 0;
			const batch = pending;
			for (const k in pending) delete pending[k];
			setTickers((prev) => {
				const next = { ...prev };
				for (const symbol in batch) {
					const u = batch[symbol];
					const previous = next[symbol];
					const flash = previous ? u.price > previous.price ? "up" : u.price < previous.price ? "down" : previous.flash : void 0;
					next[symbol] = {
						...previous,
						symbol: u.symbol,
						price: u.price,
						bid: u.bid ?? previous?.bid,
						ask: u.ask ?? previous?.ask,
						spread_bps: u.spread_bps ?? previous?.spread_bps,
						mark_price: u.mark_price ?? previous?.mark_price,
						last_price: u.last_price ?? previous?.last_price,
						change24h: u.change24h ?? previous?.change24h,
						volume24h: u.volume24h ?? previous?.volume24h,
						flash,
						lastUpdate: u.timestamp,
						stale: false,
						source: u.source
					};
					window.clearTimeout(flashTimers.current[symbol]);
					flashTimers.current[symbol] = window.setTimeout(() => {
						setTickers((p) => p[symbol] ? {
							...p,
							[symbol]: {
								...p[symbol],
								flash: void 0
							}
						} : p);
					}, 600);
				}
				return next;
			});
		};
		const offTick = ws.onTick((u) => {
			lastWsMessageAtRef.current = Date.now();
			pending[u.symbol] = u;
			if (!raf) raf = requestAnimationFrame(flush);
		});
		const offState = ws.onState(setConnection);
		ws.subscribe(symbols);
		return () => {
			if (raf) cancelAnimationFrame(raf);
			for (const s in flashTimers.current) window.clearTimeout(flashTimers.current[s]);
			flashTimers.current = {};
			offTick();
			offState();
			ws.unsubscribe(symbols);
		};
	}, [key]);
	return {
		tickers,
		connection
	};
}
//#endregion
export { useDeltaTickers as t };
