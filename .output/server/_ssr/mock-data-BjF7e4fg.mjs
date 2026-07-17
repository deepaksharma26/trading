//#region node_modules/.nitro/vite/services/ssr/assets/mock-data-BjF7e4fg.js
(/* @__PURE__ */ new Date(Date.now() - 42 * 6e4)).toISOString(), (/* @__PURE__ */ new Date(Date.now() - 22 * 6e4)).toISOString(), (/* @__PURE__ */ new Date(Date.now() - 8 * 6e4)).toISOString();
function fmtUsd(n, digits = 2) {
	if (n == null || !Number.isFinite(n)) return "—";
	return n.toLocaleString("en-US", {
		style: "currency",
		currency: "USD",
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
}
function fmtNum(n, digits = 2) {
	if (n == null || !Number.isFinite(n)) return "—";
	return n.toLocaleString("en-US", {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});
}
function fmtCompact(n) {
	if (n == null || !Number.isFinite(n)) return "—";
	return Intl.NumberFormat("en", {
		notation: "compact",
		maximumFractionDigits: 2
	}).format(n);
}
//#endregion
export { fmtNum as n, fmtUsd as r, fmtCompact as t };
