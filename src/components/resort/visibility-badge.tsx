import { cn } from "@/lib/utils";
import {
  VISIBILITY_CLASS,
  VISIBILITY_HINT,
  VISIBILITY_LABEL,
  type Visibility,
} from "@/lib/api-visibility";
import { Globe, Lock, ShieldAlert } from "lucide-react";

const ICON = { external: Globe, restricted: ShieldAlert, internal: Lock };

export function VisibilityBadge({
  visibility,
  className,
}: {
  visibility: Visibility;
  className?: string | undefined;
}) {
  const Icon = ICON[visibility];
  return (
    <span
      title={VISIBILITY_HINT[visibility]}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        VISIBILITY_CLASS[visibility],
        className,
      )}
    >
      <Icon className="h-3 w-3" />
      {VISIBILITY_LABEL[visibility]}
    </span>
  );
}

export function VisibilityLegend() {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
      <span className="font-medium text-foreground">API visibility:</span>
      <VisibilityBadge visibility="external" />
      <VisibilityBadge visibility="restricted" />
      <VisibilityBadge visibility="internal" />
    </div>
  );
}