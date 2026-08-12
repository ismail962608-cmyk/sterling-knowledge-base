import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { formatDateTime, imagePaths, STATUS_CLASS, STATUS_LABEL, type ContentStatus } from "@/lib/kb";
import { MediaImage } from "@/lib/media";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/resort/detail-views";
import { ChangeCard, AuditChangeDiff } from "@/components/resort/change-diff";
import { useChangeRequests } from "@/lib/change-requests";

import { Check, Star, X } from "lucide-react";

export type ResortReview = {
  id: string;
  resort_id: string;
  guest_name: string;
  source: string;
  rating: number;
  title: string;
  comment: string;
  stay_period: string;
  images: unknown;
  response: string;
  status: ContentStatus;
  review_note: string;
  created_at: string;
  updated_at: string;
};

export function useResortReviews(resortId: string | undefined) {
  return useQuery({
    queryKey: ["resort-reviews", resortId],
    enabled: !!resortId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("resort_reviews")
        .select("*")
        .eq("resort_id", resortId!)
        .order("sort_order");
      if (error) throw error;
      return (data ?? []) as unknown as ResortReview[];
    },
  });
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i <= rating ? "fill-warning text-warning" : "text-muted-foreground/40"}`}
        />
      ))}
    </span>
  );
}

export function ReviewsPanel({
  resortId,
  resortName,
  canModerate,
}: {
  resortId: string;
  resortName: string;
  canModerate: boolean;
}) {
  const qc = useQueryClient();
  const { data, isLoading } = useResortReviews(resortId);

  async function decide(id: string, status: "approved" | "rejected") {
    const note =
      status === "rejected" ? window.prompt("What should be corrected before publishing?") ?? "" : "";
    const { error } = await supabase
      .from("resort_reviews")
      .update({ status, review_note: note, reviewed_at: new Date().toISOString() })
      .eq("id", id);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(status === "approved" ? "Review published" : "Sent back for changes");
    void qc.invalidateQueries();
  }

  if (isLoading) return <Skeleton className="h-64 rounded-2xl" />;

  const reviews = data ?? [];
  const published = reviews.filter((r) => r.status === "approved");
  const waiting = reviews.filter((r) => r.status !== "approved");
  const avg =
    published.length > 0
      ? (published.reduce((a, r) => a + r.rating, 0) / published.length).toFixed(1)
      : "—";

  if (reviews.length === 0) return <EmptyState label="guest reviews" />;

  return (
    <div className="space-y-10">
      <section className="flex flex-wrap items-center gap-8 rounded-2xl border bg-card p-6">
        <div>
          <p className="font-display text-4xl font-semibold">{avg}</p>
          <Stars rating={Math.round(Number(avg) || 0)} />
          <p className="mt-1 text-xs text-muted-foreground">
            {published.length} published review{published.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Guest voice for {resortName}</p>
          <p className="mt-1">
            Collected from Google, TripAdvisor, OTA channels and in-stay feedback cards.
            {waiting.length > 0 && ` ${waiting.length} awaiting review.`}
          </p>
        </div>
      </section>

      {canModerate && waiting.length > 0 && (
        <section>
          <h3 className="font-display text-xl font-semibold">Awaiting moderation</h3>
          <div className="mt-4 space-y-4">
            {waiting.map((r) => (
              <ReviewCard key={r.id} review={r} resortName={resortName} onDecide={decide} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h3 className="font-display text-xl font-semibold">Published reviews</h3>
        {published.length === 0 ? (
          <div className="mt-4">
            <EmptyState label="published reviews" />
          </div>
        ) : (
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {published.map((r) => (
              <ReviewCard key={r.id} review={r} resortName={resortName} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ReviewCard({
  review,
  resortName,
  onDecide,
}: {
  review: ResortReview;
  resortName: string;
  onDecide?: (id: string, status: "approved" | "rejected") => void;
}) {
  const images = imagePaths(review.images);
  return (
    <article className="rounded-2xl border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Stars rating={review.rating} />
          <h4 className="mt-2 font-display text-lg font-semibold">{review.title}</h4>
          <p className="mt-1 text-xs text-muted-foreground">
            {review.guest_name}
            {review.source ? ` · ${review.source}` : ""}
            {review.stay_period ? ` · stayed ${review.stay_period}` : ""}
          </p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_CLASS[review.status]}`}>
          {STATUS_LABEL[review.status]}
        </span>
      </div>

      {review.comment && (
        <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/85">
          {review.comment}
        </p>
      )}

      {images.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {images.map((p) => (
            <MediaImage
              key={p}
              path={p}
              alt={`Guest photo — ${resortName}`}
              fallbackSeed={resortName}
              className="h-24 w-32 rounded-lg"
            />
          ))}
        </div>
      )}

      {review.response && (
        <p className="mt-4 rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Resort response: </span>
          {review.response}
        </p>
      )}

      {review.review_note && (
        <p className="mt-3 text-sm text-destructive">Note to resort: {review.review_note}</p>
      )}

      {onDecide && (
        <div className="mt-5 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => onDecide(review.id, "approved")}>
            <Check className="mr-2 h-4 w-4" /> Approve &amp; publish
          </Button>
          <Button size="sm" variant="outline" onClick={() => onDecide(review.id, "rejected")}>
            <X className="mr-2 h-4 w-4" /> Request changes
          </Button>
        </div>
      )}
    </article>
  );
}

export function HistoryPanel({ resortId, canModerate }: { resortId: string; canModerate?: boolean }) {
  const qc = useQueryClient();
  const { data: pending } = useChangeRequests(resortId, "pending");
  const { data, isLoading } = useQuery({
    queryKey: ["resort-audit", resortId],
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from("audit_log")
        .select("*")
        .eq("resort_id", resortId)
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return rows ?? [];
    },
  });

  if (isLoading) return <Skeleton className="h-64 rounded-2xl" />;

  return (
    <div className="space-y-10">
      {(pending?.length ?? 0) > 0 && (
        <section>
          <h3 className="font-display text-xl font-semibold">Changes awaiting approval</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Proposed by resort managers — each entry shows the current value against the proposed
            value.
          </p>
          <div className="mt-4 space-y-4">
            {pending?.map((c) => (
              <ChangeCard
                key={c.id}
                change={c}
                canReview={Boolean(canModerate)}
                onReviewed={() => qc.invalidateQueries()}
              />
            ))}
          </div>
        </section>
      )}

      <section>
        <h3 className="font-display text-xl font-semibold">Change history</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Every edit, submission and approval recorded for this resort, with the values before and
          after.
        </p>
        {(data?.length ?? 0) === 0 ? (
          <div className="mt-4">
            <EmptyState label="change history" />
          </div>
        ) : (
          <ol className="mt-6 space-y-4 border-l pl-6">
            {data?.map((row) => (
              <li key={row.id} className="relative">
                <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full brand-gradient" />
                <div className="rounded-xl border bg-card p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-medium">{row.summary || `${row.action} · ${row.entity}`}</p>
                    <span className="text-xs text-muted-foreground">
                      {formatDateTime(row.created_at)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {row.actor_name || "System"} · {row.action} · {row.entity.replace("_", " ")}
                  </p>
                  <AuditChangeDiff changes={row.changes} />
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

