import type { Database } from "@/integrations/supabase/types";

export type ContentStatus = Database["public"]["Enums"]["content_status"];
export type Resort = Database["public"]["Tables"]["resorts"]["Row"];
export type ResortContent = Database["public"]["Tables"]["resort_content"]["Row"];

export const SECTIONS = [
  "Overview",
  "Rooms & Accommodation",
  "Dining",
  "Experiences & Activities",
  "Facilities & Amenities",
  "Location & Connectivity",
  "Nearby Attractions",
  "Meetings & Events",
  "Tariff & Packages",
  "Policies",
  "Key Contacts",
  "Photos & Videos",
] as const;

export const ZONES = ["North", "South", "East", "West"] as const;

export const STATUS_LABEL: Record<ContentStatus, string> = {
  draft: "Draft",
  pending: "Pending approval",
  approved: "Approved",
  rejected: "Changes requested",
};

export const STATUS_CLASS: Record<ContentStatus, string> = {
  draft: "bg-muted text-muted-foreground",
  pending: "bg-warning/15 text-warning-foreground ring-1 ring-warning/40",
  approved: "bg-success/15 text-success ring-1 ring-success/30",
  rejected: "bg-destructive/10 text-destructive ring-1 ring-destructive/30",
};

export function imagePaths(images: unknown): string[] {
  return Array.isArray(images) ? images.filter((i): i is string => typeof i === "string") : [];
}

export function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
