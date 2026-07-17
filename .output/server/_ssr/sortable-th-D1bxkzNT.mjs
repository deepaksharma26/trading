import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { _t as ArrowUp, vt as ArrowUpDown, yt as ArrowDown } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sortable-th-D1bxkzNT.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Plain-<th> sortable header for native tables (Screener, Reports).
* For shadcn <Table> use the SortableTh already defined in
* `src/routes/_app.signals.tsx`.
*/
function SortTh({ label, active, dir, onClick, align = "left", className = "", title }) {
	const alignCls = align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";
	const Icon = active ? dir === "asc" ? ArrowUp : ArrowDown : ArrowUpDown;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
		scope: "col",
		"aria-sort": active ? dir === "asc" ? "ascending" : "descending" : "none",
		className: `${alignCls} px-4 py-3 ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick,
			title: title ?? `Sort by ${label}`,
			className: `inline-flex items-center gap-1 uppercase tracking-wider transition ${active ? "text-primary" : "text-muted-foreground hover:text-foreground"}`,
			children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "h-3 w-3",
				"aria-hidden": true
			})]
		})
	});
}
//#endregion
export { SortTh as t };
