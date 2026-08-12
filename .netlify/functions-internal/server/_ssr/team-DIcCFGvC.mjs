import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { i as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Button } from "./button-CEcCpetl.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team-DIcCFGvC.js
var import_jsx_runtime = require_jsx_runtime();
function TeamPage() {
	const qc = useQueryClient();
	const { data, isLoading } = useQuery({
		queryKey: ["team"],
		queryFn: async () => {
			const [profiles, roles, resorts, assignments] = await Promise.all([
				supabase.from("profiles").select("*").order("full_name"),
				supabase.from("user_roles").select("*"),
				supabase.from("resorts").select("id,name").order("name"),
				supabase.from("resort_managers").select("*")
			]);
			return {
				profiles: profiles.data ?? [],
				roles: roles.data ?? [],
				resorts: resorts.data ?? [],
				assignments: assignments.data ?? []
			};
		}
	});
	async function assign(userId, resortId) {
		if (!resortId) return;
		const { error } = await supabase.from("resort_managers").insert({
			user_id: userId,
			resort_id: resortId
		});
		if (error) toast.error(error.message);
		else {
			toast.success("Resort assigned");
			qc.invalidateQueries();
		}
	}
	async function unassign(id) {
		const { error } = await supabase.from("resort_managers").delete().eq("id", id);
		if (error) toast.error(error.message);
		else qc.invalidateQueries();
	}
	async function toggleAdmin(userId, isAdmin) {
		const { error } = isAdmin ? await supabase.from("user_roles").delete().eq("user_id", userId).eq("role", "admin") : await supabase.from("user_roles").insert({
			user_id: userId,
			role: "admin"
		});
		if (error) toast.error(error.message);
		else qc.invalidateQueries();
	}
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "m-6 h-96 rounded-2xl" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-6 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-semibold",
				children: "Team & access"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: "Give resort managers access to their properties and manage administrators."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 space-y-4",
				children: data?.profiles.map((p) => {
					const isAdmin = (data.roles ?? []).some((r) => r.user_id === p.id && r.role === "admin");
					const mine = (data.assignments ?? []).filter((a) => a.user_id === p.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-2xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: p.full_name || p.email
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: p.email
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: isAdmin ? "default" : "outline",
								onClick: () => void toggleAdmin(p.id, isAdmin),
								children: isAdmin ? "Administrator" : "Make administrator"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-center gap-2",
							children: [mine.map((a) => {
								const resort = data.resorts.find((r) => r.id === a.resort_id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => void unassign(a.id),
									className: "rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground hover:bg-destructive/10 hover:text-destructive",
									children: [resort?.name ?? "Resort", " ✕"]
								}, a.id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-9 rounded-md border border-input bg-background px-2 text-sm",
								value: "",
								onChange: (e) => void assign(p.id, e.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Assign resort…"
								}), data.resorts.filter((r) => !mine.some((a) => a.resort_id === r.id)).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: r.id,
									children: r.name
								}, r.id))]
							})]
						})]
					}, p.id);
				})
			})
		]
	});
}
//#endregion
export { TeamPage as component };
