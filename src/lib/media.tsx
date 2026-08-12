import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

const BUCKET = "resort-media";

export function isRemote(src: string) {
  return /^https?:\/\//i.test(src);
}

export async function signedUrl(path: string) {
  if (!path) return "";
  if (isRemote(path)) return path;
  const { data } = await supabase.storage.from(BUCKET).createSignedUrl(path, 60 * 60);
  return data?.signedUrl ?? "";
}

export function useSignedUrl(path?: string | null) {
  return useQuery({
    queryKey: ["signed-url", path],
    enabled: !!path,
    staleTime: 1000 * 60 * 30,
    queryFn: () => signedUrl(path!),
  });
}

export async function uploadResortMedia(resortId: string, file: File) {
  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${resortId}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (error) throw error;
  return path;
}

export async function removeResortMedia(path: string) {
  if (isRemote(path)) return;
  await supabase.storage.from(BUCKET).remove([path]);
}

export function MediaImage({
  path,
  alt,
  className,
  fallbackSeed,
}: {
  path?: string | null;
  alt: string;
  className?: string | undefined;
  fallbackSeed?: string | undefined;
}) {
  const { data: url, isLoading } = useSignedUrl(path);

  if (!path || (!url && !isLoading)) {
    return <MediaPlaceholder seed={fallbackSeed ?? alt} className={className} />;
  }
  if (!url) {
    return <div className={cn("animate-pulse bg-muted", className)} />;
  }
  return <img src={url} alt={alt} loading="lazy" className={cn("object-cover", className)} />;
}

export function MediaPlaceholder({ seed, className }: { seed: string; className?: string | undefined }) {
  const initials = seed
    .replace(/^Sterling\s+/i, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
  const hue = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;

  return (
    <div
      className={cn("flex items-center justify-center", className)}
      style={{
        backgroundImage: `linear-gradient(130deg, oklch(0.42 0.185 305) 0%, oklch(0.6 0.19 ${hue}) 60%, oklch(0.73 0.176 55) 100%)`,
      }}
      aria-hidden
    >
      <span className="font-display text-3xl font-semibold tracking-tight text-white/90">
        {initials}
      </span>
    </div>
  );
}
