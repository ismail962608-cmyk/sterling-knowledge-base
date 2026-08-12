import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { i as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useAuth } from "./router-BZJde6QC.mjs";
import { t as Button } from "./button-CEcCpetl.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { a as formatDateTime, o as imagePaths } from "./kb-CIC7IC-H.mjs";
import { t as MediaImage } from "./media-D9ipLEPl.mjs";
import { J as Check, t as X } from "../_libs/lucide-react.mjs";
import { i as useChangeRequests, n as ChangeCard } from "./change-diff-DDXulJq-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/approvals-vqa-x15g.js
var import_jsx_runtime = require_jsx_runtime();
function ApprovalsPage() {
	const qc = useQueryClient();
	const { isAdmin } = useAuth();
	const { data: changes, isLoading: changesLoading } = useChangeRequests(void 0, "pending");
	const { data, isLoading } = useQuery({
		queryKey: ["approvals"],
		queryFn: async () => {
			const { data: rows, error } = await supabase.from("resort_content").select("*, resorts(name, slug)").eq("status", "pending").order("updated_at", { ascending: false });
			if (error) throw error;
			return rows ?? [];
		}
	});
	async function decide(id, status) {
		const note = status === "rejected" ? window.prompt("What should the manager change?") ?? "" : "";
		const { error } = await supabase.from("resort_content").update({
			status,
			review_note: note,
			reviewed_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", id);
		if (error) toast.error(error.message);
		else {
			toast.success(status === "approved" ? "Content approved" : "Sent back to the manager");
			qc.invalidateQueries();
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-6 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-semibold",
				children: "Approvals"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: "Content and metadata submitted by resort managers, waiting for head-office review."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-xl font-semibold",
						children: [
							"Metadata changes",
							" ",
							(changes?.length ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									"(",
									changes?.length,
									")"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Every proposed edit shows the current value against the proposed value. Open the section to review it in context."
					}),
					changesLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "mt-4 h-40 rounded-2xl" }) : (changes?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 rounded-2xl border border-dashed p-8 text-center text-muted-foreground",
						children: "No metadata changes waiting."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-4",
						children: changes?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangeCard, {
							change: c,
							canReview: isAdmin,
							onReviewed: () => qc.invalidateQueries()
						}, c.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-12 font-display text-xl font-semibold",
				children: "Narrative content"
			}),
			isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "mt-6 h-64 rounded-2xl" }) : (data?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 rounded-2xl border border-dashed p-10 text-center text-muted-foreground",
				children: "Nothing waiting for approval. You're all caught up."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 space-y-4",
				children: data?.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border bg-card p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-[0.2em] text-primary",
								children: row.section
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 font-display text-xl font-semibold",
								children: row.resorts?.name ?? "Resort"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: ["Submitted ", formatDateTime(row.updated_at)]
							})]
						}),
						row.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-medium",
							children: row.title
						}),
						row.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 whitespace-pre-wrap text-sm text-muted-foreground",
							children: row.body
						}),
						imagePaths(row.images).length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex flex-wrap gap-3",
							children: imagePaths(row.images).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
								path: p,
								alt: "Submitted media",
								className: "h-20 w-28 rounded-lg"
							}, p))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: () => void decide(row.id, "approved"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-2 h-4 w-4" }), " Approve & publish"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "outline",
									onClick: () => void decide(row.id, "rejected"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-2 h-4 w-4" }), " Request changes"]
								}),
								row.resorts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "ghost",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/workspace/$resortId",
										params: { resortId: row.resort_id },
										children: "Open in workspace"
									})
								})
							]
						})
					]
				}, row.id))
			})
		]
	});
}
//#endregion
export { ApprovalsPage as component };
