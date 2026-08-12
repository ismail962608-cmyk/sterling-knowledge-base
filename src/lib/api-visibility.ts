/** Maps resort content sections to how they are exposed on the partner API. */
import { API_SECTIONS, SENSITIVE_SECTIONS } from "@/lib/api-access";

export type Visibility = "external" | "restricted" | "internal";

export const VISIBILITY_LABEL: Record<Visibility, string> = {
  external: "Shared via API",
  restricted: "API — on request",
  internal: "Internal only",
};

export const VISIBILITY_HINT: Record<Visibility, string> = {
  external: "Included in the default token scopes, so partners receive this data.",
  restricted: "Sensitive: only shared when an admin explicitly grants the scope to a token.",
  internal: "Never returned by the API — visible to Sterling teams only.",
};

export const VISIBILITY_CLASS: Record<Visibility, string> = {
  external: "bg-success/15 text-success ring-1 ring-success/30",
  restricted: "bg-warning/15 text-warning-foreground ring-1 ring-warning/40",
  internal: "bg-muted text-muted-foreground ring-1 ring-border",
};

const TABLE_TO_SECTION = new Map(
  API_SECTIONS.filter((s) => s.table).map((s) => [s.table as string, s.key]),
);

/** Visibility for a detail table (rooms, dining, contacts, …). */
export function tableVisibility(table: string): Visibility {
  const key = TABLE_TO_SECTION.get(table);
  if (!key) return "internal";
  return SENSITIVE_SECTIONS.includes(key) ? "restricted" : "external";
}

/** Visibility for the resort profile / core fields shown on the overview tabs. */
export const PROFILE_VISIBILITY: Visibility = "external";

/** Free-form narrative blocks in resort_content are not part of the API payload. */
export const CONTENT_BLOCK_VISIBILITY: Visibility = "internal";
