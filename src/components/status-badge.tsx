import { cn } from "@/lib/utils";
import { STATUS_CLASS, STATUS_LABEL, type ContentStatus } from "@/lib/kb";

export function StatusBadge({
  status,
  className,
}: {
  status: ContentStatus;
  className?: string | undefined;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        STATUS_CLASS[status],
        className,
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
