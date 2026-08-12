import { useState } from "react";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDateTime, STATUS_CLASS, STATUS_LABEL } from "@/lib/kb";
import {
  OPERATION_LABEL,
  fieldLabel,
  formatValue,
  reviewChangeRequest,
  tabForTable,
  type ChangeRequest,
} from "@/lib/change-requests";
import { ArrowRight, Check, ExternalLink, X } from "lucide-react";

export function DiffRows({
  table,
  fields,
  before,
  after,
  operation,
}: {
  table: string;
  fields: string[];
  before: Record<string, unknown>;
  after: Record<string, unknown>;
  operation: string;
}) {
  if (fields.length === 0)
    return <p className="text-sm text-muted-foreground">No field-level changes recorded.</p>;

  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="grid grid-cols-[minmax(120px,1fr)_1fr_1fr] gap-px bg-border text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <div className="bg-muted/60 px-3 py-2">Field</div>
        <div className="bg-muted/60 px-3 py-2">Current (old)</div>
        <div className="bg-muted/60 px-3 py-2">Proposed (new)</div>
      </div>
      <div className="grid grid-cols-[minmax(120px,1fr)_1fr_1fr] gap-px bg-border">
        {fields.map((key) => (
          <FieldRow
            key={key}
            table={table}
            fieldKey={key}
            before={before?.[key]}
            after={after?.[key]}
            operation={operation}
          />
        ))}
      </div>
    </div>
  );
}

function FieldRow({
  table,
  fieldKey,
  before,
  after,
  operation,
}: {
  table: string;
  fieldKey: string;
  before: unknown;
  after: unknown;
  operation: string;
}) {
  const oldText = formatValue(table, fieldKey, before);
  const newText = formatValue(table, fieldKey, after);
  return (
    <>
      <div className="bg-card px-3 py-2 text-sm font-medium">{fieldLabel(table, fieldKey)}</div>
      <div className="bg-card px-3 py-2 text-sm">
        <span
          className={
            operation === "insert"
              ? "text-muted-foreground"
              : "text-muted-foreground line-through decoration-destructive/60"
          }
        >
          {operation === "insert" ? "—" : oldText}
        </span>
      </div>
      <div className="bg-card px-3 py-2 text-sm">
        <span
          className={
            operation === "delete"
              ? "text-destructive line-through"
              : "rounded bg-success/10 px-1.5 py-0.5 font-medium text-success"
          }
        >
          {operation === "delete" ? oldText : newText}
        </span>
      </div>
    </>
  );
}

export function ChangeCard({
  change,
  canReview,
  onReviewed,
  showOpenLink = true,
}: {
  change: ChangeRequest;
  canReview: boolean;
  onReviewed?: () => void;
  showOpenLink?: boolean;
}) {
  const [busy, setBusy] = useState(false);

  async function review(approve: boolean) {
    const note = approve ? "" : window.prompt("What should the manager correct?") ?? "";
    setBusy(true);
    try {
      await reviewChangeRequest(change.id, approve, note);
      toast.success(approve ? "Change approved and applied" : "Sent back to the manager");
      onReviewed?.();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not review this change");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="rounded-2xl border bg-card p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{OPERATION_LABEL[change.operation] ?? change.operation}</Badge>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {change.section}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-lg font-semibold">
            {change.record_label || change.section}
            {change.resort_name ? (
              <span className="text-muted-foreground"> · {change.resort_name}</span>
            ) : null}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {change.requester_name || "Team member"} · {formatDateTime(change.created_at)} ·{" "}
            {change.changed_fields.length} field
            {change.changed_fields.length === 1 ? "" : "s"} changed
          </p>
        </div>
        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_CLASS[change.status]}`}>
          {STATUS_LABEL[change.status]}
        </span>
      </div>

      <div className="mt-4">
        <DiffRows
          table={change.table_name}
          fields={change.changed_fields}
          before={change.before_data ?? {}}
          after={change.after_data ?? {}}
          operation={change.operation}
        />
      </div>

      {change.review_note && (
        <p className="mt-3 text-sm text-destructive">Reviewer note: {change.review_note}</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {canReview && change.status === "pending" && (
          <>
            <Button size="sm" disabled={busy} onClick={() => void review(true)}>
              <Check className="mr-2 h-4 w-4" /> Approve &amp; apply
            </Button>
            <Button size="sm" variant="outline" disabled={busy} onClick={() => void review(false)}>
              <X className="mr-2 h-4 w-4" /> Request changes
            </Button>
          </>
        )}
        {showOpenLink && (
          <Button asChild size="sm" variant="ghost">
            <Link
              to="/workspace/$resortId"
              params={{ resortId: change.resort_id }}
              search={{ section: tabForTable(change.table_name), change: change.id }}
            >
              Open section <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
    </article>
  );
}

export function AuditChangeDiff({ changes }: { changes: unknown }) {
  const payload = (changes ?? {}) as {
    table?: string;
    before?: Record<string, unknown>;
    after?: Record<string, unknown>;
    fields?: string[];
    operation?: string;
  };
  if (!payload.table || !payload.fields || payload.fields.length === 0) return null;

  return (
    <details className="mt-3">
      <summary className="cursor-pointer text-sm font-medium text-primary">
        <span className="inline-flex items-center gap-1.5">
          View before &amp; after <ExternalLink className="h-3.5 w-3.5" />
        </span>
      </summary>
      <div className="mt-3">
        <DiffRows
          table={payload.table}
          fields={payload.fields}
          before={payload.before ?? {}}
          after={payload.after ?? {}}
          operation={payload.operation ?? "update"}
        />
      </div>
    </details>
  );
}
