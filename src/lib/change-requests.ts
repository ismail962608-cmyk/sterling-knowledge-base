import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { ContentStatus } from "@/lib/kb";
import {
  ALL_TABLES,
  TABS,
  displayValue,
  type Field,
  type TabKey,
  type TableSpec,
} from "@/lib/resort-schema";

export type ChangeOperation = "insert" | "update" | "delete";

export type ChangeRequest = {
  id: string;
  resort_id: string;
  resort_name: string;
  section: string;
  table_name: string;
  record_id: string | null;
  record_label: string;
  operation: string;
  before_data: Record<string, unknown>;
  after_data: Record<string, unknown>;
  changed_fields: string[];
  status: ContentStatus;
  review_note: string;
  requester_name: string;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
};

export const OPERATION_LABEL: Record<string, string> = {
  insert: "New entry",
  update: "Edit",
  delete: "Removal",
};

/** Which microsite tab a table belongs to (used to deep-link admins to the right section). */
export function tabForTable(table: string): TabKey {
  if (table === "resort_profile") return "overview";
  const tab = TABS.find((t) => (t.tables ?? []).some((s) => s.table === table));
  return tab?.key ?? "overview";
}

export function specForTable(table: string): TableSpec | undefined {
  return ALL_TABLES.find((s) => s.table === table);
}

export function fieldsForTable(table: string): Field[] {
  if (table === "resort_profile")
    return TABS.flatMap((t) => t.profileFields ?? []);
  return specForTable(table)?.fields ?? [];
}

export function sectionLabel(table: string): string {
  if (table === "resort_profile") return "Resort profile";
  return specForTable(table)?.label ?? table.replace("resort_", "").replace("_", " ");
}

function normalise(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.join("\n");
  return String(value);
}

export function changedKeys(
  before: Record<string, unknown>,
  after: Record<string, unknown>,
): string[] {
  return Object.keys(after).filter((k) => normalise(before?.[k]) !== normalise(after[k]));
}

export function formatValue(table: string, key: string, value: unknown): string {
  const field = fieldsForTable(table).find((f) => f.key === key);
  if (Array.isArray(value)) return value.length ? value.join(" · ") : "—";
  if (!field) return value === null || value === undefined || value === "" ? "—" : String(value);
  return displayValue(field, value);
}

export function fieldLabel(table: string, key: string): string {
  return fieldsForTable(table).find((f) => f.key === key)?.label ?? key;
}

/** Managers/marketing propose; the row is only written after an admin approves. */
export async function submitChangeRequest(params: {
  resortId: string;
  resortName: string;
  table: string;
  recordId: string | null;
  recordLabel: string;
  operation: ChangeOperation;
  before: Record<string, unknown>;
  after: Record<string, unknown>;
  requestedBy: string | null;
  requesterName: string;
}) {
  const fields =
    params.operation === "update" ? changedKeys(params.before, params.after) : Object.keys(params.after);

  if (params.operation === "update" && fields.length === 0) {
    return { skipped: true as const };
  }

  const { error } = await supabase.from("resort_change_requests").insert({
    resort_id: params.resortId,
    resort_name: params.resortName,
    section: sectionLabel(params.table),
    table_name: params.table,
    record_id: params.recordId,
    record_label: params.recordLabel,
    operation: params.operation,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    before_data: params.before as any,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    after_data: params.after as any,
    changed_fields: fields,
    status: "pending",
    requested_by: params.requestedBy,
    requester_name: params.requesterName,
  });
  if (error) throw error;
  return { skipped: false as const };
}

export async function reviewChangeRequest(id: string, approve: boolean, note = "") {
  const { error } = await supabase.rpc("review_change_request", {
    _id: id,
    _approve: approve,
    _note: note,
  });
  if (error) throw error;
}

export function useChangeRequests(resortId?: string, status: ContentStatus | "all" = "pending") {
  return useQuery({
    queryKey: ["change-requests", resortId ?? "all", status],
    queryFn: async () => {
      let q = supabase
        .from("resort_change_requests")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
      if (resortId) q = q.eq("resort_id", resortId);
      if (status !== "all") q = q.eq("status", status);
      const { data, error } = await q;
      if (error) throw error;
      return (data ?? []) as unknown as ChangeRequest[];
    },
  });
}

/** Pending changes for a resort keyed by `${table}:${recordId ?? "new"}`. */
export function usePendingChangeMap(resortId: string | undefined) {
  const { data } = useChangeRequests(resortId, "pending");
  const map = new Map<string, ChangeRequest[]>();
  (data ?? []).forEach((c) => {
    const key = `${c.table_name}:${c.record_id ?? "new"}`;
    map.set(key, [...(map.get(key) ?? []), c]);
  });
  return { map, list: data ?? [] };
}
