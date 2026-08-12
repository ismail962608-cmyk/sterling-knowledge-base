import { i as __toESM } from "../_runtime.mjs";
import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { b as useNavigate, d as useRouterState, m as Outlet, v as Link, y as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { a as useAuth } from "./router-B5cs8VX9.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { C as LogOut, D as KeyRound, E as LayoutGrid, N as FolderPen, T as LoaderCircle, U as CircleCheck, X as BookOpen, h as ScrollText, i as Users, l as Sparkle, t as X, x as Menu } from "../_libs/lucide-react.mjs";
import { n as ROLE_LABEL } from "./roles-CWnvjo31.mjs";
import { t as BrandLockup } from "./brand-DncgVTPe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/route-CUuz1O3w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		to: "/assistant",
		label: "Ask the KB",
		icon: Sparkle
	},
	{
		to: "/directory",
		label: "Resort directory",
		icon: LayoutGrid
	},
	{
		to: "/workspace",
		label: "Content workspace",
		icon: FolderPen
	},
	{
		to: "/approvals",
		label: "Approvals",
		icon: CircleCheck,
		adminOnly: true
	},
	{
		to: "/audit",
		label: "Audit trail",
		icon: ScrollText,
		adminOnly: true
	},
	{
		to: "/team",
		label: "Team & access",
		icon: Users,
		adminOnly: true
	},
	{
		to: "/api-access",
		label: "API access",
		icon: KeyRound,
		adminOnly: true
	},
	{
		to: "/api-docs",
		label: "API documentation",
		icon: BookOpen
	}
];
function AppShell() {
	const { fullName, isAdmin, user, role } = useAuth();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	async function signOut() {
		await queryClient.cancelQueries();
		queryClient.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/",
			replace: true
		});
	}
	const items = NAV.filter((i) => !i.adminOnly || isAdmin);
	const initials = (fullName || user?.email || "?").slice(0, 2).toUpperCase();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: cn("z-40 flex flex-col justify-between bg-sidebar px-5 py-6 text-sidebar-foreground overflow-y-auto", "lg:fixed lg:inset-y-0 lg:left-0 lg:w-[268px]", "max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:w-[268px] max-lg:transition-transform", open ? "max-lg:translate-x-0" : "max-lg:-translate-x-full"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/directory",
						onClick: () => setOpen(false),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLockup, { invert: true })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "lg:hidden",
						onClick: () => setOpen(false),
						"aria-label": "Close menu",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mt-10 space-y-1",
					children: items.map(({ to, label, icon: Icon }) => {
						const active = pathname === to || pathname.startsWith(`${to}/`);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to,
							onClick: () => setOpen(false),
							className: cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors", active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }), label]
						}, to);
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto pt-8 flex flex-col gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 px-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-9 w-9 items-center justify-center rounded-full brand-gradient text-xs font-semibold text-white shrink-0",
							children: initials
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-medium",
								children: fullName || user?.email
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] uppercase tracking-widest text-sidebar-foreground/60",
								children: role ? ROLE_LABEL[role] : "Team member"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: signOut,
						className: "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground w-full text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4 shrink-0" }), "Sign out"]
					})]
				})]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-30 bg-brand-ink/50 lg:hidden",
				onClick: () => setOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-col lg:pl-[268px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center gap-3 border-b bg-card/70 px-4 py-3 backdrop-blur lg:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setOpen(true),
						"aria-label": "Open menu",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLockup, {})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				})]
			})
		]
	});
}
function AuthenticatedLayout() {
	const { session, loading } = useAuth();
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-primary" })
	});
	if (!session) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, {
		to: "/",
		replace: true
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {});
}
//#endregion
export { AuthenticatedLayout as component };
