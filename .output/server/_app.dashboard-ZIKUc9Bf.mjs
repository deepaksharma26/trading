import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app.dashboard-ZIKUc9Bf.js
var import_jsx_runtime = require_jsx_runtime();
function DashboardError({ error, reset }) {
	if (typeof console !== "undefined") console.error("Dashboard crashed:", error);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl p-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-semibold text-foreground",
				children: "Dashboard failed to load"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground break-words",
				children: error?.message ?? "Unknown error"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex justify-center gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						try {
							reset();
						} catch {}
						if (typeof window !== "undefined") window.location.reload();
					},
					className: "rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-sm text-primary hover:bg-primary/20",
					children: "Reload page"
				})
			})
		]
	});
}
//#endregion
export { DashboardError as errorComponent };
