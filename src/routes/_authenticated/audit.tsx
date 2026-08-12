import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { formatDateTime } from "@/lib/kb";
import { Skeleton } from "@/components/ui/skeleton";
import { AuditChangeDiff } from "@/components/resort/change-diff";


export const Route = createFileRoute("/_authenticated/audit")({
  head: () => ({
    meta: [
      { title: "Audit trail | Sterling Knowledge Base" },
      {
        name: "description",
        content: "Chronological record of who added, edited, approved or published resort content.",
      },
      { property: "og:title", content: "Audit trail | Sterling Knowledge Base" },
      { property: "og:description", content: "Who changed what, and when, across the knowledge base." },
    ],
  }),
  component: AuditPage,
});

function AuditPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["audit"],
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from("audit_log")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(300);
      if (error) throw error;
      return rows ?? [];
    },
  });

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Audit trail</h1>
      <p className="mt-2 text-muted-foreground">
        Every content and resort change, with the person responsible.
      </p>

      {isLoading ? (
        <Skeleton className="mt-6 h-64 rounded-2xl" />
      ) : (data?.length ?? 0) === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
          No activity recorded yet.
        </div>
      ) : (
        <ol className="mt-8 space-y-4 border-l pl-6">
          {data?.map((row) => (
            <li key={row.id} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full brand-gradient" />
              <div className="rounded-xl border bg-card p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">
                    {row.summary || `${row.action} · ${row.entity}`}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {formatDateTime(row.created_at)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {row.actor_name || "System"}
                  {row.resort_name ? ` · ${row.resort_name}` : ""}
                  {` · ${row.action}`}
                </p>
                <AuditChangeDiff changes={row.changes} />

              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
