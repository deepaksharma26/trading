import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-sort-C8DjXofM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* Small hook for client-side sortable tables. Pass a map of sort-key ->
* comparator; the hook tracks the active key + direction and returns a sorted
* copy of the input. Clicking the same key toggles asc/desc; a new key resets
* to desc (typical "most recent / highest first" default).
*/
function useSort(items, sorters, initialKey, initialDir = "desc") {
	const [key, setKey] = (0, import_react.useState)(initialKey);
	const [dir, setDir] = (0, import_react.useState)(initialDir);
	const toggle = (0, import_react.useCallback)((next) => {
		setKey((prev) => {
			if (prev === next) {
				setDir((d) => d === "asc" ? "desc" : "asc");
				return prev;
			}
			setDir("desc");
			return next;
		});
	}, []);
	return {
		sorted: (0, import_react.useMemo)(() => {
			const cmp = sorters[key];
			if (!cmp) return items;
			const arr = [...items].sort(cmp);
			return dir === "desc" ? arr.reverse() : arr;
		}, [
			items,
			sorters,
			key,
			dir
		]),
		key,
		dir,
		toggle,
		setKey,
		setDir
	};
}
/** Ascending comparator for a numeric/date field (null/NaN sort last). */
function byNumber(pick) {
	return (a, b) => {
		const av = pick(a);
		const bv = pick(b);
		return (av == null || Number.isNaN(av) ? Number.POSITIVE_INFINITY : Number(av)) - (bv == null || Number.isNaN(bv) ? Number.POSITIVE_INFINITY : Number(bv));
	};
}
/** Ascending comparator for a string field. */
function byString(pick) {
	return (a, b) => String(pick(a) ?? "").localeCompare(String(pick(b) ?? ""));
}
//#endregion
export { byString as n, useSort as r, byNumber as t };
