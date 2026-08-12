import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { formatDateTime, type Resort } from "@/lib/kb";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight, Search } from "lucide-react";

export const Route = createFileRoute("/_authenticated/workspace/")({
  head: () => ({
    meta: [
      { title: "Content workspace | Sterling Knowledge Base" },
      {
        name: "description",
        content: "Create, update and submit resort knowledge content for head-office approval.",
      },
      { property: "og:title", content: "Content workspace | Sterling Knowledge Base" },
      {
        property: "og:description",
        content: "Manage resort content and submit it for approval.",
      },
    ],
  }),
  component: WorkspacePage,
});

function WorkspacePage() {
  const { isAdmin, managedResortIds } = useAuth();
  const [q, setQ] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["workspace-resorts"],
    queryFn: async () => {
      const { data: resorts, error } = await supabase.from("resorts").select("*").order("name");
      if (error) throw error;
      const { data: content } = await supabase.from("resort_content").select("resort_id,status");
      return { resorts: resorts as Resort[], content: content ?? [] };
    },
  });

  const editable = (data?.resorts ?? []).filter(
    (r) => isAdmin || managedResortIds.includes(r.id),
  );
  const term = q.trim().toLowerCase();
  const list = editable.filter((r) => !term || r.name.toLowerCase().includes(term));

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Content workspace</h1>
      <p className="mt-2 text-muted-foreground">
        {isAdmin
          ? "You can edit and publish content for every resort."
          : "Resorts assigned to you. Submitted content goes to the head office for approval."}
      </p>

      <div className="relative mt-6 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search your resorts"
          className="pl-9"
        />
      </div>

      {isLoading ? (
        <Skeleton className="mt-6 h-64 rounded-2xl" />
      ) : list.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
          No resorts assigned to you yet. Ask an administrator to assign your resort under Team &
          access.
        </div>
      ) : (
        <div className="mt-6 divide-y overflow-hidden rounded-2xl border bg-card">
          {list.map((r) => {
            const rows = (data?.content ?? []).filter((c) => c.resort_id === r.id);
            const pending = rows.filter((c) => c.status === "pending").length;
            const approved = rows.filter((c) => c.status === "approved").length;
            return (
              <Link
                key={r.id}
                to="/workspace/$resortId"
                params={{ resortId: r.id }}
                className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-muted/50"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{r.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {[r.city, r.state].filter(Boolean).join(", ")} · updated{" "}
                    {formatDateTime(r.updated_at)}
                  </p>
                </div>
                <div className="hidden gap-4 text-sm sm:flex">
                  <span className="text-success">{approved} approved</span>
                  {pending > 0 && <span className="text-warning-foreground">{pending} pending</span>}
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
