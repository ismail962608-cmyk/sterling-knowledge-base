import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { i as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { a as formatDateTime } from "./kb-CIC7IC-H.mjs";
import { t as AuditChangeDiff } from "./change-diff-DDXulJq-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/audit-CJIkkaTY.js
var import_jsx_runtime = require_jsx_runtime();
function AuditPage() {
	const { data, isLoading } = useQuery({
		queryKey: ["audit"],
		queryFn: async () => {
			const { data: rows, error } = await supabase.from("audit_log").select("*").order("created_at", { ascending: false }).limit(300);
			if (error) throw error;
			return rows ?? [];
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-6 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-semibold",
				children: "Audit trail"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: "Every content and resort change, with the person responsible."
			}),
			isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "mt-6 h-64 rounded-2xl" }) : (data?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 rounded-2xl border border-dashed p-10 text-center text-muted-foreground",
				children: "No activity recorded yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 space-y-4 border-l pl-6",
				children: data?.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full brand-gradient" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: row.summary || `${row.action} · ${row.entity}`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: formatDateTime(row.created_at)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: [
									row.actor_name || "System",
									row.resort_name ? ` · ${row.resort_name}` : "",
									` · ${row.action}`
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditChangeDiff, { changes: row.changes })
						]
					})]
				}, row.id))
			})
		]
	});
}
//#endregion
export { AuditPage as component };
