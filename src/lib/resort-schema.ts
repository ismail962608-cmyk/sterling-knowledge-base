import type { Database } from "@/integrations/supabase/types";

export type Tables = Database["public"]["Tables"];

export type DetailTable =
  | "resort_rooms"
  | "resort_dining"
  | "resort_banquets"
  | "resort_banquet_charges"
  | "resort_activities"
  | "resort_places"
  | "resort_cities"
  | "resort_seasonality"
  | "resort_contacts"
  | "resort_faqs"
  | "resort_gallery"
  | "resort_compset";

export type FieldType = "text" | "textarea" | "number" | "boolean" | "image" | "list";

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  /** show this field in the compact list/table view of the microsite */
  primary?: boolean;
  suffix?: string;
};

export type TableSpec = {
  table: DetailTable;
  label: string;
  /** label used for a single row, e.g. "room" */
  singular: string;
  fields: Field[];
};

export type TabKey =
  | "overview"
  | "destination"
  | "rooms"
  | "dining"
  | "banquets"
  | "activities"
  | "nearby"
  | "seasonality"
  | "contacts"
  | "faqs"
  | "gallery";

export type TabSpec = {
  key: TabKey;
  label: string;
  /** profile fields rendered above any tables */
  profileFields?: Field[];
  tables?: TableSpec[];
};

const t = (key: string, label: string, extra: Partial<Field> = {}): Field => ({
  key,
  label,
  type: "text",
  ...extra,
});
const num = (key: string, label: string, extra: Partial<Field> = {}): Field => ({
  key,
  label,
  type: "number",
  ...extra,
});
const bool = (key: string, label: string): Field => ({ key, label, type: "boolean" });
const area = (key: string, label: string): Field => ({ key, label, type: "textarea" });

export const ROOMS: TableSpec = {
  table: "resort_rooms",
  label: "Room categories",
  singular: "room category",
  fields: [
    t("name", "Room name", { primary: true }),
    num("inventory", "Inventory", { primary: true }),
    t("view", "View", { primary: true }),
    num("total_size_sqft", "Total size", { primary: true, suffix: "sq ft" }),
    num("bedroom_size_sqft", "Bedroom size", { suffix: "sq ft" }),
    num("king_beds", "King beds"),
    num("queen_beds", "Queen beds"),
    num("twin_beds", "Twin beds"),
    t("max_occupancy", "Max occupancy", { primary: true }),
    bool("balcony", "Balcony"),
    area("amenities", "Amenities"),
    area("description", "Description"),
  ],
};

export const DINING: TableSpec = {
  table: "resort_dining",
  label: "Restaurants & bars",
  singular: "outlet",
  fields: [
    t("name", "Outlet name", { primary: true }),
    t("outlet_type", "Type", { primary: true }),
    t("cuisine", "Cuisine", { primary: true }),
    t("timing", "Timing", { primary: true }),
    t("location", "Location"),
    t("service_style", "Service style"),
    num("covers", "Covers"),
    num("avg_spend", "Average spend", { suffix: "INR" }),
    t("buffet_price", "Buffet price"),
    t("entertainment", "Entertainment"),
    area("usp", "USP"),
    area("remarks", "Remarks"),
  ],
};

export const BANQUETS: TableSpec = {
  table: "resort_banquets",
  label: "Banquet venues",
  singular: "venue",
  fields: [
    t("name", "Venue name", { primary: true }),
    t("location", "Location", { primary: true }),
    num("area_sqft", "Area", { primary: true, suffix: "sq ft" }),
    num("length_ft", "Length", { suffix: "ft" }),
    num("breadth_ft", "Breadth", { suffix: "ft" }),
    num("height_ft", "Height", { suffix: "ft" }),
    num("theater", "Theatre", { primary: true }),
    num("classroom", "Classroom", { primary: true }),
    num("round_table", "Round table"),
    num("cluster", "Cluster"),
    num("u_shape", "U-shape"),
    bool("lawn_attached", "Lawn attached"),
    bool("washroom_attached", "Washroom attached"),
    num("prefunction_sqft", "Pre-function area", { suffix: "sq ft" }),
  ],
};

export const BANQUET_CHARGES: TableSpec = {
  table: "resort_banquet_charges",
  label: "Banqueting charges",
  singular: "charge",
  fields: [
    t("head", "Head", { primary: true }),
    t("charge", "Charge", { primary: true }),
    t("gst", "GST", { primary: true }),
  ],
};

export const ACTIVITIES: TableSpec = {
  table: "resort_activities",
  label: "Activities & experiences",
  singular: "activity",
  fields: [
    t("name", "Activity", { primary: true }),
    t("category", "Category", { primary: true }),
    t("charge", "Charge", { primary: true }),
    t("duration", "Duration", { primary: true }),
    t("timing", "Timing"),
    num("min_pax", "Min pax"),
    num("max_pax", "Max pax"),
    area("description", "Description"),
  ],
};

export const PLACES: TableSpec = {
  table: "resort_places",
  label: "Places to visit",
  singular: "place",
  fields: [
    t("name", "Place", { primary: true }),
    t("distance_km", "Distance", { primary: true, suffix: "km" }),
    t("duration", "Duration", { primary: true }),
    t("cost_pp", "Cost per person", { primary: true }),
    area("description", "Description"),
    area("remarks", "Remarks"),
  ],
};

