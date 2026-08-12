import { i as __toESM } from "../_runtime.mjs";
import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as ALL_TABLES } from "./resort-schema-BqWwJw8q.mjs";
import { i as Trigger, n as List, r as Root2, t as Content } from "../_libs/radix-ui__react-tabs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tabs-DMfIWVt2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyRows = () => Object.fromEntries(ALL_TABLES.map((s) => [s.table, []]));
async function fetchResortDetails(resortId) {
	const [profileRes, ...tableRes] = await Promise.all([supabase.from("resort_profile").select("*").eq("resort_id", resortId).maybeSingle(), ...ALL_TABLES.map((spec) => supabase.from(spec.table).select("*").eq("resort_id", resortId).order("sort_order"))]);
	const rows = emptyRows();
	ALL_TABLES.forEach((spec, i) => {
		rows[spec.table] = (tableRes[i]?.data ?? []).slice();
	});
	return {
		profile: profileRes.data ?? null,
		rows
	};
}
function useResortDetails(resortId) {
	return useQuery({
		queryKey: ["resort-details", resortId],
		enabled: !!resortId,
		queryFn: () => fetchResortDetails(resortId)
	});
}
function listValues(value) {
	return Array.isArray(value) ? value.filter((v) => typeof v === "string") : [];
}
var Tabs = Root2;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
	ref,
	className: cn("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", className),
	...props
}));
TabsList.displayName = List.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trigger, {
	ref,
	className: cn("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow", className),
	...props
}));
TabsTrigger.displayName = Trigger.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, {
	ref,
	className: cn("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className),
	...props
}));
TabsContent.displayName = Content.displayName;
//#endregion
export { listValues as a, TabsTrigger as i, TabsContent as n, useResortDetails as o, TabsList as r, Tabs as t };
