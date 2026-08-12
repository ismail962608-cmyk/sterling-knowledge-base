import { i as __toESM } from "./_runtime.mjs";
import { n as supabase } from "./_ssr/client-C0t4q7Ar.mjs";
import { a as require_react, i as require_jsx_runtime } from "./_libs/@ai-sdk/react+[...].mjs";
import { v as Link, x as useSearch } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as useQueryClient, n as useQuery } from "./_libs/tanstack__react-query.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { a as useAuth, n as Route$1 } from "./_ssr/router-BZJde6QC.mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { t as Button } from "./_ssr/button-CEcCpetl.mjs";
import { t as Input } from "./_ssr/input-B8Q2ztVi.mjs";
import { t as Textarea } from "./_ssr/textarea-kko37XEX.mjs";
import { t as Skeleton } from "./_ssr/skeleton-D9W9wFsj.mjs";
import { t as Switch } from "./_ssr/switch-Cn1w-cIH.mjs";
import { a as formatDateTime, n as STATUS_CLASS, o as imagePaths, r as STATUS_LABEL, t as SECTIONS } from "./_ssr/kb-CIC7IC-H.mjs";
import { n as uploadResortMedia, t as MediaImage } from "./_ssr/media-D9ipLEPl.mjs";
import { i as TABS, o as emptyRow } from "./_ssr/resort-schema-BqWwJw8q.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { $ as ArrowLeft, A as ImagePlus, _ as Plus, g as Save, o as Trash2, p as Send } from "./_libs/lucide-react.mjs";
import { a as usePendingChangeMap, n as ChangeCard, r as submitChangeRequest } from "./_ssr/change-diff-DDXulJq-.mjs";
import { t as Label } from "./_ssr/label-DBD1bRRP.mjs";
import { a as listValues, i as TabsTrigger, n as TabsContent, o as useResortDetails, r as TabsList, t as Tabs } from "./_ssr/tabs-DMfIWVt2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_resortId-DCBDyKbz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StatusBadge({ status, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide", STATUS_CLASS[status], className),
		children: STATUS_LABEL[status]
	});
}
function pendingFor(ctx, table, recordId) {
	return ctx.pending.get(`${table}:${recordId ?? "new"}`) ?? [];
}
function MetadataManager({ resortId, resortName }) {
	const { data, isLoading } = useResortDetails(resortId);
	const { isAdmin, user, fullName } = useAuth();
	const { map, list } = usePendingChangeMap(resortId);
	const qc = useQueryClient();
	const search = useSearch({ strict: false });
	const [tab, setTab] = (0, import_react.useState)(search.section ?? "overview");
	const refresh = () => {
		qc.invalidateQueries({ queryKey: ["resort-details", resortId] });
		qc.invalidateQueries({ queryKey: ["change-requests"] });
		qc.invalidateQueries({ queryKey: ["resort-audit", resortId] });
	};
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "mt-8 h-96 rounded-2xl" });
	const ctx = {
		isAdmin,
		userId: user?.id ?? null,
		userName: fullName || user?.email || "Team member",
		resortId,
		resortName,
		pending: map,
		onChanged: refresh
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-semibold",
				children: "Resort metadata"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: isAdmin ? "Administrator edits publish immediately. Manager-proposed changes appear inline for approval." : "Your edits are submitted as change requests — an administrator sees the old and new values before approving."
			})] }), list.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
				variant: "outline",
				className: "border-warning/40 text-warning-foreground",
				children: [
					list.length,
					" change",
					list.length === 1 ? "" : "s",
					" awaiting approval"
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			value: tab,
			onValueChange: setTab,
			className: "mt-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-6 overflow-x-auto px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
					className: "w-max",
					children: TABS.map((spec) => {
						const count = list.filter((c) => (spec.tables ?? []).some((s) => s.table === c.table_name) || spec.profileFields && c.table_name === "resort_profile" && spec.key === "overview").length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
							value: spec.key,
							children: [spec.label, count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ml-1.5 rounded-full bg-warning/20 px-1.5 text-[11px] font-semibold text-warning-foreground",
								children: count
							})]
						}, spec.key);
					})
				})
			}), TABS.map((spec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
				value: spec.key,
				className: "space-y-8 pt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionEditor, {
					tab: spec,
					ctx,
					profile: data?.profile ?? null,
					rows: data?.rows
				})
			}, spec.key))]
		})]
	});
}
function PendingList({ changes, ctx }) {
	if (changes.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4 space-y-3 rounded-2xl border border-warning/40 bg-warning/5 p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm font-semibold text-warning-foreground",
			children: [
				changes.length,
				" proposed change",
				changes.length === 1 ? "" : "s",
				" awaiting approval"
			]
		}), changes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangeCard, {
			change: c,
			canReview: ctx.isAdmin,
			onReviewed: ctx.onChanged,
			showOpenLink: false
		}, c.id))]
	});
}
function SectionEditor({ tab, ctx, profile, rows }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [tab.profileFields && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileEditor, {
		fields: tab.profileFields,
		ctx,
		profile
	}), (tab.tables ?? []).map((spec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableEditor, {
		spec,
		ctx,
		rows: rows?.[spec.table] ?? []
	}, spec.table))] });
}
function ProfileEditor({ fields, ctx, profile }) {
	const [form, setForm] = (0, import_react.useState)(() => {
		const base = {};
		for (const f of fields) {
			const current = profile?.[f.key];
			base[f.key] = f.type === "list" ? listValues(current).join("\n") : f.type === "boolean" ? Boolean(current) : f.type === "number" ? Number(current ?? 0) : current ?? "";
		}
		return base;
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	const pending = pendingFor(ctx, "resort_profile", null);
	function payloadFrom(source) {
		const payload = {};
		for (const f of fields) payload[f.key] = f.type === "list" ? String(source[f.key] ?? "").split("\n").map((s) => s.trim()).filter(Boolean) : f.type === "number" ? Number(source[f.key] ?? 0) : source[f.key];
		return payload;
	}
	async function save() {
		setSaving(true);
		const after = payloadFrom(form);
		try {
			if (ctx.isAdmin) {
				const { error } = await supabase.from("resort_profile").upsert({
					...after,
					resort_id: ctx.resortId
				}, { onConflict: "resort_id" });
				if (error) throw error;
				toast.success("Section saved");
			} else {
				const before = {};
				for (const f of fields) before[f.key] = profile?.[f.key] ?? (f.type === "number" ? 0 : f.type === "boolean" ? false : "");
				const res = await submitChangeRequest({
					resortId: ctx.resortId,
					resortName: ctx.resortName,
					table: "resort_profile",
					recordId: null,
					recordLabel: "Resort profile",
					operation: "update",
					before,
					after,
					requestedBy: ctx.userId,
					requesterName: ctx.userName
				});
				toast.success(res.skipped ? "Nothing changed" : "Sent to head office for approval");
			}
			ctx.onChanged();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Save failed");
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border bg-card p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 sm:grid-cols-2",
			children: fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldInput, {
				field: f,
				value: form[f.key],
				onChange: (v) => setForm((prev) => ({
					...prev,
					[f.key]: v
				}))
			}, f.key))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			className: "mt-5",
			onClick: save,
			disabled: saving,
			children: [ctx.isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-2 h-4 w-4" }), ctx.isAdmin ? "Save section" : "Submit for approval"]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendingList, {
		changes: pending,
		ctx
	})] });
}
function TableEditor({ spec, ctx, rows }) {
	const [adding, setAdding] = (0, import_react.useState)(false);
	const newRowChanges = pendingFor(ctx, spec.table, null);
	async function addRow() {
		setAdding(true);
		const payload = {
			...emptyRow(spec),
			resort_id: ctx.resortId,
			sort_order: rows.length + 1
		};
		try {
			if (ctx.isAdmin) {
				const { error } = await supabase.from(spec.table).insert(payload);
				if (error) throw error;
			} else {
				await submitChangeRequest({
					resortId: ctx.resortId,
					resortName: ctx.resortName,
					table: spec.table,
					recordId: null,
					recordLabel: `New ${spec.singular}`,
					operation: "insert",
					before: {},
					after: payload,
					requestedBy: ctx.userId,
					requesterName: ctx.userName
				});
				toast.success(`New ${spec.singular} sent for approval`);
			}
			ctx.onChanged();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not add");
		} finally {
			setAdding(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-lg font-semibold",
				children: spec.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					rows.length,
					" ",
					rows.length === 1 ? spec.singular : `${spec.singular}s`
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: addRow,
				disabled: adding,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }),
					" Add ",
					spec.singular
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendingList, {
			changes: newRowChanges,
			ctx
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 space-y-4",
			children: [rows.length === 0 && newRowChanges.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground",
				children: [
					"No ",
					spec.singular,
					"s added yet."
				]
			}), rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowEditor, {
				spec,
				row,
				index,
				ctx
			}, row.id))]
		})
	] });
}
function RowEditor({ spec, row, index, ctx }) {
	const [form, setForm] = (0, import_react.useState)(() => {
		const base = {};
		for (const f of spec.fields) base[f.key] = row[f.key] ?? (f.type === "number" ? 0 : f.type === "boolean" ? false : "");
		return base;
	});
	const [busy, setBusy] = (0, import_react.useState)(false);
	const pending = pendingFor(ctx, spec.table, row.id);
	const titleField = spec.fields[0];
	const heading = String(form[titleField.key] || `${spec.singular} ${index + 1}`);
	function payload() {
		const out = {};
		for (const f of spec.fields) out[f.key] = f.type === "number" ? Number(form[f.key] ?? 0) : form[f.key];
		return out;
	}
	async function save() {
		setBusy(true);
		const after = payload();
		try {
			if (ctx.isAdmin) {
				const { error } = await supabase.from(spec.table).update(after).eq("id", row.id);
				if (error) throw error;
				toast.success("Saved");
			} else {
				const before = {};
				for (const f of spec.fields) before[f.key] = row[f.key] ?? (f.type === "number" ? 0 : f.type === "boolean" ? false : "");
				const res = await submitChangeRequest({
					resortId: ctx.resortId,
					resortName: ctx.resortName,
					table: spec.table,
					recordId: row.id,
					recordLabel: heading,
					operation: "update",
					before,
					after,
					requestedBy: ctx.userId,
					requesterName: ctx.userName
				});
				toast.success(res.skipped ? "Nothing changed" : "Sent to head office for approval");
			}
			ctx.onChanged();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Save failed");
		} finally {
			setBusy(false);
		}
	}
	async function remove() {
		try {
			if (ctx.isAdmin) {
				const { error } = await supabase.from(spec.table).delete().eq("id", row.id);
				if (error) throw error;
			} else {
				const before = {};
				for (const f of spec.fields) before[f.key] = row[f.key];
				await submitChangeRequest({
					resortId: ctx.resortId,
					resortName: ctx.resortName,
					table: spec.table,
					recordId: row.id,
					recordLabel: heading,
					operation: "delete",
					before,
					after: before,
					requestedBy: ctx.userId,
					requesterName: ctx.userName
				});
				toast.success("Removal sent for approval");
			}
			ctx.onChanged();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Delete failed");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-2xl border bg-card p-6 ${pending.length > 0 ? "border-warning/50 ring-1 ring-warning/30" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "font-display text-base font-semibold capitalize",
					children: heading
				}), pending.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "outline",
					className: "border-warning/50 text-warning-foreground",
					children: "Change pending approval"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					onClick: save,
					disabled: busy,
					children: [ctx.isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-2 h-4 w-4" }), ctx.isAdmin ? "Save" : "Submit"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "ghost",
					onClick: remove,
					className: "text-destructive",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Delete"
					})]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 grid gap-4 sm:grid-cols-2",
			children: spec.fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldInput, {
				field: f,
				value: form[f.key],
				resortId: row.resort_id,
				resortName: ctx.resortName,
				onChange: (v) => setForm((prev) => ({
					...prev,
					[f.key]: v
				}))
			}, f.key))
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendingList, {
		changes: pending,
		ctx
	})] });
}
function FieldInput({ field, value, onChange, resortId, resortName }) {
	const label = field.suffix ? `${field.label} (${field.suffix})` : field.label;
	const wide = field.type === "textarea" || field.type === "list";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `space-y-2 ${wide ? "sm:col-span-2" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }),
			field.type === "textarea" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				rows: 3,
				value: String(value ?? ""),
				onChange: (e) => onChange(e.target.value)
			}),
			field.type === "list" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				rows: 4,
				placeholder: "One point per line",
				value: String(value ?? ""),
				onChange: (e) => onChange(e.target.value)
			}),
			field.type === "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				value: String(value ?? ""),
				onChange: (e) => onChange(e.target.value)
			}),
			field.type === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				type: "number",
				value: Number(value ?? 0),
				onChange: (e) => onChange(Number(e.target.value))
			}),
			field.type === "boolean" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-10 items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					checked: Boolean(value),
					onCheckedChange: (v) => onChange(v)
				})
			}),
			field.type === "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
					path: String(value ?? ""),
					alt: resortName ?? "Image",
					fallbackSeed: resortName ?? "Image",
					className: "h-16 w-24 rounded-lg"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "cursor-pointer text-sm font-medium text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: "image/*",
						className: "hidden",
						onChange: async (e) => {
							const file = e.target.files?.[0];
							if (!file || !resortId) return;
							try {
								onChange(await uploadResortMedia(resortId, file));
								toast.success("Image uploaded — remember to save");
							} catch (err) {
								toast.error(err instanceof Error ? err.message : "Upload failed");
							}
						}
					}), "Upload image"]
				})]
			})
		]
	});
}
function EditorPage() {
	const { resortId } = Route$1.useParams();
	const { isAdmin } = useAuth();
	const qc = useQueryClient();
	const { data, isLoading } = useQuery({
		queryKey: ["editor", resortId],
		queryFn: async () => {
			const { data: resort, error } = await supabase.from("resorts").select("*").eq("id", resortId).maybeSingle();
			if (error) throw error;
			const { data: content } = await supabase.from("resort_content").select("*").eq("resort_id", resortId).order("sort_order");
			return {
				resort,
				content: content ?? []
			};
		}
	});
	const refresh = () => qc.invalidateQueries();
	async function addBlock() {
		const { error } = await supabase.from("resort_content").insert({
			resort_id: resortId,
			section: SECTIONS[0],
			title: "",
			body: "",
			status: "draft",
			sort_order: (data?.content.length ?? 0) + 1
		});
		if (error) toast.error(error.message);
		else refresh();
	}
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "m-6 h-96 rounded-2xl" });
	if (!data?.resort) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-10 text-center text-muted-foreground",
		children: "Resort not found."
	});
	const resort = data.resort;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-6 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/workspace",
				className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Workspace"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl font-semibold",
					children: resort.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-muted-foreground",
					children: [
						resort.city,
						resort.state,
						`${resort.zone} zone`
					].filter(Boolean).join(" · ")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/resorts/$slug",
						params: { slug: resort.slug },
						children: "View published page"
					})
				})]
			}),
			isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResortSettings, {
				resort,
				onSaved: refresh
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MetadataManager, {
				resortId: resort.id,
				resortName: resort.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold",
					children: "Narrative content blocks"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: addBlock,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " Add section"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-4",
				children: [data.content.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-2xl border border-dashed p-10 text-center text-muted-foreground",
					children: "No sections yet. Add your first section to start building this resort page."
				}), data.content.map((block) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockEditor, {
					block,
					isAdmin,
					onChanged: refresh
				}, block.id))]
			})
		]
	});
}
function ResortSettings({ resort, onSaved }) {
	const [form, setForm] = (0, import_react.useState)({
		summary: resort.summary,
		address: resort.address,
		contact: resort.contact,
		is_published: resort.is_published,
		hero_image_url: resort.hero_image_url ?? ""
	});
	const [saving, setSaving] = (0, import_react.useState)(false);
	async function save() {
		setSaving(true);
		const { error } = await supabase.from("resorts").update({
			summary: form.summary,
			address: form.address,
			contact: form.contact,
			is_published: form.is_published,
			hero_image_url: form.hero_image_url || null
		}).eq("id", resort.id);
		setSaving(false);
		if (error) toast.error(error.message);
		else {
			toast.success("Resort details saved");
			onSaved();
		}
	}
	async function uploadHero(file) {
		try {
			const path = await uploadResortMedia(resort.id, file);
			setForm((f) => ({
				...f,
				hero_image_url: path
			}));
			toast.success("Hero image uploaded — remember to save");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Upload failed");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8 rounded-2xl border bg-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-semibold",
				children: "Resort details"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Summary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							rows: 3,
							value: form.summary,
							onChange: (e) => setForm({
								...form,
								summary: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: form.address,
							onChange: (e) => setForm({
								...form,
								address: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Contact" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: form.contact,
							onChange: (e) => setForm({
								...form,
								contact: e.target.value
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Hero image" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
								path: form.hero_image_url,
								alt: resort.name,
								fallbackSeed: resort.name,
								className: "h-16 w-24 rounded-lg"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "cursor-pointer text-sm font-medium text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: "image/*",
									className: "hidden",
									onChange: (e) => {
										const f = e.target.files?.[0];
										if (f) uploadHero(f);
									}
								}), "Upload image"]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 pt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: form.is_published,
							onCheckedChange: (v) => setForm({
								...form,
								is_published: v
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: "Published to internal directory"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "mt-5",
				onClick: save,
				disabled: saving,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }), " Save details"]
			})
		]
	});
}
function BlockEditor({ block, isAdmin, onChanged }) {
	const [form, setForm] = (0, import_react.useState)({
		section: block.section,
		title: block.title,
		body: block.body
	});
	const [images, setImages] = (0, import_react.useState)(imagePaths(block.images));
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function persist(status, note) {
		setBusy(true);
		const { error } = await supabase.from("resort_content").update({
			...form,
			images,
			...status ? { status } : {},
			...note !== void 0 ? { review_note: note } : {}
		}).eq("id", block.id);
		setBusy(false);
		if (error) toast.error(error.message);
		else {
			toast.success(status === "pending" ? "Submitted for approval" : "Saved");
			onChanged();
		}
	}
	async function remove() {
		const { error } = await supabase.from("resort_content").delete().eq("id", block.id);
		if (error) toast.error(error.message);
		else onChanged();
	}
	async function addImage(file) {
		try {
			const path = await uploadResortMedia(block.resort_id, file);
			setImages((prev) => [...prev, path]);
			toast.success("Image added — remember to save");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Upload failed");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-2xl border bg-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: block.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs text-muted-foreground",
					children: ["Updated ", formatDateTime(block.updated_at)]
				})]
			}),
			block.review_note && block.status === "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 rounded-lg bg-destructive/10 p-3 text-sm text-destructive",
				children: ["Reviewer note: ", block.review_note]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Section" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						value: form.section,
						onChange: (e) => setForm({
							...form,
							section: e.target.value
						}),
						className: "h-10 w-full rounded-md border border-input bg-background px-3 text-sm",
						children: SECTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: s,
							children: s
						}, s))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Heading" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.title,
						onChange: (e) => setForm({
							...form,
							title: e.target.value
						}),
						placeholder: "Optional heading"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Content" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					rows: 6,
					value: form.body,
					onChange: (e) => setForm({
						...form,
						body: e.target.value
					}),
					placeholder: "Write the details for this section…"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Images" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap gap-3",
					children: [images.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
							path: p,
							alt: "Resort media",
							className: "h-20 w-28 rounded-lg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setImages((prev) => prev.filter((x) => x !== p)),
							className: "absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-destructive-foreground",
							"aria-label": "Remove image",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" })
						})]
					}, p)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex h-20 w-28 cursor-pointer items-center justify-center rounded-lg border border-dashed text-muted-foreground hover:bg-muted/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: "image/*",
							className: "hidden",
							onChange: (e) => {
								const f = e.target.files?.[0];
								if (f) addImage(f);
							}
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-5 w-5" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => void persist(),
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "mr-2 h-4 w-4" }), " Save draft"]
					}),
					isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => void persist("approved", ""),
						disabled: busy,
						children: "Save & approve"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => void persist("pending", ""),
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-2 h-4 w-4" }), " Submit for approval"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						className: "text-destructive",
						onClick: () => void remove(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-2 h-4 w-4" }), " Delete"]
					})
				]
			})
		]
	});
}
//#endregion
export { EditorPage as component };
