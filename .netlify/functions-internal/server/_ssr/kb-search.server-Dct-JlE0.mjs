import { n as supabaseAdmin } from "./client.server-By6y98ig.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/kb-search.server-Dct-JlE0.js
var CHILD_TABLES = [
	{
		table: "resort_rooms",
		label: "Rooms",
		keys: [
			"name",
			"view",
			"max_occupancy",
			"inventory",
			"total_size_sqft",
			"amenities"
		]
	},
	{
		table: "resort_dining",
		label: "Dining",
		keys: [
			"name",
			"outlet_type",
			"cuisine",
			"timing",
			"buffet_price",
			"usp"
		]
	},
	{
		table: "resort_activities",
		label: "Activities",
		keys: [
			"name",
			"category",
			"charge",
			"duration",
			"timing",
			"description"
		]
	},
	{
		table: "resort_banquets",
		label: "Banquets",
		keys: [
			"name",
			"area_sqft",
			"theater",
			"classroom",
			"location"
		]
	},
	{
		table: "resort_places",
		label: "Nearby places",
		keys: [
			"name",
			"distance_km",
			"duration",
			"cost_pp"
		]
	},
	{
		table: "resort_cities",
		label: "Feeder cities",
		keys: [
			"city",
			"distance_km",
			"travel_time",
			"transport"
		]
	},
	{
		table: "resort_seasonality",
		label: "Seasonality",
		keys: [
			"month",
			"season_type",
			"min_temp",
			"max_temp",
			"wear"
		]
	},
	{
		table: "resort_faqs",
		label: "FAQs",
		keys: ["question", "answer"]
	},
	{
		table: "resort_contacts",
		label: "Contacts",
		keys: [
			"name",
			"designation",
			"mobile",
			"email"
		]
	}
];
function line(row, keys) {
	return keys.map((k) => {
		const v = row[k];
		if (v === null || v === void 0 || v === "" || v === 0) return "";
		return `${k}: ${String(v)}`;
	}).filter(Boolean).join(", ");
}
var tokenise = (q) => q.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 2);
/** Lightweight retrieval over the resort knowledge base. */
async function searchKnowledge(query, resortHint, client = supabaseAdmin) {
	const { data: resorts } = await client.from("resorts").select("id,slug,name,city,state,zone,summary,address,contact").eq("is_active", true);
	const all = resorts ?? [];
	const terms = tokenise(`${query} ${resortHint ?? ""}`);
	const scored = all.map((r) => {
		const haystack = `${r.name} ${r.city} ${r.state} ${r.zone}`.toLowerCase();
		return {
			resort: r,
			score: terms.reduce((acc, t) => acc + (haystack.includes(t) ? 3 : 0), 0)
		};
	}).sort((a, b) => b.score - a.score);
	const top = (scored[0]?.score ?? 0) > 0 ? scored.filter((s) => s.score > 0).slice(0, 3) : scored.slice(0, 4);
	const hits = [];
	for (const { resort } of top) {
		const [profileRes, ...childRes] = await Promise.all([client.from("resort_profile").select("*").eq("resort_id", resort.id).maybeSingle(), ...CHILD_TABLES.map((spec) => client.from(spec.table).select("*").eq("resort_id", resort.id).limit(14))]);
		const parts = [];
		const profile = profileRes.data;
		if (profile) {
			parts.push(`Profile — ${line(profile, [
				"star_category",
				"total_rooms",
				"total_area",
				"check_in",
				"check_out",
				"resort_brief",
				"destination_brief",
				"how_to_reach",
				"pet_policy",
				"wifi",
				"parking",
				"hospital_distance"
			])}`);
			const usp = profile["usp_points"];
			if (Array.isArray(usp) && usp.length) parts.push(`USPs — ${usp.join(" | ")}`);
		}
		CHILD_TABLES.forEach((spec, i) => {
			const rows = childRes[i]?.data ?? [];
			if (!rows.length) return;
			parts.push(`${spec.label} —\n${rows.map((row) => `  • ${line(row, spec.keys)}`).join("\n")}`);
		});
		hits.push({
			slug: resort.slug,
			name: resort.name,
			city: resort.city,
			state: resort.state,
			zone: resort.zone,
			summary: resort.summary,
			facts: parts.join("\n")
		});
	}
	return hits;
}
async function findImages(query, resortHint, client = supabaseAdmin) {
	const { data: resorts } = await client.from("resorts").select("id,slug,name,hero_image_url").eq("is_active", true);
	const all = resorts ?? [];
	const generic = /* @__PURE__ */ new Set([
		"sterling",
		"resort",
		"resorts",
		"hotel",
		"show",
		"image",
		"images",
		"photo",
		"photos"
	]);
	const hintTerms = tokenise(resortHint ?? query).filter((t) => !generic.has(t));
	const matching = all.filter((r) => hintTerms.some((t) => r.name.toLowerCase().includes(t)));
	const pool = matching.length ? matching : all.slice(0, 3);
	if (pool.length === 0) return [];
	const { data: gallery } = await client.from("resort_gallery").select("image_path,caption,category,resort_id").in("resort_id", pool.map((r) => r.id)).neq("image_path", "").limit(120);
	const nameById = new Map(pool.map((r) => [r.id, r]));
	const qTerms = tokenise(query);
	const rows = (gallery ?? []).map((g) => {
		const resort = nameById.get(g.resort_id);
		const text = `${g.category ?? ""} ${g.caption ?? ""}`.toLowerCase();
		return {
			score: qTerms.reduce((acc, t) => acc + (text.includes(t) ? 2 : 0), 0),
			hit: {
				path: g.image_path,
				caption: g.caption ?? "",
				category: g.category ?? "",
				resortName: resort?.name ?? "",
				resortSlug: resort?.slug ?? ""
			}
		};
	});
	const scored = rows.filter((r) => r.score > 0);
	const chosen = (scored.length ? scored : rows).sort((a, b) => b.score - a.score).slice(0, 8);
	if (chosen.length) return chosen.map((c) => c.hit);
	return pool.filter((r) => r.hero_image_url).slice(0, 4).map((r) => ({
		path: r.hero_image_url,
		caption: `${r.name} — hero image`,
		category: "Hero",
		resortName: r.name,
		resortSlug: r.slug
	}));
}
async function resortIndex(client = supabaseAdmin) {
	const { data } = await client.from("resorts").select("name,slug,city,state,zone,is_published").eq("is_active", true).order("name");
	return data ?? [];
}
//#endregion
export { findImages, resortIndex, searchKnowledge };