export const CITIES: TableSpec = {
  table: "resort_cities",
  label: "Feeder cities & connectivity",
  singular: "city",
  fields: [
    t("city", "City", { primary: true }),
    t("distance_km", "Distance", { primary: true, suffix: "km" }),
    t("travel_time", "Travel time", { primary: true }),
    t("transport", "Transport", { primary: true }),
  ],
};

export const SEASONALITY: TableSpec = {
  table: "resort_seasonality",
  label: "Month-by-month seasonality",
  singular: "month",
  fields: [
    t("month", "Month", { primary: true }),
    num("month_no", "Month no."),
    t("season_type", "Season", { primary: true }),
    num("min_temp", "Min temp", { primary: true, suffix: "°C" }),
    num("max_temp", "Max temp", { primary: true, suffix: "°C" }),
    bool("snowfall", "Snowfall"),
    t("wear", "What to wear"),
    area("highlight", "Highlight"),
  ],
};

export const CONTACTS: TableSpec = {
  table: "resort_contacts",
  label: "Key contacts",
  singular: "contact",
  fields: [
    t("name", "Name", { primary: true }),
    t("designation", "Designation", { primary: true }),
    t("mobile", "Mobile", { primary: true }),
    t("email", "Email", { primary: true }),
    bool("is_spoc", "Primary SPOC"),
  ],
};

export const FAQS: TableSpec = {
  table: "resort_faqs",
  label: "Frequently asked questions",
  singular: "question",
  fields: [t("question", "Question", { primary: true }), area("answer", "Answer")],
};

export const GALLERY: TableSpec = {
  table: "resort_gallery",
  label: "Gallery images",
  singular: "image",
  fields: [
    { key: "image_path", label: "Image", type: "image", primary: true },
    t("category", "Category", { primary: true }),
    t("caption", "Caption", { primary: true }),
  ],
};

export const COMPSET: TableSpec = {
  table: "resort_compset",
  label: "Competition set",
  singular: "competitor",
  fields: [
    t("name", "Hotel", { primary: true }),
    t("distance", "Distance", { primary: true }),
    area("usp", "Their USP"),
    area("we_win_on", "We win on"),
  ],
};

/** resort_profile is a single row per resort — grouped per tab */
export const OVERVIEW_PROFILE: Field[] = [
  t("star_category", "Star category"),
  num("total_rooms", "Total rooms"),
  t("total_area", "Total area"),
  area("resort_brief", "Resort brief"),
  { key: "usp_points", label: "USP points", type: "list" },
  t("check_in", "Check-in"),
  t("check_out", "Check-out"),
  bool("has_pool", "Swimming pool"),
  bool("has_spa", "Spa"),
  t("wifi", "Wi-Fi"),
  t("parking", "Parking"),
  t("driver_accommodation", "Driver accommodation"),
  t("pet_policy", "Pet policy"),
  t("smoking_policy", "Smoking policy"),
  t("weddings", "Weddings"),
  t("senior_friendly", "Senior friendly"),
  t("handicap_friendly", "Accessibility"),
  t("hospital_distance", "Nearest hospital"),
  t("doctor_response", "Doctor response"),
  { key: "dos_donts", label: "Do's & don'ts", type: "list" },
  t("resort_video_url", "Resort video URL"),
  t("fact_sheet_url", "Fact sheet URL"),
];

export const DESTINATION_PROFILE: Field[] = [
  area("destination_brief", "Destination brief"),
  area("how_to_reach", "How to reach"),
  area("approach_note", "Approach note"),
  t("destination_video_url", "Destination video URL"),
];

export const TABS: TabSpec[] = [
  { key: "overview", label: "Overview", profileFields: OVERVIEW_PROFILE },
  { key: "destination", label: "Destination", profileFields: DESTINATION_PROFILE, tables: [CITIES] },
  { key: "rooms", label: "Rooms", tables: [ROOMS] },
  { key: "dining", label: "Dining", tables: [DINING] },
  { key: "banquets", label: "Banquets", tables: [BANQUETS, BANQUET_CHARGES] },
  { key: "activities", label: "Activities", tables: [ACTIVITIES] },
  { key: "nearby", label: "Nearby", tables: [PLACES, COMPSET] },
  { key: "seasonality", label: "Seasonality", tables: [SEASONALITY] },
  { key: "contacts", label: "Contacts", tables: [CONTACTS] },
  { key: "faqs", label: "FAQs", tables: [FAQS] },
  { key: "gallery", label: "Gallery", tables: [GALLERY] },
];

export const ALL_TABLES: TableSpec[] = TABS.flatMap((tab) => tab.tables ?? []);

export function emptyRow(spec: TableSpec): Record<string, unknown> {
  const row: Record<string, unknown> = {};
  for (const f of spec.fields) {
    row[f.key] = f.type === "number" ? 0 : f.type === "boolean" ? false : "";
  }
  return row;
}

export function displayValue(field: Field, value: unknown): string {
  if (field.type === "boolean") return value ? "Yes" : "No";
  if (value === null || value === undefined || value === "") return "—";
  if (field.type === "number" && Number(value) === 0) return "—";
  return field.suffix ? `${String(value)} ${field.suffix}` : String(value);
}
