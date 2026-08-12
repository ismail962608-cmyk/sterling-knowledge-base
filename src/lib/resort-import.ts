import * as XLSX from "xlsx";
import { supabase } from "@/integrations/supabase/client";
import {
  ALL_TABLES,
  DESTINATION_PROFILE,
  OVERVIEW_PROFILE,
  type DetailTable,
  type Field,
  type TableSpec,
} from "@/lib/resort-schema";

export type ResortBase = {
  name: string;
  slug: string;
  city: string;
  state: string;
  zone: string;
  summary: string;
  address: string;
  contact: string;
};

export type ParsedImport = {
  base: ResortBase;
  profile: Record<string, unknown>;
  tables: Partial<Record<DetailTable, Record<string, unknown>[]>>;
  issues: string[];
};

const PROFILE_FIELDS: Field[] = [...OVERVIEW_PROFILE, ...DESTINATION_PROFILE];

const norm = (v: unknown) =>
  String(v ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

export function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Sheet-name aliases so partners can name tabs naturally. */
const SHEET_ALIASES: Record<string, DetailTable> = {
  rooms: "resort_rooms",
  roomcategories: "resort_rooms",
  accommodation: "resort_rooms",
  dining: "resort_dining",
  restaurants: "resort_dining",
  restaurantsbars: "resort_dining",
  banquets: "resort_banquets",
  banquetvenues: "resort_banquets",
  banquetcharges: "resort_banquet_charges",
  banquetingcharges: "resort_banquet_charges",
  activities: "resort_activities",
  experiences: "resort_activities",
  places: "resort_places",
  placestovisit: "resort_places",
  nearby: "resort_places",
  cities: "resort_cities",
  feedercities: "resort_cities",
  connectivity: "resort_cities",
  seasonality: "resort_seasonality",
  weather: "resort_seasonality",
  contacts: "resort_contacts",
  keycontacts: "resort_contacts",
  faqs: "resort_faqs",
  faq: "resort_faqs",
  gallery: "resort_gallery",
  compset: "resort_compset",
  competition: "resort_compset",
};

function specFor(table: DetailTable): TableSpec | undefined {
  return ALL_TABLES.find((s) => s.table === table);
}

function coerce(field: Field, raw: unknown): unknown {
  if (raw === undefined || raw === null || raw === "") return undefined;
  if (field.type === "number") {
    const n = Number(String(raw).replace(/[^0-9.-]/g, ""));
    return Number.isFinite(n) ? n : undefined;
  }
  if (field.type === "boolean") return /^(y|yes|true|1|available)/i.test(String(raw).trim());
  if (field.type === "list")
    return String(raw)
      .split(/\r?\n|;|\u2022/)
      .map((s) => s.trim())
      .filter(Boolean);
  return String(raw).trim();
}

function matchField(fields: Field[], header: unknown): Field | undefined {
  const h = norm(header);
  if (!h) return undefined;
  return fields.find((f) => norm(f.key) === h || norm(f.label) === h);
}

function readKeyValueSheet(sheet: XLSX.WorkSheet) {
  const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, blankrows: false });
  const out = new Map<string, unknown>();
  for (const row of rows) {
    const key = norm(row?.[0]);
    if (!key) continue;
    const value = row?.[1];
    if (value !== undefined && value !== "") out.set(key, value);
  }
  return out;
}

function readTableSheet(sheet: XLSX.WorkSheet, spec: TableSpec) {
  const raw = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: "" });
  const rows: Record<string, unknown>[] = [];
  raw.forEach((line, i) => {
    const row: Record<string, unknown> = {};
    for (const [header, value] of Object.entries(line)) {
      const field = matchField(spec.fields, header);
      if (!field) continue;
      const v = coerce(field, value);
      if (v !== undefined) row[field.key] = v;
    }
    if (Object.keys(row).length > 0) rows.push({ ...row, sort_order: i + 1 });
  });
  return rows;
}

const BASE_KEYS: Record<keyof ResortBase, string[]> = {
  name: ["resortname", "name", "hotelname", "property"],
  slug: ["slug", "urlslug"],
  city: ["city", "location", "nearestcity"],
  state: ["state"],
  zone: ["zone", "region"],
  summary: ["summary", "resortbrief", "brief", "about"],
  address: ["address", "resortaddress"],
  contact: ["contact", "phone", "resortcontact", "mobile"],
};

