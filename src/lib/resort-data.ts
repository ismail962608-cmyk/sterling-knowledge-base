import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ALL_TABLES, type DetailTable, type Tables } from "@/lib/resort-schema";

export type Row = Record<string, unknown> & { id: string; resort_id: string };
export type ResortProfile = Tables["resort_profile"]["Row"];

export type ResortDetails = {
  profile: ResortProfile | null;
  rows: Record<DetailTable, Row[]>;
};

const emptyRows = () =>
  Object.fromEntries(ALL_TABLES.map((s) => [s.table, [] as Row[]])) as Record<DetailTable, Row[]>;

export async function fetchResortDetails(resortId: string): Promise<ResortDetails> {
  const [profileRes, ...tableRes] = await Promise.all([
    supabase.from("resort_profile").select("*").eq("resort_id", resortId).maybeSingle(),
    ...ALL_TABLES.map((spec) =>
      supabase.from(spec.table).select("*").eq("resort_id", resortId).order("sort_order"),
    ),
  ]);

  const rows = emptyRows();
  ALL_TABLES.forEach((spec, i) => {
    rows[spec.table] = ((tableRes[i]?.data as unknown as Row[]) ?? []).slice();
  });

  return { profile: (profileRes.data as ResortProfile | null) ?? null, rows };
}

export function useResortDetails(resortId: string | undefined) {
  return useQuery({
    queryKey: ["resort-details", resortId],
    enabled: !!resortId,
    queryFn: () => fetchResortDetails(resortId!),
  });
}

export function listValues(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
}
