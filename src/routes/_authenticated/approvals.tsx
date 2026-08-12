import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatDateTime, imagePaths, type ResortContent } from "@/lib/kb";
import { MediaImage } from "@/lib/media";
import { useAuth } from "@/lib/auth";
import { useChangeRequests } from "@/lib/change-requests";
import { ChangeCard } from "@/components/resort/change-diff";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, X } from "lucide-react";


export const Route = createFileRoute("/_authenticated/approvals")({
  head: () => ({
    meta: [
      { title: "Approvals | Sterling Knowledge Base" },
      {
        name: "description",
        content: "Review, approve or return resort content submitted by resort managers.",
      },
      { property: "og:title", content: "Approvals | Sterling Knowledge Base" },
      { property: "og:description", content: "Review content submitted by resort managers." },
    ],
  }),
  component: ApprovalsPage,
});

function ApprovalsPage() {
  const qc = useQueryClient();
  const { isAdmin } = useAuth();
  const { data: changes, isLoading: changesLoading } = useChangeRequests(undefined, "pending");
  const { data, isLoading } = useQuery({
    queryKey: ["approvals"],
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from("resort_content")
        .select("*, resorts(name, slug)")
        .eq("status", "pending")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return (rows ?? []) as (ResortContent & { resorts: { name: string; slug: string } | null })[];
    },
  });

  async function decide(id: string, status: "approved" | "rejected") {
    const note =
      status === "rejected" ? window.prompt("What should the manager change?") ?? "" : "";
    const { error } = await supabase
      .from("resort_content")
      .update({ status, review_note: note, reviewed_at: new Date().toISOString() })
      .eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success(status === "approved" ? "Content approved" : "Sent back to the manager");
      qc.invalidateQueries();
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Approvals</h1>
      <p className="mt-2 text-muted-foreground">
        Content and metadata submitted by resort managers, waiting for head-office review.
      </p>

      <section className="mt-8">
        <h2 className="font-display text-xl font-semibold">
          Metadata changes{" "}
          {(changes?.length ?? 0) > 0 && (
            <span className="text-muted-foreground">({changes?.length})</span>
          )}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Every proposed edit shows the current value against the proposed value. Open the section to
          review it in context.
        </p>
        {changesLoading ? (
          <Skeleton className="mt-4 h-40 rounded-2xl" />
        ) : (changes?.length ?? 0) === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
            No metadata changes waiting.
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {changes?.map((c) => (
              <ChangeCard
                key={c.id}
                change={c}
                canReview={isAdmin}
                onReviewed={() => qc.invalidateQueries()}
              />
            ))}
          </div>
        )}
      </section>

      <h2 className="mt-12 font-display text-xl font-semibold">Narrative content</h2>


      {isLoading ? (
        <Skeleton className="mt-6 h-64 rounded-2xl" />
      ) : (data?.length ?? 0) === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
          Nothing waiting for approval. You're all caught up.
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {data?.map((row) => (
            <article key={row.id} className="rounded-2xl border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {row.section}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold">
                    {row.resorts?.name ?? "Resort"}
                  </h2>
                </div>
                <span className="text-xs text-muted-foreground">
                  Submitted {formatDateTime(row.updated_at)}
                </span>
              </div>
              {row.title && <p className="mt-3 font-medium">{row.title}</p>}
              {row.body && (
                <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">{row.body}</p>
              )}
              {imagePaths(row.images).length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {imagePaths(row.images).map((p) => (
                    <MediaImage key={p} path={p} alt="Submitted media" className="h-20 w-28 rounded-lg" />
                  ))}
                </div>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                <Button onClick={() => void decide(row.id, "approved")}>
                  <Check className="mr-2 h-4 w-4" /> Approve &amp; publish
                </Button>
                <Button variant="outline" onClick={() => void decide(row.id, "rejected")}>
                  <X className="mr-2 h-4 w-4" /> Request changes
                </Button>
                {row.resorts && (
                  <Button asChild variant="ghost">
                    <Link to="/workspace/$resortId" params={{ resortId: row.resort_id }}>
                      Open in workspace
                    </Link>
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
