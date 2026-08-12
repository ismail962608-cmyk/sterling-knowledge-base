import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { MediaImage } from "@/lib/media";
import { ZONES, type Resort } from "@/lib/kb";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AddResortDialog } from "@/components/resort/add-resort-dialog";
import { cn } from "@/lib/utils";
import { MapPin, Search, Building2, CheckCircle2, Clock3 } from "lucide-react";

export const Route = createFileRoute("/_authenticated/directory")({
  head: () => ({
    meta: [
      { title: "Resort directory | Sterling Knowledge Base" },
      {
        name: "description",
        content:
          "Browse every published Sterling Holidays resort with location, zone and approved knowledge content.",
      },
      { property: "og:title", content: "Resort directory | Sterling Knowledge Base" },
      {
        property: "og:description",
        content: "Browse every published Sterling Holidays resort in one internal directory.",
      },
    ],
  }),
  component: DirectoryPage,
});

function DirectoryPage() {
  const { isAdmin } = useAuth();
  const [q, setQ] = useState("");
  const [zone, setZone] = useState<string>("All");

  const { data, isLoading } = useQuery({
    queryKey: ["directory"],
    queryFn: async () => {
      const [resorts, counts] = await Promise.all([
        supabase.from("resorts").select("*").order("name"),
        supabase.from("resort_content").select("resort_id,status"),
      ]);
      if (resorts.error) throw resorts.error;
      const byResort = new Map<string, { approved: number; pending: number }>();
      for (const row of counts.data ?? []) {
        const entry = byResort.get(row.resort_id) ?? { approved: 0, pending: 0 };
        if (row.status === "approved") entry.approved += 1;
        if (row.status === "pending") entry.pending += 1;
        byResort.set(row.resort_id, entry);
      }
      return { resorts: resorts.data as Resort[], counts: byResort };
    },
  });

  const resorts = useMemo(() => {
    const list = (data?.resorts ?? []).filter((r) => isAdmin || r.is_published);
    const term = q.trim().toLowerCase();
    return list.filter(
      (r) =>
        (zone === "All" || r.zone === zone) &&
        (!term ||
          [r.name, r.city, r.state, r.zone].join(" ").toLowerCase().includes(term)),
    );
  }, [data, q, zone, isAdmin]);

  const stats = useMemo(() => {
    const all = data?.resorts ?? [];
    return {
      total: all.length,
      published: all.filter((r) => r.is_published).length,
      pending: [...(data?.counts.values() ?? [])].reduce((a, c) => a + c.pending, 0),
    };
  }, [data]);

  return (
    <div>
      <header className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Internal knowledge base
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold">
            Every Sterling resort, <span className="brand-text-gradient">one place</span>.
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Approved resort information published for sales, reservations and guest-facing teams.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <StatCard icon={Building2} label="Resorts" value={stats.total} />
            <StatCard icon={CheckCircle2} label="Published" value={stats.published} />
            <StatCard icon={Clock3} label="Awaiting approval" value={stats.pending} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search resort, city or state"
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {["All", ...ZONES].map((z) => (
              <Button
                key={z}
                size="sm"
                variant={zone === z ? "default" : "outline"}
                onClick={() => setZone(z)}
                className="rounded-full"
              >
                {z}
              </Button>
            ))}
          </div>
          {isAdmin && <AddResortDialog />}
        </div>

        {isLoading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-2xl" />
            ))}
          </div>
        ) : (
          <>
            <p className="mt-6 text-sm text-muted-foreground">
              {resorts.length} resort{resorts.length === 1 ? "" : "s"}
            </p>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {resorts.map((r) => {
                const c = data?.counts.get(r.id);
                return (
                  <Link
                    key={r.id}
                    to="/resorts/$slug"
                    params={{ slug: r.slug }}
                    className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <MediaImage
                        path={r.hero_image_url}
                        alt={r.name}
                        fallbackSeed={r.name}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-ink">
                        {r.zone}
                      </span>
                      {!r.is_published && (
                        <span className="absolute right-3 top-3 rounded-full bg-brand-ink/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                          Unpublished
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h2 className="font-display text-lg font-semibold leading-snug">{r.name}</h2>
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {[r.city, r.state].filter(Boolean).join(", ")}
                      </p>
                      {r.summary && (
                        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                          {r.summary}
                        </p>
                      )}
                      <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                        <span className={cn("font-medium", (c?.approved ?? 0) > 0 && "text-success")}>
                          {c?.approved ?? 0} approved sections
                        </span>
                        {(c?.pending ?? 0) > 0 && <span>· {c?.pending} pending</span>}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Building2;
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border bg-background p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="font-display text-2xl font-semibold leading-none">{value}</p>
        <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
