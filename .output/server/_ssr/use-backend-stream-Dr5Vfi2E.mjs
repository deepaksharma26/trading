import { i as __toESM } from "../_runtime.mjs";
import { n as backendApi, r as getBackendWs } from "./backend-client-BPfsMkWj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-backend-stream-Dr5Vfi2E.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function normalizeId(row) {
	if (!row) return row;
	if (row._id) return row;
	if (row.id) return {
		...row,
		_id: row.id
	};
	return row;
}
/**
* Subscribes to the backend private stream and keeps positions, pending
* signals, and account details in sync via WS events, seeded from REST on
* mount and re-seeded automatically whenever the WebSocket transitions back
* to "open" after a disconnect (state recovery).
*/
function useBackendStream() {
	const [positions, setPositions] = (0, import_react.useState)([]);
	const [signals, setSignals] = (0, import_react.useState)([]);
	const [account, setAccount] = (0, import_react.useState)(null);
	const [connection, setConnection] = (0, import_react.useState)({
		state: "idle",
		attempt: 0
	});
	const [seedError, setSeedError] = (0, import_react.useState)(null);
	const hasOpenedRef = (0, import_react.useRef)(false);
	const cancelledRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		cancelledRef.current = false;
		const seed = () => {
			Promise.allSettled([
				backendApi.listPositions(),
				backendApi.listSignals(),
				backendApi.testDeltaCredentials()
			]).then(([p, s, a]) => {
				if (cancelledRef.current) return;
				if (p.status === "fulfilled") setPositions(p.value.map((row) => normalizeId(row)));
				if (s.status === "fulfilled") setSignals(s.value.map((row) => normalizeId(row)));
				if (a.status === "fulfilled") setAccount(a.value);
				const anyErr = [
					p,
					s,
					a
				].find((r) => r.status === "rejected");
				if (anyErr) setSeedError(String(anyErr.reason));
				else setSeedError(null);
			}).catch((e) => setSeedError(String(e)));
		};
		seed();
		const ws = getBackendWs();
		const offState = ws.onState((s) => {
			setConnection(s);
			if (s.state === "open") {
				if (hasOpenedRef.current) seed();
				hasOpenedRef.current = true;
			}
		});
		const offEvt = ws.onEvent((e) => {
			switch (e.type) {
				case "position.update": {
					const incoming = normalizeId(e.position);
					setPositions((prev) => {
						const idx = prev.findIndex((p) => p._id === incoming._id);
						if (idx === -1) return [...prev, incoming];
						const next = prev.slice();
						next[idx] = {
							...prev[idx],
							...incoming
						};
						return next;
					});
					break;
				}
				case "position.close":
					setPositions((prev) => prev.filter((p) => p._id !== e.position_id));
					break;
				case "order.update":
					setPositions((prev) => prev.map((p) => p._id === e.position_id ? {
						...p,
						order_status: e.status,
						fill_price: e.fill_price ?? p.fill_price,
						filled_size: e.filled_size ?? p.filled_size
					} : p));
					break;
				case "signal.new": {
					const incoming = normalizeId(e.signal);
					setSignals((prev) => prev.some((s) => s._id === incoming._id) ? prev : [incoming, ...prev]);
					break;
				}
				case "signal.expired":
					setSignals((prev) => prev.filter((s) => s._id !== e.signal_id));
					break;
				case "account.update":
					setAccount(e.account);
					break;
			}
		});
		ws.start();
		return () => {
			cancelledRef.current = true;
			offState();
			offEvt();
		};
	}, []);
	return {
		positions,
		setPositions,
		signals,
		setSignals,
		account,
		setAccount,
		connection,
		seedError
	};
}
//#endregion
export { useBackendStream as t };
