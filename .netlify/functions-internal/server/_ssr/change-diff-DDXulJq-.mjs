import { i as __toESM } from "../_runtime.mjs";
import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Button } from "./button-CEcCpetl.mjs";
import { a as formatDateTime, n as STATUS_CLASS, r as STATUS_LABEL } from "./kb-CIC7IC-H.mjs";
import { a as displayValue, i as TABS, t as ALL_TABLES } from "./resort-schema-BqWwJw8q.mjs";
import { t as Badge } from "./badge-D1Dupn2y.mjs";
import { F as ExternalLink, J as Check, Q as ArrowRight, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/change-diff-DDXulJq-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var OPERATION_LABEL = {
	insert: "New entry",
	update: "Edit",
	delete: "Removal"
};
/** Which microsite tab a table belongs to (used to deep-link admins to the right section). */
function tabForTable(table) {
	if (table === "resort_profile") return "overview";
	return TABS.find((t) => (t.tables ?? []).some((s) => s.table === table))?.key ?? "overview";
}
function specForTable(table) {
	return ALL_TABLES.find((s) => s.table === table);
}
function fieldsForTable(table) {
	if (table === "resort_profile") return TABS.flatMap((t) => t.profileFields ?? []);
	return specForTable(table)?.fields ?? [];
}
function sectionLabel(table) {
	if (table === "resort_profile") return "Resort profile";
	return specForTable(table)?.label ?? table.replace("resort_", "").replace("_", " ");
}
function normalise(value) {
	if (value === null || value === void 0) return "";
	if (Array.isArray(value)) return value.join("\n");
	return String(value);
}
function changedKeys(before, after) {
	return Object.keys(after).filter((k) => normalise(before?.[k]) !== normalise(after[k]));
}
function formatValue(table, key, value) {
	const field = fieldsForTable(table).find((f) => f.key === key);
	if (Array.isArray(value)) return value.length ? value.join(" · ") : "—";
	if (!field) return value === null || value === void 0 || value === "" ? "—" : String(value);
	return displayValue(field, value);
}
function fieldLabel(table, key) {
	return fieldsForTable(table).find((f) => f.key === key)?.label ?? key;
}
/** Managers/marketing propose; the row is only written after an admin approves. */
async function submitChangeRequest(params) {
	const fields = params.operation === "update" ? changedKeys(params.before, params.after) : Object.keys(params.after);
	if (params.operation === "update" && fields.length === 0) return { skipped: true };
	const { error } = await supabase.from("resort_change_requests").insert({
		resort_id: params.resortId,
		resort_name: params.resortName,
		section: sectionLabel(params.table),
		table_name: params.table,
		record_id: params.recordId,
		record_label: params.recordLabel,
		operation: params.operation,
		before_data: params.before,
		after_data: params.after,
		changed_fields: fields,
		status: "pending",
		requested_by: params.requestedBy,
		requester_name: params.requesterName
	});
	if (error) throw error;
	return { skipped: false };
}
async function reviewChangeRequest(id, approve, note = "") {
	const { error } = await supabase.rpc("review_change_request", {
		_id: id,
		_approve: approve,
		_note: note
	});
	if (error) throw error;
}
function useChangeRequests(resortId, status = "pending") {
	return useQuery({
		queryKey: [
			"change-requests",
			resortId ?? "all",
			status
		],
		queryFn: async () => {
			let q = supabase.from("resort_change_requests").select("*").order("created_at", { ascending: false }).limit(200);
			if (resortId) q = q.eq("resort_id", resortId);
			if (status !== "all") q = q.eq("status", status);
			const { data, error } = await q;
			if (error) throw error;
			return data ?? [];
		}
	});
}
/** Pending changes for a resort keyed by `${table}:${recordId ?? "new"}`. */
function usePendingChangeMap(resortId) {
	const { data } = useChangeRequests(resortId, "pending");
	const map = /* @__PURE__ */ new Map();
	(data ?? []).forEach((c) => {
		const key = `${c.table_name}:${c.record_id ?? "new"}`;
		map.set(key, [...map.get(key) ?? [], c]);
	});
	return {
		map,
		list: data ?? []
	};
}
function DiffRows({ table, fields, before, after, operation }) {
	if (fields.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "No field-level changes recorded."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-xl border",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-[minmax(120px,1fr)_1fr_1fr] gap-px bg-border text-xs font-semibold uppercase tracking-wide text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-muted/60 px-3 py-2",
					children: "Field"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-muted/60 px-3 py-2",
					children: "Current (old)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bg-muted/60 px-3 py-2",
					children: "Proposed (new)"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-[minmax(120px,1fr)_1fr_1fr] gap-px bg-border",
			children: fields.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldRow, {
				table,
				fieldKey: key,
				before: before?.[key],
				after: after?.[key],
				operation
			}, key))
		})]
	});
}
function FieldRow({ table, fieldKey, before, after, operation }) {
	const oldText = formatValue(table, fieldKey, before);
	const newText = formatValue(table, fieldKey, after);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-card px-3 py-2 text-sm font-medium",
			children: fieldLabel(table, fieldKey)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-card px-3 py-2 text-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: operation === "insert" ? "text-muted-foreground" : "text-muted-foreground line-through decoration-destructive/60",
				children: operation === "insert" ? "—" : oldText
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-card px-3 py-2 text-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: operation === "delete" ? "text-destructive line-through" : "rounded bg-success/10 px-1.5 py-0.5 font-medium text-success",
				children: operation === "delete" ? oldText : newText
			})
		})
	] });
}
function ChangeCard({ change, canReview, onReviewed, showOpenLink = true }) {
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function review(approve) {
		const note = approve ? "" : window.prompt("What should the manager correct?") ?? "";
		setBusy(true);
		try {
			await reviewChangeRequest(change.id, approve, note);
			toast.success(approve ? "Change approved and applied" : "Sent back to the manager");
			onReviewed?.();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not review this change");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-2xl border bg-card p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							children: OPERATION_LABEL[change.operation] ?? change.operation
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-semibold uppercase tracking-[0.18em] text-primary",
							children: change.section
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "mt-1.5 font-display text-lg font-semibold",
						children: [change.record_label || change.section, change.resort_name ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-muted-foreground",
							children: [" · ", change.resort_name]
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							change.requester_name || "Team member",
							" · ",
							formatDateTime(change.created_at),
							" ·",
							" ",
							change.changed_fields.length,
							" field",
							change.changed_fields.length === 1 ? "" : "s",
							" changed"
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_CLASS[change.status]}`,
					children: STATUS_LABEL[change.status]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffRows, {
					table: change.table_name,
					fields: change.changed_fields,
					before: change.before_data ?? {},
					after: change.after_data ?? {},
					operation: change.operation
				})
			}),
			change.review_note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-destructive",
				children: ["Reviewer note: ", change.review_note]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [canReview && change.status === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					disabled: busy,
					onClick: () => void review(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-2 h-4 w-4" }), " Approve & apply"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					disabled: busy,
					onClick: () => void review(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-2 h-4 w-4" }), " Request changes"]
				})] }), showOpenLink && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "sm",
					variant: "ghost",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/workspace/$resortId",
						params: { resortId: change.resort_id },
						search: {
							section: tabForTable(change.table_name),
							change: change.id
						},
						children: ["Open section ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4" })]
					})
				})]
			})
		]
	});
}
function AuditChangeDiff({ changes }) {
	const payload = changes ?? {};
	if (!payload.table || !payload.fields || payload.fields.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		className: "mt-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
			className: "cursor-pointer text-sm font-medium text-primary",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5",
				children: ["View before & after ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3.5 w-3.5" })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DiffRows, {
				table: payload.table,
				fields: payload.fields,
				before: payload.before ?? {},
				after: payload.after ?? {},
				operation: payload.operation ?? "update"
			})
		})]
	});
}
//#endregion
export { usePendingChangeMap as a, useChangeRequests as i, ChangeCard as n, submitChangeRequest as r, AuditChangeDiff as t };
