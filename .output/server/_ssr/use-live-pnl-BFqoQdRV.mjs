import { i as __toESM } from "../_runtime.mjs";
import { n as backendApi } from "./backend-client-BPfsMkWj.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as useDeltaTickers } from "./use-delta-tickers-hvIFIINY.mjs";
import { t as useBackendStream } from "./use-backend-stream-Dr5Vfi2E.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-live-pnl-BFqoQdRV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
function startOfTodayIso() {
	const d = /* @__PURE__ */ new Date();
	d.setHours(0, 0, 0, 0);
	return d.toISOString();
}
function realizedPnlFor(item) {
	const raw = item;
	const entry = Number(item.entry_price) || 0;
	const size = Number(raw.order_size_value ?? raw.size ?? 0) || 0;
	const leverage = Number(raw.leverage ?? 1) || 1;
	if (!entry || !size) return 0;
	const dir = item.position_side === "LONG" ? 1 : -1;
	let exit = null;
	if (item.resolved_outcome === "target_hit") exit = Number(item.take_profit);
	else if (item.resolved_outcome === "stop_hit") exit = Number(item.stop_loss);
	if (exit == null || !Number.isFinite(exit) || !exit) return 0;
	return (exit - entry) / entry * dir * leverage * size;
}
function useLivePnl() {
	const { positions, connection } = useBackendStream();
	const { tickers } = useDeltaTickers((0, import_react.useMemo)(() => Array.from(new Set(positions.map((p) => p.coin_symbol).filter(Boolean))), [positions]));
	const enriched = (0, import_react.useMemo)(() => {
		return positions.map((p) => {
			const anyP = p;
			const t = tickers[p.coin_symbol];
			const px = t ? [
				t.price,
				t.mark_price,
				t.last_price
			].find((v) => Number.isFinite(v)) : void 0;
			if (!Number.isFinite(px)) return p;
			const dir = p.position_side === "LONG" ? 1 : -1;
			const entry = Number(p.entry_price) || 0;
			const leverage = Number(p.leverage) || 1;
			const size = Number(p.size ?? anyP.order_size_value ?? anyP.filled_size ?? 0) || 0;
			const pnl_pct = entry ? (px - entry) / entry * 100 * dir * leverage : 0;
			const pnl = pnl_pct / 100 * size;
			const opened_at = p.opened_at ?? anyP.timestamp ?? p.opened_at;
			return {
				...p,
				opened_at,
				current_price: px,
				pnl,
				pnl_pct
			};
		});
	}, [positions, tickers]);
	const currentPnl = enriched.reduce((s, t) => s + (Number.isFinite(t.pnl) ? t.pnl : 0), 0);
	const { data: historyToday } = useQuery({
		queryKey: ["signals-history-today"],
		queryFn: () => backendApi.listSignalHistory({
			from: startOfTodayIso(),
			limit: 200,
			page: 1,
			sort: "created_at",
			dir: "desc"
		}),
		refetchInterval: 3e4,
		staleTime: 15e3,
		retry: false
	});
	const realizedDayPnl = (0, import_react.useMemo)(() => {
		return (historyToday?.items ?? []).reduce((s, it) => {
			if (it.resolved_outcome === "target_hit" || it.resolved_outcome === "stop_hit") return s + realizedPnlFor(it);
			return s;
		}, 0);
	}, [historyToday]);
	return {
		positions: enriched,
		currentPnl,
		dayPnl: realizedDayPnl + (0, import_react.useMemo)(() => {
			const start = /* @__PURE__ */ new Date();
			start.setHours(0, 0, 0, 0);
			const cutoff = start.getTime();
			return enriched.reduce((s, t) => {
				const opened = t.opened_at ? Date.parse(t.opened_at) : NaN;
				if (Number.isFinite(opened) && opened >= cutoff && Number.isFinite(t.pnl)) return s + t.pnl;
				return s;
			}, 0);
		}, [enriched]),
		realizedDayPnl,
		openCount: enriched.length,
		connected: connection.state === "open"
	};
}
//#endregion
export { useLivePnl as t };