export async function parseResortWorkbook(file: File): Promise<ParsedImport> {
  const buffer = await file.arrayBuffer();
  const wb = XLSX.read(buffer, { type: "array" });
  const issues: string[] = [];

  const base: ResortBase = {
    name: "",
    slug: "",
    city: "",
    state: "",
    zone: "South",
    summary: "",
    address: "",
    contact: "",
  };
  const profile: Record<string, unknown> = {};
  const tables: Partial<Record<DetailTable, Record<string, unknown>[]>> = {};

  for (const sheetName of wb.SheetNames) {
    const sheet = wb.Sheets[sheetName];
    if (!sheet) continue;
    const key = norm(sheetName);

    if (key === "resort" || key === "overview" || key === "profile" || key === "resortdetails") {
      const kv = readKeyValueSheet(sheet);
      for (const [baseKey, aliases] of Object.entries(BASE_KEYS) as [
        keyof ResortBase,
        string[],
      ][]) {
        for (const alias of aliases) {
          const v = kv.get(alias);
          if (v !== undefined) {
            base[baseKey] = String(v).trim();
            break;
          }
        }
      }
      for (const field of PROFILE_FIELDS) {
        const v = kv.get(norm(field.key)) ?? kv.get(norm(field.label));
        const coerced = coerce(field, v);
        if (coerced !== undefined) profile[field.key] = coerced;
      }
      continue;
    }

    const table = SHEET_ALIASES[key];
    if (!table) {
      issues.push(`Sheet “${sheetName}” was skipped — no matching knowledge section.`);
      continue;
    }
    const spec = specFor(table);
    if (!spec) continue;
    const rows = readTableSheet(sheet, spec);
    if (rows.length === 0) issues.push(`Sheet “${sheetName}” had no readable rows.`);
    else tables[table] = rows;
  }

  if (!base.name)
    issues.push("No resort name found — add a “Resort name” row on the Resort sheet.");
  if (!base.slug && base.name) base.slug = slugify(base.name);

  return { base, profile, tables, issues };
}

export async function createResortFromImport(parsed: ParsedImport, heroImageUrl?: string | null) {
  const { data: resort, error } = await supabase
    .from("resorts")
    .insert({
      name: parsed.base.name,
      slug: parsed.base.slug || slugify(parsed.base.name),
      city: parsed.base.city,
      state: parsed.base.state,
      zone: parsed.base.zone || "South",
      summary: parsed.base.summary,
      address: parsed.base.address,
      contact: parsed.base.contact,
      is_published: false,
      ...(heroImageUrl ? { hero_image_url: heroImageUrl } : {}),
    })
    .select("id,slug")
    .single();
  if (error) throw error;

  const resortId = resort.id;

  if (Object.keys(parsed.profile).length > 0) {
    const { error: pErr } = await supabase
      .from("resort_profile")
      .insert({ resort_id: resortId, ...parsed.profile } as never);
    if (pErr) throw pErr;
  }

  for (const [table, rows] of Object.entries(parsed.tables) as [
    DetailTable,
    Record<string, unknown>[],
  ][]) {
    if (!rows?.length) continue;
    const payload = rows.map((r) => ({ ...r, resort_id: resortId }));
    const { error: tErr } = await supabase.from(table).insert(payload as never);
    if (tErr) throw tErr;
  }

  return resort;
}

/** Builds an .xlsx template that mirrors the knowledge-base schema. */
export function downloadImportTemplate() {
  const wb = XLSX.utils.book_new();

  const resortRows: unknown[][] = [
    ["Field", "Value"],
    ["Resort name", "Sterling Example Resort"],
    ["City", "Example City"],
    ["State", "Karnataka"],
    ["Zone", "South"],
    ["Summary", "One-paragraph positioning line for sales teams."],
    ["Address", "Full postal address"],
    ["Contact", "+91 00000 00000"],
    ...PROFILE_FIELDS.map((f) => [f.label, ""] as unknown[]),
  ];
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(resortRows), "Resort");

  const sheetNameFor: Partial<Record<DetailTable, string>> = {
    resort_rooms: "Rooms",
    resort_dining: "Dining",
    resort_banquets: "Banquets",
    resort_banquet_charges: "Banquet charges",
    resort_activities: "Activities",
    resort_places: "Places",
    resort_cities: "Cities",
    resort_seasonality: "Seasonality",
    resort_contacts: "Contacts",
    resort_faqs: "FAQs",
    resort_compset: "Compset",
  };

  for (const spec of ALL_TABLES) {
    const name = sheetNameFor[spec.table];
    if (!name) continue;
    const headers = spec.fields.map((f) => f.label);
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([headers]), name);
  }

  XLSX.writeFile(wb, "sterling-resort-import-template.xlsx");
}
