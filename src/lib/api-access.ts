/** Shared, browser-safe definitions for the partner metadata API. */

export type ApiSection = {
  key: string;
  label: string;
  table: string | null;
  description: string;
};

/** Every data section a token can be scoped to. Core resort fields are always included. */
export const API_SECTIONS: ApiSection[] = [
  {
    key: "profile",
    label: "Resort profile",
    table: "resort_profile",
    description:
      "Star category, room count, area, destination and resort briefs, USPs, policies, check-in/out.",
  },
  {
    key: "rooms",
    label: "Room categories",
    table: "resort_rooms",
    description: "Inventory, bedding, sizes, views, occupancy and amenities per category.",
  },
  {
    key: "dining",
    label: "Dining outlets",
    table: "resort_dining",
    description: "Outlets, timings, covers, cuisine, buffet pricing and average spend.",
  },
  {
    key: "banquets",
    label: "Banquets and venues",
    table: "resort_banquets",
    description: "Halls and lawns with dimensions and seating capacities by layout.",
  },
  {
    key: "banquet_charges",
    label: "Banquet charges",
    table: "resort_banquet_charges",
    description: "Rental, buffet and add-on charges with applicable GST.",
  },
  {
    key: "activities",
    label: "Activities",
    table: "resort_activities",
    description: "Activity centre, adventure, wellness and team-building programmes.",
  },
  {
    key: "places",
    label: "Places of interest",
    table: "resort_places",
    description: "Nearby attractions with distance, duration and indicative cost per person.",
  },
  {
    key: "cities",
    label: "Feeder cities",
    table: "resort_cities",
    description: "Source cities with distance, travel time and transport mode.",
  },
  {
    key: "seasonality",
    label: "Seasonality",
    table: "resort_seasonality",
    description: "Month-wise season type, temperature range, snowfall and recommended wear.",
  },
  {
    key: "contacts",
    label: "Key contacts",
    table: "resort_contacts",
    description: "Resort SPOC and departmental contacts. Contains personal contact details.",
  },
  {
    key: "faqs",
    label: "FAQs",
    table: "resort_faqs",
    description: "Frequently asked questions with approved answers.",
  },
  {
    key: "gallery",
    label: "Photo gallery",
    table: "resort_gallery",
    description: "Image references by category with captions.",
  },
  {
    key: "compset",
    label: "Competitive set",
    table: "resort_compset",
    description: "Competing hotels, their USP and where we win. Commercially sensitive.",
  },
  {
    key: "reviews",
    label: "Guest reviews",
    table: "resort_reviews",
    description: "Approved guest reviews with rating, source and stay period.",
  },
];

export const SECTION_KEYS = API_SECTIONS.map((s) => s.key);

/** Sections granted when a token is created without an explicit selection. */
export const DEFAULT_SCOPES = [
  "profile",
  "rooms",
  "dining",
  "activities",
  "places",
  "cities",
  "seasonality",
  "faqs",
  "gallery",
];

/** Sections we recommend withholding from third parties by default. */
export const SENSITIVE_SECTIONS = ["contacts", "compset", "banquet_charges"];

export const TOKEN_PREFIX = "sth_live_";

export function sectionLabel(key: string) {
  return API_SECTIONS.find((s) => s.key === key)?.label ?? key;
}