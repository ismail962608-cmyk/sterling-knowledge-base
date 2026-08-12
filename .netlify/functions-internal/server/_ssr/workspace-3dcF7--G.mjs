import { i as __toESM } from "../_runtime.mjs";
import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as useAuth } from "./router-BZJde6QC.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { a as formatDateTime } from "./kb-CIC7IC-H.mjs";
import { K as ChevronRight, m as Search } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/workspace-3dcF7--G.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function WorkspacePage() {
	const { isAdmin, managedResortIds } = useAuth();
	const [q, setQ] = (0, import_react.useState)("");
	const { data, isLoading } = useQuery({
		queryKey: ["workspace-resorts"],
		queryFn: async () => {
			const { data: resorts, error } = await supabase.from("resorts").select("*").order("name");
			if (error) throw error;
			const { data: content } = await supabase.from("resort_content").select("resort_id,status");
			return {
				resorts,
				content: content ?? []
			};
		}
	});
	const editable = (data?.resorts ?? []).filter((r) => isAdmin || managedResortIds.includes(r.id));
	const term = q.trim().toLowerCase();
	const list = editable.filter((r) => !term || r.name.toLowerCase().includes(term));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-6 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-semibold",
				children: "Content workspace"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: isAdmin ? "You can edit and publish content for every resort." : "Resorts assigned to you. Submitted content goes to the head office for approval."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-6 max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					value: q,
					onChange: (e) => setQ(e.target.value),
					placeholder: "Search your resorts",
					className: "pl-9"
				})]
			}),
			isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "mt-6 h-64 rounded-2xl" }) : list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 rounded-2xl border border-dashed p-10 text-center text-muted-foreground",
				children: "No resorts assigned to you yet. Ask an administrator to assign your resort under Team & access."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 divide-y overflow-hidden rounded-2xl border bg-card",
				children: list.map((r) => {
					const rows = (data?.content ?? []).filter((c) => c.resort_id === r.id);
					const pending = rows.filter((c) => c.status === "pending").length;
					const approved = rows.filter((c) => c.status === "approved").length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/workspace/$resortId",
						params: { resortId: r.id },
						className: "flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: r.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground",
									children: [
										[r.city, r.state].filter(Boolean).join(", "),
										" · updated",
										" ",
										formatDateTime(r.updated_at)
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hidden gap-4 text-sm sm:flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-success",
									children: [approved, " approved"]
								}), pending > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-warning-foreground",
									children: [pending, " pending"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
						]
					}, r.id);
				})
			})
		]
	});
}
//#endregion
export { WorkspacePage as component };
