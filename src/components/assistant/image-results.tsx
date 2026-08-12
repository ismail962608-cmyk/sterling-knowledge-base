import { Link } from "@tanstack/react-router";
import { MediaImage } from "@/lib/media";
import { ImageIcon, ArrowUpRight } from "lucide-react";

export type ImageResult = {
  path: string;
  caption: string;
  category: string;
  resortName: string;
  resortSlug: string;
};

export function ImageResults({ subject, images }: { subject: string; images: ImageResult[] }) {
  if (!images.length) return null;
  return (
    <div className="mt-3 rounded-2xl border bg-card p-4">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        <ImageIcon className="h-3.5 w-3.5" />
        {subject
          ? `${subject} · ${images.length} photo${images.length === 1 ? "" : "s"}`
          : "Media library"}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img) => (
          <figure
            key={`${img.resortSlug}-${img.path}`}
            className="overflow-hidden rounded-xl border bg-background"
          >
            <MediaImage
              path={img.path}
              alt={img.caption || `${img.resortName} photo`}
              fallbackSeed={img.resortName}
              className="h-36 w-full"
            />
            <figcaption className="space-y-1 p-3">
              <p className="line-clamp-2 text-sm font-medium leading-snug">
                {img.caption || img.category || "Resort photo"}
              </p>
              {img.resortSlug && (
                <Link
                  to="/resorts/$slug"
                  params={{ slug: img.resortSlug }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                  {img.resortName} <ArrowUpRight className="h-3 w-3" />
                </Link>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
