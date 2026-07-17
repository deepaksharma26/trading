import { i as __toESM } from "./_runtime.mjs";
import { n as backendApi } from "./_ssr/backend-client-BPfsMkWj.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { A as Slot, F as require_jsx_runtime, d as DialogClose, f as DialogContent, g as DialogTitle, h as DialogPortal, m as DialogOverlay, p as DialogDescription, u as Dialog } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useAuth, n as authApi, r as displayName } from "./_ssr/auth-DxJ3-IY5.mjs";
import { t as cva } from "./_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { t as Button } from "./_ssr/button-CGJeNFJt.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { t as appendAutoExitLog } from "./_ssr/auto-exit-log-BQTLxyvi.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./_ssr/popover-Cmlz_mk1.mjs";
import { B as LayoutDashboard, F as LogOut, G as History, I as LoaderCircle, M as PanelLeft, O as RefreshCw, at as ChevronsUpDown, b as ShieldAlert, bt as Activity, d as TrendingUp, dt as ChartLine, f as TrendingDown, ft as ChartColumn, it as CircleAlert, mt as Briefcase, n as X, o as Wallet, pt as ChartCandlestick, s as Users, t as Zap, ut as Check, x as Settings, y as ShieldCheck } from "./_libs/lucide-react.mjs";
import { a as CommandItem, i as CommandInput, n as CommandEmpty, o as CommandList, r as CommandGroup, t as Command$1 } from "./_ssr/command-BrmsamRj.mjs";
import { t as useDeltaTickers } from "./_ssr/use-delta-tickers-hvIFIINY.mjs";
import { n as fmtNum } from "./_ssr/mock-data-BjF7e4fg.mjs";
import { n as toast, t as Toaster } from "./_libs/sonner.mjs";
import { c as useAlertWatchSymbols, l as useAlertsEngine } from "./_ssr/alert-rules-D1ADZ9mN.mjs";
import { t as getApprovalMode } from "./_ssr/trade-approval-BlLe5SYA.mjs";
import { t as useLivePnl } from "./_ssr/use-live-pnl-BFqoQdRV.mjs";
import { a as loadCreds, i as getAutoExit, r as fetchDeltaAccount, t as Separator } from "./_ssr/delta-account-VkuS7nC1.mjs";
import { t as Skeleton } from "./_ssr/skeleton-D9W9wFsj.mjs";
import { _ as useNavigate, f as Outlet, g as Link, l as useRouterState } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as Trigger, i as Root3, n as Portal, r as Provider, t as Content2 } from "./_libs/radix-ui__react-tooltip.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_app-DN3Cng09.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
	const [isMobile, setIsMobile] = import_react.useState(void 0);
	import_react.useEffect(() => {
		const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		};
		mql.addEventListener("change", onChange);
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return !!isMobile;
}
var Sheet = Dialog;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var TooltipProvider = Provider;
var Tooltip = Root3;
var TooltipTrigger = Trigger;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	sideOffset,
	className: cn("z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)", className),
	...props
}) }));
TooltipContent.displayName = Content2.displayName;
var SIDEBAR_COOKIE_NAME = "sidebar_state";
var SIDEBAR_COOKIE_MAX_AGE = 3600 * 24 * 7;
var SIDEBAR_WIDTH = "16rem";
var SIDEBAR_WIDTH_MOBILE = "18rem";
var SIDEBAR_WIDTH_ICON = "3rem";
var SIDEBAR_KEYBOARD_SHORTCUT = "b";
var SidebarContext = import_react.createContext(null);
function useSidebar() {
	const context = import_react.useContext(SidebarContext);
	if (!context) throw new Error("useSidebar must be used within a SidebarProvider.");
	return context;
}
var SidebarProvider = import_react.forwardRef(({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }, ref) => {
	const isMobile = useIsMobile();
	const [openMobile, setOpenMobile] = import_react.useState(false);
	const [_open, _setOpen] = import_react.useState(defaultOpen);
	const open = openProp ?? _open;
	const setOpen = import_react.useCallback((value) => {
		const openState = typeof value === "function" ? value(open) : value;
		if (setOpenProp) setOpenProp(openState);
		else _setOpen(openState);
		document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
	}, [setOpenProp, open]);
	const toggleSidebar = import_react.useCallback(() => {
		return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
	}, [
		isMobile,
		setOpen,
		setOpenMobile
	]);
	import_react.useEffect(() => {
		const handleKeyDown = (event) => {
			if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
				event.preventDefault();
				toggleSidebar();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [toggleSidebar]);
	const state = open ? "expanded" : "collapsed";
	const contextValue = import_react.useMemo(() => ({
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		setOpenMobile,
		toggleSidebar
	}), [
		state,
		open,
		setOpen,
		isMobile,
		openMobile,
		setOpenMobile,
		toggleSidebar
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContext.Provider, {
		value: contextValue,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipProvider, {
			delayDuration: 0,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				style: {
					"--sidebar-width": SIDEBAR_WIDTH,
					"--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
					...style
				},
				className: cn("group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar", className),
				ref,
				...props,
				children
			})
		})
	});
});
SidebarProvider.displayName = "SidebarProvider";
var Sidebar = import_react.forwardRef(({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }, ref) => {
	const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
	if (collapsible === "none") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground", className),
		ref,
		...props,
		children
	});
	if (isMobile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: openMobile,
		onOpenChange: setOpenMobile,
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			"data-sidebar": "sidebar",
			"data-mobile": "true",
			className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
			style: { "--sidebar-width": SIDEBAR_WIDTH_MOBILE },
			side,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "sr-only",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: "Sidebar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Displays the mobile sidebar." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-full w-full flex-col",
				children
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		className: "group peer hidden text-sidebar-foreground md:block",
		"data-state": state,
		"data-collapsible": state === "collapsed" ? collapsible : "",
		"data-variant": variant,
		"data-side": side,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", variant === "floating" || variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear md:flex", side === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", variant === "floating" || variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", className),
			...props,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-sidebar": "sidebar",
				className: "flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow",
				children
			})
		})]
	});
});
Sidebar.displayName = "Sidebar";
var SidebarTrigger = import_react.forwardRef(({ className, onClick, ...props }, ref) => {
	const { toggleSidebar } = useSidebar();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		ref,
		"data-sidebar": "trigger",
		variant: "ghost",
		size: "icon",
		className: cn("h-7 w-7", className),
		onClick: (event) => {
			onClick?.(event);
			toggleSidebar();
		},
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelLeft, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Toggle Sidebar"
		})]
	});
});
SidebarTrigger.displayName = "SidebarTrigger";
var SidebarRail = import_react.forwardRef(({ className, ...props }, ref) => {
	const { toggleSidebar } = useSidebar();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref,
		"data-sidebar": "rail",
		"aria-label": "Toggle Sidebar",
		tabIndex: -1,
		onClick: toggleSidebar,
		title: "Toggle Sidebar",
		className: cn("absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex", "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize", "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize", "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar", "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2", "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2", className),
		...props
	});
});
SidebarRail.displayName = "SidebarRail";
var SidebarInset = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		ref,
		className: cn("relative flex w-full flex-1 flex-col bg-background", "md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow", className),
		...props
	});
});
SidebarInset.displayName = "SidebarInset";
var SidebarInput = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
		ref,
		"data-sidebar": "input",
		className: cn("h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring", className),
		...props
	});
});
SidebarInput.displayName = "SidebarInput";
var SidebarHeader = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "header",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
});
SidebarHeader.displayName = "SidebarHeader";
var SidebarFooter = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "footer",
		className: cn("flex flex-col gap-2 p-2", className),
		...props
	});
});
SidebarFooter.displayName = "SidebarFooter";
var SidebarSeparator = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Separator, {
		ref,
		"data-sidebar": "separator",
		className: cn("mx-2 w-auto bg-sidebar-border", className),
		...props
	});
});
SidebarSeparator.displayName = "SidebarSeparator";
var SidebarContent = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "content",
		className: cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", className),
		...props
	});
});
SidebarContent.displayName = "SidebarContent";
var SidebarGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		"data-sidebar": "group",
		className: cn("relative flex w-full min-w-0 flex-col p-2", className),
		...props
	});
});
SidebarGroup.displayName = "SidebarGroup";
var SidebarGroupLabel = import_react.forwardRef(({ className, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "div", {
		ref,
		"data-sidebar": "group-label",
		className: cn("flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", className),
		...props
	});
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";
var SidebarGroupAction = import_react.forwardRef(({ className, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		ref,
		"data-sidebar": "group-action",
		className: cn("absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 after:md:hidden", "group-data-[collapsible=icon]:hidden", className),
		...props
	});
});
SidebarGroupAction.displayName = "SidebarGroupAction";
var SidebarGroupContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	"data-sidebar": "group-content",
	className: cn("w-full text-sm", className),
	...props
}));
SidebarGroupContent.displayName = "SidebarGroupContent";
var SidebarMenu = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	ref,
	"data-sidebar": "menu",
	className: cn("flex w-full min-w-0 flex-col gap-1", className),
	...props
}));
SidebarMenu.displayName = "SidebarMenu";
var SidebarMenuItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
	ref,
	"data-sidebar": "menu-item",
	className: cn("group/menu-item relative", className),
	...props
}));
SidebarMenuItem.displayName = "SidebarMenuItem";
var sidebarMenuButtonVariants = cva("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring cursor-pointer transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]"
		},
		size: {
			default: "h-8 text-sm",
			sm: "h-7 text-xs",
			lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var SidebarMenuButton = import_react.forwardRef(({ asChild = false, isActive = false, variant = "default", size = "default", tooltip, className, ...props }, ref) => {
	const Comp = asChild ? Slot : "button";
	const { isMobile, state } = useSidebar();
	const button = /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, {
		ref,
		"data-sidebar": "menu-button",
		"data-size": size,
		"data-active": isActive,
		className: cn(sidebarMenuButtonVariants({
			variant,
			size
		}), className),
		...props
	});
	if (!tooltip) return button;
	if (typeof tooltip === "string") tooltip = { children: tooltip };
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tooltip, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipTrigger, {
		asChild: true,
		children: button
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TooltipContent, {
		side: "right",
		align: "center",
		hidden: state !== "collapsed" || isMobile,
		...tooltip
	})] });
});
SidebarMenuButton.displayName = "SidebarMenuButton";
var SidebarMenuAction = import_react.forwardRef(({ className, asChild = false, showOnHover = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		ref,
		"data-sidebar": "menu-action",
		className: cn("absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 after:md:hidden", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", showOnHover && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0", className),
		...props
	});
});
SidebarMenuAction.displayName = "SidebarMenuAction";
var SidebarMenuBadge = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	ref,
	"data-sidebar": "menu-badge",
	className: cn("pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground", "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", className),
	...props
}));
SidebarMenuBadge.displayName = "SidebarMenuBadge";
var SidebarMenuSkeleton = import_react.forwardRef(({ className, showIcon = false, ...props }, ref) => {
	const width = import_react.useMemo(() => {
		return `${Math.floor(Math.random() * 40) + 50}%`;
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		"data-sidebar": "menu-skeleton",
		className: cn("flex h-8 items-center gap-2 rounded-md px-2", className),
		...props,
		children: [showIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
			className: "size-4 rounded-md",
			"data-sidebar": "menu-skeleton-icon"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, {
			className: "h-4 max-w-(--skeleton-width) flex-1",
			"data-sidebar": "menu-skeleton-text",
			style: { "--skeleton-width": width }
		})]
	});
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";
var SidebarMenuSub = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
	ref,
	"data-sidebar": "menu-sub",
	className: cn("mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5", "group-data-[collapsible=icon]:hidden", className),
	...props
}));
SidebarMenuSub.displayName = "SidebarMenuSub";
var SidebarMenuSubItem = import_react.forwardRef(({ ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
	ref,
	...props
}));
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";
var SidebarMenuSubButton = import_react.forwardRef(({ asChild = false, size = "md", isActive, className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "a", {
		ref,
		"data-sidebar": "menu-sub-button",
		"data-size": size,
		"data-active": isActive,
		className: cn("flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring cursor-pointer hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground", "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground", size === "sm" && "text-xs", size === "md" && "text-sm", "group-data-[collapsible=icon]:hidden", className),
		...props
	});
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";
/**
* Admin-only header switcher: lists all users and lets the admin impersonate
* any of them from the top bar. Hidden for non-admins and while already
* impersonating (use "Exit impersonation" banner to return first).
*/
function UserSwitcher({ collapsed = false } = {}) {
	const { user, impersonate } = useAuth();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [users, setUsers] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [switching, setSwitching] = (0, import_react.useState)(null);
	const canSwitch = user?.role === "admin" && !user.impersonating;
	(0, import_react.useEffect)(() => {
		if (!open || !canSwitch) return;
		setLoading(true);
		setError(null);
		authApi.listUsers().then((rows) => setUsers(rows)).catch((e) => setError(e instanceof Error ? e.message : "Failed to load users")).finally(() => setLoading(false));
	}, [open, canSwitch]);
	if (!canSwitch) return null;
	async function onPick(row) {
		if (row.id === user?.id) {
			setOpen(false);
			return;
		}
		setSwitching(row.id);
		try {
			await impersonate(row.id);
			toast.success(`Switched to ${row.email}`, { description: "Read-only session · exit from the banner" });
			setOpen(false);
		} catch (e) {
			toast.error("Switch failed", { description: e instanceof Error ? e.message : String(e) });
		} finally {
			setSwitching(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				className: `min-h-9 items-center gap-1.5 border-border bg-secondary/40 px-2 text-xs ${collapsed ? "inline-flex w-9 justify-center px-0" : "inline-flex w-full justify-start"}`,
				"aria-label": "Switch to another user account",
				title: "Switch user",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-3.5 w-3.5 shrink-0" }),
					!collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex-1 truncate text-left",
						children: "Switch user"
					}),
					!collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronsUpDown, { className: "h-3 w-3 opacity-60" })
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
			align: "start",
			side: "right",
			className: "w-[320px] p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Command$1, {
				shouldFilter: true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandInput, { placeholder: "Search email or id…" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandList, { children: [
					loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-center gap-2 p-4 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), " Loading users…"]
					}),
					error && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 text-xs text-destructive",
						children: [error, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-[11px] text-muted-foreground",
							children: "Backend unreachable. Verify the API is running."
						})]
					}),
					!loading && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandEmpty, { children: "No users match." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommandGroup, {
						heading: `${users.length} user${users.length === 1 ? "" : "s"}`,
						children: users.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CommandItem, {
							value: `${u.email} ${u.id}`,
							onSelect: () => onPick(u),
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 flex-1 flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-sm",
									children: u.email
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "truncate font-mono text-[10px] text-muted-foreground",
									children: [
										u.id.slice(0, 8),
										" · ",
										u.role,
										u.delta_linked ? " · delta" : "",
										u.status !== "active" ? ` · ${u.status}` : ""
									]
								})]
							}), switching === u.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : u.id === user?.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-primary" }) : null]
						}, u.id))
					})] })
				] })]
			})
		})]
	});
}
var baseItems = [
	{
		title: "Dashboard",
		url: "/dashboard",
		icon: LayoutDashboard
	},
	{
		title: "Positions",
		url: "/positions",
		icon: Briefcase
	},
	{
		title: "Chart",
		url: "/chart",
		icon: ChartCandlestick
	},
	{
		title: "Screener",
		url: "/screener",
		icon: ChartLine
	},
	{
		title: "Signals",
		url: "/signals",
		icon: History
	},
	{
		title: "Activity",
		url: "/activity",
		icon: Activity
	},
	{
		title: "Settings",
		url: "/settings",
		icon: Settings
	},
	{
		title: "Reports",
		url: "/reports",
		icon: ChartColumn
	}
];
function AppSidebar() {
	const { state } = useSidebar();
	const collapsed = state === "collapsed";
	const path = useRouterState({ select: (r) => r.location.pathname });
	const { user } = useAuth();
	const items = user?.role === "admin" && !user.impersonating ? [...baseItems, {
		title: "Admin",
		url: "/admin",
		icon: ShieldCheck
	}] : baseItems;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sidebar, {
		collapsible: "icon",
		className: "border-r border-sidebar-border",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarHeader, {
				className: "px-3 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-primary text-primary-foreground shadow-lg ring-1 ring-primary/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-5 w-5" })
					}), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "truncate font-display text-sm font-bold tracking-tight",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "gradient-text",
								children: "DELTA TERMINAL"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "truncate text-[10px] uppercase tracking-widest text-muted-foreground",
							children: "Live · Realtime"
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarGroup, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupLabel, { children: "Trading" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarGroupContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenu, { children: items.map((item) => {
				const active = path === item.url;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarMenuButton, {
					asChild: true,
					isActive: active,
					tooltip: item.title,
					className: "relative data-[active=true]:bg-sidebar-accent/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.url,
						className: "flex items-center gap-3",
						children: [
							active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: "absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full gradient-primary"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: `h-4 w-4 shrink-0 ${active ? "text-primary" : ""}` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: item.title
							})
						]
					})
				}) }, item.title);
			}) }) })] }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SidebarFooter, {
				className: "border-t border-sidebar-border p-3 space-y-2",
				children: [user?.role === "admin" && !user.impersonating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserSwitcher, { collapsed }), !collapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative flex h-2 w-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-primary" })]
					}), "WS connected · Delta Exchange"]
				})]
			})
		]
	});
}
/**
* Loads Delta creds from localStorage and calls the signed /api/delta/account
* server route. Auto-refreshes every 30s while creds are present. Emits a
* `delta-creds-changed` window event to re-sync across the tab.
*/
function useDeltaAccount(pollMs = 3e4) {
	const [creds, setCreds] = (0, import_react.useState)(() => loadCreds());
	const [account, setAccount] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const refresh = (0, import_react.useCallback)(async (c) => {
		const use = c ?? loadCreds();
		if (!use) {
			setAccount(null);
			return null;
		}
		setLoading(true);
		try {
			const resp = await fetchDeltaAccount(use);
			setAccount(resp);
			return resp;
		} catch (e) {
			const resp = {
				connected: false,
				error: e instanceof Error ? e.message : String(e)
			};
			setAccount(resp);
			return resp;
		} finally {
			setLoading(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		const onChange = () => {
			const next = loadCreds();
			setCreds(next);
			refresh(next);
		};
		window.addEventListener("delta-creds-changed", onChange);
		refresh(creds);
		const t = window.setInterval(() => refresh(), pollMs);
		return () => {
			window.removeEventListener("delta-creds-changed", onChange);
			window.clearInterval(t);
		};
	}, [pollMs]);
	return {
		creds,
		account,
		loading,
		refresh
	};
}
function WalletBadge() {
	const { creds, account, loading, refresh } = useDeltaAccount();
	const [spinning, setSpinning] = (0, import_react.useState)(false);
	const base = "hidden items-center gap-2 rounded-lg border px-3 py-1.5 text-xs transition sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
	if (!creds) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/settings",
		"aria-label": "Wallet not linked, configure Delta credentials",
		title: "Add your Delta Exchange API key in Settings to see your wallet.",
		className: `${base} border-warning/40 bg-warning/5 text-warning hover:bg-warning/10`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {
				className: "h-3.5 w-3.5",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium",
				children: "Wallet not linked"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden text-muted-foreground md:inline",
				children: "· Configure"
			})
		]
	});
	if (loading && !account) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		"aria-label": "Syncing Delta wallet balance",
		className: `${base} glass border-border/60`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative flex h-2 w-2",
				"aria-hidden": true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-muted-foreground/50 opacity-70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-muted-foreground/60" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {
				className: "h-3.5 w-3.5 text-muted-foreground",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden text-muted-foreground md:inline",
				children: "Wallet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5",
				"aria-hidden": true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-16 animate-pulse rounded bg-muted-foreground/20" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-3 w-8 animate-pulse rounded bg-muted-foreground/10" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Loading balance…"
			})
		]
	});
	if (account && !account.connected) {
		const msg = account.hint ?? account.error ?? "Delta rejected your credentials";
		const onRetry = async (e) => {
			e.preventDefault();
			setSpinning(true);
			try {
				await refresh();
			} finally {
				setSpinning(false);
			}
		};
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "alert",
			className: `${base} border-bear/40 bg-bear/5 text-bear`,
			title: msg,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
					className: "h-3.5 w-3.5",
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: "Auth failed"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "hidden max-w-[10rem] truncate text-muted-foreground md:inline",
					children: ["· ", account.error ?? "check keys"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onRetry,
					"aria-label": "Retry Delta wallet connection",
					className: "ml-1 inline-flex h-5 w-5 items-center justify-center rounded hover:bg-bear/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
						className: `h-3 w-3 ${spinning ? "animate-spin" : ""}`,
						"aria-hidden": true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/settings",
					className: "ml-0.5 underline underline-offset-2 hover:text-bear/80",
					"aria-label": "Open settings to fix Delta credentials",
					children: "Fix"
				})
			]
		});
	}
	const balance = account?.balance;
	const currency = account?.currency ?? "USDT";
	const formatted = typeof balance === "number" ? balance.toLocaleString(void 0, {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}) : "—";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/settings",
		"aria-label": `Delta wallet balance ${formatted} ${currency}${loading ? ", refreshing" : ""}`,
		"aria-live": "polite",
		className: `${base} glass border-bull/30 hover:border-bull/60`,
		title: `Delta wallet · ${account?.email ?? account?.account_id ?? ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative flex h-2 w-2",
				"aria-hidden": true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `absolute inline-flex h-full w-full rounded-full bg-bull opacity-70 ${loading ? "animate-ping" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-bull" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, {
				className: "h-3.5 w-3.5 text-bull",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden text-muted-foreground md:inline",
				children: "Wallet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "num font-semibold",
				children: [
					formatted,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: currency
					})
				]
			})
		]
	});
}
function fmtSigned(n) {
	if (!Number.isFinite(n)) return "0.00";
	return `${n >= 0 ? "+" : ""}${fmtNum(n)}`;
}
function HeaderPnl() {
	const { currentPnl, dayPnl, openCount } = useLivePnl();
	const chip = (label, value, title) => {
		const positive = value >= 0;
		const Icon = positive ? TrendingUp : TrendingDown;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			title,
			className: `hidden items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-semibold tabular-nums md:flex ${positive ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-rose-500/40 bg-rose-500/10 text-rose-300"}`,
			"aria-label": `${label} ${fmtSigned(value)}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "h-3 w-3",
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "uppercase tracking-widest text-[9px] opacity-80",
					children: label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtSigned(value) })
			]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		"aria-live": "polite",
		children: [
			chip("Current PnL", currentPnl, `Unrealized PnL across ${openCount} open position${openCount === 1 ? "" : "s"}`),
			chip("Day PnL", dayPnl, "Unrealized PnL for positions opened today"),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold tabular-nums md:hidden ${currentPnl >= 0 ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-rose-500/40 bg-rose-500/10 text-rose-300"}`,
				"aria-label": `Current PnL ${fmtSigned(currentPnl)}, Day PnL ${fmtSigned(dayPnl)}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: fmtSigned(currentPnl) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: "/"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: dayPnl >= 0 ? "text-emerald-300" : "text-rose-300",
						children: fmtSigned(dayPnl)
					})
				]
			})
		]
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function AlertsRunner() {
	const { tickers } = useDeltaTickers(useAlertWatchSymbols());
	useAlertsEngine(tickers);
	return null;
}
/**
* Global background runner. When Trade Execution Mode = "auto" and the user's
* auto-exit rules are enabled, this loop:
*
*  1. Polls open positions and pending signals every few seconds.
*  2. Closes any position whose direction is contradicted by a fresh
*     opposite-side signal above the confidence threshold (trend reversal).
*  3. Maintains an in-memory high-water-mark of the mark price for each
*     position and ratchets the server-side stop loss upward (long) or
*     downward (short) to stay `trailingDistancePct` behind it — never
*     loosening, only tightening in favour of the trade.
*
* Runs invisibly from the app shell so it keeps working on every route.
*/
var POLL_MS = 5e3;
function directionSign(side) {
	return side === "LONG" ? 1 : -1;
}
async function evaluate(hwm, notified) {
	if (getApprovalMode() !== "auto") return;
	const cfg = getAutoExit();
	if (!cfg.reverseExit && !cfg.trailingSl) return;
	let positions = [];
	let signals = [];
	try {
		[positions, signals] = await Promise.all([backendApi.listPositions(), backendApi.listSignals()]);
	} catch {
		return;
	}
	const openIds = new Set(positions.map((p) => p._id));
	for (const k of Object.keys(hwm)) if (!openIds.has(k)) delete hwm[k];
	for (const p of positions) {
		if (p.order_status && p.order_status !== "FILLED" && p.order_status !== "PARTIALLY_FILLED") continue;
		const mark = p.current_price || p.entry_price;
		if (!mark || !p.entry_price) continue;
		if (cfg.reverseExit) {
			const opposing = signals.find((s) => s.coin_symbol === p.coin_symbol && s.position_side !== p.position_side && (s.confidence ?? 0) >= cfg.reverseMinConfidence);
			if (opposing) {
				const key = `reverse:${p._id}:${opposing._id}`;
				if (!notified.has(key)) {
					notified.add(key);
					const baseLog = {
						symbol: p.coin_symbol,
						positionId: p._id,
						positionSide: p.position_side,
						entryPrice: p.entry_price,
						markPrice: mark,
						signalId: opposing._id,
						signalSide: opposing.position_side,
						signalConfidence: opposing.confidence,
						reverseMinConfidence: cfg.reverseMinConfidence
					};
					try {
						const res = await backendApi.closePosition(p._id);
						appendAutoExitLog({
							...baseLog,
							kind: "reversal_close",
							orderStatus: res?.ok ? "submitted" : "unknown",
							note: `Opposite ${opposing.position_side} signal @ ${(opposing.confidence * 100).toFixed(0)}% ≥ ${(cfg.reverseMinConfidence * 100).toFixed(0)}% threshold`
						});
						toast.warning(`Auto-exit ${p.coin_symbol}`, { description: `Trend reversed (${opposing.position_side} @ ${(opposing.confidence * 100).toFixed(0)}%). Position closed.` });
					} catch (e) {
						const msg = e instanceof Error ? e.message : "close request failed";
						appendAutoExitLog({
							...baseLog,
							kind: "reversal_close_failed",
							error: msg
						});
						toast.error(`Auto-exit failed for ${p.coin_symbol}`, { description: msg });
					}
					continue;
				}
			}
		}
		if (cfg.trailingSl) {
			const sign = directionSign(p.position_side);
			const state = hwm[p._id] ?? {
				peak: mark,
				slPushed: p.stop_loss
			};
			if (sign > 0 ? mark > state.peak : mark < state.peak) state.peak = mark;
			const profitPct = (mark - p.entry_price) / p.entry_price * 100 * sign;
			if (profitPct >= cfg.trailingActivatePct) {
				const distance = p.entry_price * (cfg.trailingDistancePct / 100);
				const proposedSl = state.peak - sign * distance;
				const currentSl = state.slPushed ?? p.stop_loss;
				if ((sign > 0 ? proposedSl > currentSl + 1e-9 : proposedSl < currentSl - 1e-9) && (sign > 0 ? proposedSl < mark : proposedSl > mark)) {
					const decimals = mark < 1 ? 5 : 2;
					const newSl = Number(proposedSl.toFixed(decimals));
					const previousSl = currentSl;
					try {
						const res = await backendApi.updatePositionSlTp(p._id, {
							stop_loss: newSl,
							take_profit: p.take_profit
						});
						state.slPushed = proposedSl;
						appendAutoExitLog({
							kind: "trailing_sl_update",
							symbol: p.coin_symbol,
							positionId: p._id,
							positionSide: p.position_side,
							entryPrice: p.entry_price,
							markPrice: mark,
							peakPrice: state.peak,
							profitPct,
							trailingActivatePct: cfg.trailingActivatePct,
							trailingDistancePct: cfg.trailingDistancePct,
							previousSl,
							newSl,
							orderStatus: res?.ok ? "submitted" : "unknown",
							note: `Peak ${state.peak.toFixed(decimals)} · profit ${profitPct.toFixed(2)}%`
						});
						toast.message(`Trailing SL tightened · ${p.coin_symbol}`, { description: `New SL ${newSl.toFixed(decimals)} (peak ${state.peak.toFixed(decimals)})` });
					} catch (e) {
						appendAutoExitLog({
							kind: "trailing_sl_failed",
							symbol: p.coin_symbol,
							positionId: p._id,
							positionSide: p.position_side,
							entryPrice: p.entry_price,
							markPrice: mark,
							peakPrice: state.peak,
							profitPct,
							trailingActivatePct: cfg.trailingActivatePct,
							trailingDistancePct: cfg.trailingDistancePct,
							previousSl,
							newSl,
							error: e instanceof Error ? e.message : "sl update failed"
						});
					}
				}
			}
			hwm[p._id] = state;
		}
	}
	if (notified.size > 200) {
		const arr = Array.from(notified);
		notified.clear();
		arr.slice(-100).forEach((k) => notified.add(k));
	}
}
function AutoExitRunner() {
	const hwmRef = (0, import_react.useRef)({});
	const notifiedRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		let alive = true;
		const tick = async () => {
			if (!alive) return;
			await evaluate(hwmRef.current, notifiedRef.current);
		};
		tick();
		const id = setInterval(tick, POLL_MS);
		return () => {
			alive = false;
			clearInterval(id);
		};
	}, []);
	return null;
}
var labels = {
	"/dashboard": {
		title: "Live Trading Dashboard",
		subtitle: "Realtime multi-coin terminal"
	},
	"/positions": {
		title: "Open Positions",
		subtitle: "Live PnL · manual close · order lifecycle"
	},
	"/screener": {
		title: "Multi-Coin Screener",
		subtitle: "Signals, indicators & trend rank"
	},
	"/signals": {
		title: "Signals History",
		subtitle: "Outcome tracking · hit-rate · filters"
	},
	"/activity": {
		title: "Auto-Exit Activity",
		subtitle: "Trend-reversal closes · trailing-SL adjustments"
	},
	"/settings": {
		title: "Settings & API Profiles",
		subtitle: "Delta credentials · sizing · execution"
	},
	"/reports": {
		title: "Performance & Balance Sheet",
		subtitle: "NAV growth · win rate · exports"
	},
	"/admin": {
		title: "Admin Panel",
		subtitle: "Manage users · impersonate accounts"
	}
};
function AppLayout() {
	const meta = labels[useRouterState({ select: (r) => r.location.pathname })] ?? {
		title: "Terminal",
		subtitle: ""
	};
	const { user, loading, signOut, stopImpersonation } = useAuth();
	const nav = useNavigate();
	(0, import_react.useEffect)(() => {
		if (!loading && !user) nav({ to: "/login" });
	}, [
		loading,
		user,
		nav
	]);
	if (loading || !user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-dvh place-items-center text-sm text-muted-foreground",
		children: "Loading session…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh w-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppSidebar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col",
				children: [
					user.impersonating && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 border-b border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs text-amber-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1 truncate",
								children: [
									"Viewing as ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: displayName(user) }),
									" · admin ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: displayName(user.impersonating) })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7",
								onClick: stopImpersonation,
								children: "Exit impersonation"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "glass-strong sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-3 sm:px-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SidebarTrigger, {
								"aria-label": "Toggle navigation",
								className: "min-h-9 min-w-9"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "truncate font-display text-sm font-semibold tracking-wide sm:text-base",
									children: meta.title
								}), meta.subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hidden truncate text-[11px] uppercase tracking-widest text-muted-foreground sm:block",
									children: meta.subtitle
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeaderPnl, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WalletBadge, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden items-center gap-2 rounded-md border border-border bg-secondary/40 px-2 py-1 text-xs sm:flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate max-w-[12rem]",
									title: user.email,
									children: displayName(user)
								}), user.role === "admin" && !user.impersonating && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded bg-primary/20 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-primary",
									children: "Admin"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									signOut();
									nav({ to: "/login" });
								},
								className: "inline-flex min-h-9 items-center gap-1 rounded-md border border-border bg-secondary/40 px-3 py-1.5 text-xs font-medium transition hover:bg-secondary hover:border-primary/40",
								"aria-label": "Sign out",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: "Sign out"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "min-w-0 flex-1 p-3 sm:p-4 md:p-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rise-in",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
				position: "top-right",
				theme: "dark"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertsRunner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AutoExitRunner, {})
		]
	}) });
}
//#endregion
export { AppLayout as component };
