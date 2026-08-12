import { a as TOKEN_PREFIX, r as SECTION_KEYS, t as API_SECTIONS } from "./api-access-DAm06mot.mjs";
import { createHash, randomBytes } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/api-gateway.server-y4uYzWgM.js
/** Server-only implementation of the partner metadata API. Never import from the browser. */
function hashToken(token) {
	return createHash("sha256").update(token.trim()).digest("hex");
}
function generateToken() {
	const secret = randomBytes(24).toString("hex");
	const token = `${TOKEN_PREFIX}${secret}`;
	return {
		token,
		hash: hashToken(token),
		prefix: token.slice(0, 16)
	};
}
function bearerFrom(request) {
	const auth = request.headers.get("authorization") ?? "";
	if (auth.toLowerCase().startsWith("bearer ")) return auth.slice(7).trim();
	return request.headers.get("x-api-key")?.trim() ?? "";
}
async function authenticate(token) {
	if (!token) return {
		status: 401,
		error: "missing_token",
		message: "Provide your API token as 'Authorization: Bearer sth_live_...'."
	};
	const { supabaseAdmin } = await import("./client.server-By6y98ig.mjs").then((n) => n.t).then((n) => n.t);
	const { data, error } = await supabaseAdmin.from("api_tokens").select("id, client_id, scopes, rate_limit_per_minute, expires_at, revoked_at, request_count, api_clients(id, name, is_active, allowed_resort_ids)").eq("token_hash", hashToken(token)).maybeSingle();
	if (error || !data) return {
		status: 401,
		error: "invalid_token",
		message: "This API token is not recognised."
	};
	if (data.revoked_at) return {
		status: 401,
		error: "token_revoked",
		message: "This API token has been revoked."
	};
	if (data.expires_at && new Date(data.expires_at).getTime() < Date.now()) return {
		status: 401,
		error: "token_expired",
		message: "This API token has expired."
	};
	const client = data.api_clients;
	if (!client || !client.is_active) return {
		status: 403,
		error: "client_disabled",
		message: "This API client is disabled."
	};
	return {
		tokenId: data.id,
		clientId: client.id,
		clientName: client.name,
		scopes: (data.scopes ?? []).filter((s) => SECTION_KEYS.includes(s)),
		allowedResortIds: client.allowed_resort_ids ?? [],
		rateLimit: data.rate_limit_per_minute ?? 60
	};
}
/** Sliding one-minute window counted from the request log. */
async function checkRateLimit(ctx) {
	const { supabaseAdmin } = await import("./client.server-By6y98ig.mjs").then((n) => n.t).then((n) => n.t);
	const since = (/* @__PURE__ */ new Date(Date.now() - 6e4)).toISOString();
	const { count } = await supabaseAdmin.from("api_request_log").select("id", {
		count: "exact",
		head: true
	}).eq("token_id", ctx.tokenId).gte("created_at", since);
	return {
		allowed: (count ?? 0) < ctx.rateLimit,
		used: count ?? 0
	};
}
async function logRequest(input) {
	const { supabaseAdmin } = await import("./client.server-By6y98ig.mjs").then((n) => n.t).then((n) => n.t);
	await supabaseAdmin.from("api_request_log").insert({
		token_id: input.ctx?.tokenId ?? null,
		client_id: input.ctx?.clientId ?? null,
		path: input.path.slice(0, 500),
		method: input.method,
		status_code: input.status,
		duration_ms: Math.round(input.durationMs),
		ip_address: input.ip.slice(0, 80),
		user_agent: input.userAgent.slice(0, 300)
	});
	if (input.ctx) await supabaseAdmin.from("api_tokens").update({ last_used_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", input.ctx.tokenId);
}
var RESORT_COLUMNS = "id, slug, name, zone, state, city, address, contact, summary, hero_image_url, tags, updated_at";
/** Which sections were asked for, restricted to what the token may see. */
function resolveSections(requested, scopes) {
	if (!requested || requested === "all") return scopes;
	const asked = requested.split(",").map((s) => s.trim()).filter(Boolean);
	const invalid = asked.filter((s) => !SECTION_KEYS.includes(s));
	const denied = asked.filter((s) => SECTION_KEYS.includes(s) && !scopes.includes(s));
	return {
		asked: asked.filter((s) => scopes.includes(s)),
		invalid,
		denied
	};
}
async function listResorts(opts) {
	const { supabaseAdmin } = await import("./client.server-By6y98ig.mjs").then((n) => n.t).then((n) => n.t);
	let query = supabaseAdmin.from("resorts").select(RESORT_COLUMNS, { count: "exact" }).eq("is_published", true).eq("is_active", true).order("name");
	if (opts.ctx.allowedResortIds.length) query = query.in("id", opts.ctx.allowedResortIds);
	if (opts.zone) query = query.eq("zone", opts.zone);
	if (opts.state) query = query.ilike("state", opts.state);
	if (opts.search) query = query.or(`name.ilike.%${opts.search}%,city.ilike.%${opts.search}%`);
	const { data, count, error } = await query.range(opts.offset, opts.offset + opts.limit - 1);
	if (error) throw new Error(error.message);
	const resorts = data ?? [];
	const withSections = opts.sections.length ? await Promise.all(resorts.map((r) => attachSections(r, opts.sections))) : resorts;
	return {
		data: withSections,
		total: count ?? withSections.length
	};
}
async function getResort(opts) {
	const { supabaseAdmin } = await import("./client.server-By6y98ig.mjs").then((n) => n.t).then((n) => n.t);
	let query = supabaseAdmin.from("resorts").select(RESORT_COLUMNS).eq("is_published", true).eq("is_active", true);
	query = opts.slug.includes("-") || !/^[0-9a-f-]{36}$/i.test(opts.slug) ? query.eq("slug", opts.slug) : query.eq("id", opts.slug);
	const { data, error } = await query.maybeSingle();
	if (error) throw new Error(error.message);
	if (!data) return null;
	const resort = data;
	if (opts.ctx.allowedResortIds.length && !opts.ctx.allowedResortIds.includes(resort.id)) return null;
	return attachSections(resort, opts.sections);
}
async function attachSections(resort, sections) {
	const { supabaseAdmin } = await import("./client.server-By6y98ig.mjs").then((n) => n.t).then((n) => n.t);
	const specs = API_SECTIONS.filter((s) => sections.includes(s.key) && s.table);
	const db = supabaseAdmin;
	const results = await Promise.all(specs.map(async (spec) => {
		const table = spec.table;
		let q = db.from(table).select("*").eq("resort_id", resort.id);
		if (table === "resort_reviews") q = q.eq("status", "approved");
		if (table === "resort_seasonality") q = q.order("month_no");
		else if (table !== "resort_profile") q = q.order("sort_order");
		const { data } = await q;
		return [spec.key, data ?? []];
	}));
	const out = { ...resort };
	for (const [key, rows] of results) {
		const cleaned = rows.map(strip);
		out[key] = key === "profile" ? cleaned[0] ?? null : cleaned;
	}
	return out;
}
var INTERNAL_FIELDS = /* @__PURE__ */ new Set([
	"resort_id",
	"created_by",
	"updated_by",
	"reviewed_by",
	"reviewed_at",
	"review_note",
	"status"
]);
function strip(row) {
	const out = {};
	for (const [k, v] of Object.entries(row)) if (!INTERNAL_FIELDS.has(k)) out[k] = v;
	return out;
}
//#endregion
export { authenticate, bearerFrom, checkRateLimit, generateToken, getResort, listResorts, logRequest, resolveSections };
