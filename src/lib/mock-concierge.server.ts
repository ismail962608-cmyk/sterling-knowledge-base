/**
 * Offline "Sterling Concierge" simulator.
 * No AI model is involved — replies are composed deterministically from the
 * resort knowledge base so the assistant works with mock data alone.
 */
import { findImages, searchKnowledge, type ImageHit, type ResortHit } from "@/lib/kb-search.server";

export type MockPlan = {
  query: string;
  resortHint?: string | undefined;
  wantsImages: boolean;
  topics: string[];
};

const TOPIC_MAP: Array<{ label: string; words: string[] }> = [
  { label: "Rooms", words: ["room", "rooms", "suite", "occupancy", "accommodation", "villa"] },
  { label: "Dining", words: ["dining", "restaurant", "food", "cuisine", "buffet", "breakfast", "bar"] },
  { label: "Activities", words: ["activity", "activities", "things", "kids", "adventure", "spa", "pool"] },
  { label: "Banquets", words: ["banquet", "conference", "mice", "event", "wedding", "hall", "meeting"] },
  { label: "Nearby places", words: ["nearby", "places", "sightseeing", "attraction", "excursion"] },
  { label: "Feeder cities", words: ["distance", "reach", "drive", "airport", "connectivity", "city", "travel"] },
  { label: "Seasonality", words: ["season", "weather", "month", "months", "temperature", "pack", "wear", "visit"] },
  { label: "FAQs", words: ["faq", "policy", "policies", "pet", "check", "wifi", "parking"] },
  { label: "Contacts", words: ["contact", "phone", "mobile", "email", "manager", "reach out"] },
];

const IMAGE_WORDS = ["image", "images", "photo", "photos", "picture", "pictures", "visual", "show me", "gallery", "look like"];

export function planFor(query: string, resortNames: string[]): MockPlan {
  const q = query.toLowerCase();
  const wantsImages = IMAGE_WORDS.some((w) => q.includes(w));
  const resortHint = resortNames.find((n) => {
    const tail = n.toLowerCase().replace(/^sterling\s+/, "");
    return q.includes(n.toLowerCase()) || (tail.length > 3 && q.includes(tail));
  });
  const topics = TOPIC_MAP.filter((t) => t.words.some((w) => q.includes(w))).map((t) => t.label);
  return { query, resortHint, wantsImages, topics };
}

/** Split the flattened facts blob back into labelled sections. */
function sections(facts: string) {
  const out: Array<{ label: string; body: string }> = [];
  for (const block of facts.split(/\n(?=[A-Z][A-Za-z ]+ —)/)) {
    const idx = block.indexOf("—");
    if (idx === -1) continue;
    out.push({ label: block.slice(0, idx).trim(), body: block.slice(idx + 1).trim() });
  }
  return out;
}

/** Turn "name: Classic Room, view: Garden" into "**Classic Room** — Garden view". */
function prettify(line: string) {
  const pairs = line
    .split(/,\s(?=[a-z_]+:\s)/)
    .map((chunk) => {
      const i = chunk.indexOf(": ");
      if (i === -1) return { key: "", value: chunk.trim() };
      return { key: chunk.slice(0, i).trim(), value: chunk.slice(i + 2).trim() };
    })
    .filter((p) => p.value);
  if (!pairs.length) return line;
  const head = pairs[0]!;
  const rest = pairs
    .slice(1)
    .map((p) => (p.key ? `${p.key.replace(/_/g, " ")}: ${p.value}` : p.value))
    .join(" · ");
  return rest ? `**${head.value}** — ${rest}` : `**${head.value}**`;
}

function bullets(body: string, max: number) {
  const lines = body
    .split("\n")
    .map((l) => l.replace(/^\s*•\s*/, "").trim())
    .filter(Boolean);
  return lines.slice(0, max).map((l) => `- ${prettify(l)}`);
}

function describeResort(hit: ResortHit, topics: string[]) {
  const lines: string[] = [];
  lines.push(`### [${hit.name}](/resorts/${hit.slug})`);
  lines.push(`${hit.city}, ${hit.state} · ${hit.zone} zone`);
  if (hit.summary) lines.push("", hit.summary);

  const all = sections(hit.facts);
  const wanted = topics.length ? all.filter((s) => topics.includes(s.label)) : [];
  const chosen = (wanted.length ? wanted : all.filter((s) => s.label !== "Contacts")).slice(0, 3);

  for (const section of chosen) {
    lines.push("", `**${section.label}**`);
    if (section.label === "Profile") {
      lines.push(...bullets(section.body.split(", ").join("\n• "), 8));
    } else {
      lines.push(...bullets(section.body, 6));
    }
  }
  return lines.join("\n");
}

export function composeAnswer(plan: MockPlan, hits: ResortHit[], images: ImageHit[]) {
  if (!hits.length && !images.length) {
    return "I could not find anything in the knowledge base for that. Try naming a resort — for example *Sterling Corbett* — or ask about rooms, dining, banquets, activities, connectivity or seasonality.";
  }

  const parts: string[] = [];
  const scope = plan.resortHint ?? hits[0]?.name;

  if (plan.wantsImages && images.length) {
    parts.push(
      `Here are ${images.length} photograph${images.length === 1 ? "" : "s"} from the media library${scope ? ` for **${scope}**` : ""}.`,
    );
  } else if (hits.length === 1) {
    parts.push(`Here's what the knowledge base holds on **${hits[0]!.name}**.`);
  } else if (hits.length) {
    parts.push(`I found ${hits.length} resorts that match — details below.`);
  }

  for (const hit of hits.slice(0, plan.wantsImages ? 1 : 3)) {
    parts.push("", describeResort(hit, plan.topics));
  }

  parts.push(
    "",
    plan.wantsImages
      ? "_Want the same shots for another resort, or a specific area such as banquets or the pool?_"
      : "_Ask for photographs of any of these, or drill into rooms, dining, banquets or seasonality._",
  );

  return parts.join("\n");
}

export async function simulateConcierge(query: string, resortNames: string[]) {
  const plan = planFor(query, resortNames);
  const found = await searchKnowledge(plan.query, plan.resortHint);
  const hits = plan.resortHint
    ? (found.filter((h) => h.name === plan.resortHint).length
        ? found.filter((h) => h.name === plan.resortHint)
        : found)
    : found;
  const images = plan.wantsImages ? await findImages(plan.query, plan.resortHint ?? hits[0]?.name) : [];
  return { plan, hits, images, text: composeAnswer(plan, hits, images) };
}
