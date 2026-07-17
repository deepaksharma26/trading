//#region node_modules/.nitro/vite/services/ssr/assets/auto-exit-log-BQTLxyvi.js
var STORAGE_KEY = "auto-exit-activity-log:v1";
var MAX_ENTRIES = 500;
var listeners = /* @__PURE__ */ new Set();
function safeRead() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function safeWrite(entries) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
	} catch {}
}
function appendAutoExitLog(entry) {
	const full = {
		id: typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
		ts: entry.ts ?? Date.now(),
		...entry
	};
	const next = [full, ...safeRead()].slice(0, MAX_ENTRIES);
	safeWrite(next);
	listeners.forEach((l) => {
		try {
			l(next);
		} catch {}
	});
	return full;
}
function clearAutoExitLog() {
	safeWrite([]);
	listeners.forEach((l) => l([]));
}
function subscribeAutoExitLog(listener) {
	listeners.add(listener);
	listener(safeRead());
	return () => {
		listeners.delete(listener);
	};
}
function autoExitLogToCsv(entries) {
	const headers = [
		"timestamp",
		"kind",
		"symbol",
		"position_id",
		"position_side",
		"entry_price",
		"mark_price",
		"signal_id",
		"signal_side",
		"signal_confidence",
		"reverse_min_confidence",
		"peak_price",
		"profit_pct",
		"trailing_activate_pct",
		"trailing_distance_pct",
		"previous_sl",
		"new_sl",
		"order_id",
		"order_status",
		"error",
		"note"
	];
	const rows = entries.map((e) => [
		new Date(e.ts).toISOString(),
		e.kind,
		e.symbol,
		e.positionId,
		e.positionSide,
		e.entryPrice,
		e.markPrice,
		e.signalId ?? "",
		e.signalSide ?? "",
		e.signalConfidence ?? "",
		e.reverseMinConfidence ?? "",
		e.peakPrice ?? "",
		e.profitPct ?? "",
		e.trailingActivatePct ?? "",
		e.trailingDistancePct ?? "",
		e.previousSl ?? "",
		e.newSl ?? "",
		e.orderId ?? "",
		e.orderStatus ?? "",
		e.error ? `"${String(e.error).replace(/"/g, "\"\"")}"` : "",
		e.note ? `"${String(e.note).replace(/"/g, "\"\"")}"` : ""
	]);
	return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}
//#endregion
export { subscribeAutoExitLog as i, autoExitLogToCsv as n, clearAutoExitLog as r, appendAutoExitLog as t };
