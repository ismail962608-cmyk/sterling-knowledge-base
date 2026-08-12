import { n as createServerFn } from "./server-h1qbJlF9.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-Du1D0cTi.mjs";
import { t as createServerRpc } from "./createServerRpc-CH-poyRH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-admin.functions-D4DRg4Qo.js
async function assertAdmin(context) {
	const { data, error } = await context.supabase.rpc("has_role", {
		_user_id: context.userId,
		_role: "admin"
	});
	if (error || !data) throw new Error("Only administrators can manage API access.");
}
var listApiClients_createServerFn_handler = createServerRpc({
	id: "24b00f2cf1d1224c6e4fe9d48d1da5faff683366744963fdd39c22ca5c13f178",
	name: "listApiClients",
	filename: "src/lib/api-admin.functions.ts"
}, (opts) => listApiClients.__executeServer(opts));
var listApiClients = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(listApiClients_createServerFn_handler, async ({ context }) => {
	await assertAdmin(context);
	const { supabase } = context;
	const [clients, tokens, usage] = await Promise.all([
		supabase.from("api_clients").select("*").order("created_at", { ascending: false }),
		supabase.from("api_tokens").select("id, client_id, name, token_prefix, scopes, rate_limit_per_minute, expires_at, last_used_at, revoked_at, created_at").order("created_at", { ascending: false }),
		supabase.from("api_request_log").select("id, client_id, token_id, path, method, status_code, duration_ms, created_at").order("created_at", { ascending: false }).limit(100)
	]);
	if (clients.error) throw new Error(clients.error.message);
	return {
		clients: clients.data ?? [],
		tokens: tokens.data ?? [],
		recentRequests: usage.data ?? []
	};
});
var createApiClient_createServerFn_handler = createServerRpc({
	id: "18f939c3338e43c94c6d1e0c8b6b6ccd2b3fafb5ad5f0a453332fb3f772611ba",
	name: "createApiClient",
	filename: "src/lib/api-admin.functions.ts"
}, (opts) => createApiClient.__executeServer(opts));
var createApiClient = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	const name = input.name?.trim();
	if (!name) throw new Error("A client name is required.");
	if (name.length > 120) throw new Error("Client name is too long.");
	return {
		...input,
		name
	};
}).handler(createApiClient_createServerFn_handler, async ({ data, context }) => {
	await assertAdmin(context);
	const { supabase, userId } = context;
	const { data: row, error } = await supabase.from("api_clients").insert({
		name: data.name,
		organization: data.organization?.trim() ?? "",
		contact_email: data.contactEmail?.trim() ?? "",
		notes: data.notes?.trim() ?? "",
		allowed_resort_ids: data.allowedResortIds ?? [],
		created_by: userId
	}).select("*").single();
	if (error) throw new Error(error.message);
	return row;
});
var updateApiClient_createServerFn_handler = createServerRpc({
	id: "480343f12bfdded5b96c643c20bc6dd794576392aad6382adfbbdc31f435d93d",
	name: "updateApiClient",
	filename: "src/lib/api-admin.functions.ts"
}, (opts) => updateApiClient.__executeServer(opts));
var updateApiClient = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => input).handler(updateApiClient_createServerFn_handler, async ({ data, context }) => {
	await assertAdmin(context);
	const { supabase } = context;
	const patch = {};
	if (typeof data.isActive === "boolean") patch["is_active"] = data.isActive;
	if (data.allowedResortIds) patch["allowed_resort_ids"] = data.allowedResortIds;
	if (typeof data.notes === "string") patch["notes"] = data.notes;
	const { error } = await supabase.from("api_clients").update(patch).eq("id", data.id);
	if (error) throw new Error(error.message);
	return { ok: true };
});
var deleteApiClient_createServerFn_handler = createServerRpc({
	id: "ab4899462ce67905b0a92bf5c088c3aadbe249c32cd32dca4d2c4fbada71bf6e",
	name: "deleteApiClient",
	filename: "src/lib/api-admin.functions.ts"
}, (opts) => deleteApiClient.__executeServer(opts));
var deleteApiClient = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => input).handler(deleteApiClient_createServerFn_handler, async ({ data, context }) => {
	await assertAdmin(context);
	const { supabase } = context;
	const { error } = await supabase.from("api_clients").delete().eq("id", data.id);
	if (error) throw new Error(error.message);
	return { ok: true };
});
var createApiToken_createServerFn_handler = createServerRpc({
	id: "d190c663ff61c9d1d8a7cefb97e3982fded7d66523bfd390cb64211b0198f62e",
	name: "createApiToken",
	filename: "src/lib/api-admin.functions.ts"
}, (opts) => createApiToken.__executeServer(opts));
var createApiToken = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	if (!input.clientId) throw new Error("Select a client for this token.");
	if (!input.scopes?.length) throw new Error("Select at least one data section.");
	return input;
}).handler(createApiToken_createServerFn_handler, async ({ data, context }) => {
	await assertAdmin(context);
	const { supabase, userId } = context;
	const { SECTION_KEYS } = await import("./api-access-DAm06mot.mjs").then((n) => n.o).then((n) => n.o);
	const { generateToken } = await import("./api-gateway.server-y4uYzWgM.mjs");
	const scopes = data.scopes.filter((s) => SECTION_KEYS.includes(s));
	if (!scopes.length) throw new Error("No valid data sections were selected.");
	const { token, hash, prefix } = generateToken();
	const expiresAt = data.expiresInDays && data.expiresInDays > 0 ? new Date(Date.now() + data.expiresInDays * 864e5).toISOString() : null;
	const { data: row, error } = await supabase.from("api_tokens").insert({
		client_id: data.clientId,
		name: data.name?.trim() || "Production token",
		token_hash: hash,
		token_prefix: prefix,
		scopes,
		rate_limit_per_minute: Math.min(Math.max(data.rateLimit ?? 60, 1), 600),
		expires_at: expiresAt,
		created_by: userId
	}).select("id, token_prefix, scopes, expires_at, rate_limit_per_minute").single();
	if (error) throw new Error(error.message);
	return {
		token,
		record: row
	};
});
var revokeApiToken_createServerFn_handler = createServerRpc({
	id: "acb899bf68d07f200ef0ef37cec2eca4e3ef1ed10e3ee210833af652a6be64a0",
	name: "revokeApiToken",
	filename: "src/lib/api-admin.functions.ts"
}, (opts) => revokeApiToken.__executeServer(opts));
var revokeApiToken = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => input).handler(revokeApiToken_createServerFn_handler, async ({ data, context }) => {
	await assertAdmin(context);
	const { supabase } = context;
	const { error } = await supabase.from("api_tokens").update({ revoked_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", data.id);
	if (error) throw new Error(error.message);
	return { ok: true };
});
//#endregion
export { createApiClient_createServerFn_handler, createApiToken_createServerFn_handler, deleteApiClient_createServerFn_handler, listApiClients_createServerFn_handler, revokeApiToken_createServerFn_handler, updateApiClient_createServerFn_handler };
