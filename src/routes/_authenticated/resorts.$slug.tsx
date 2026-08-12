import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { MediaImage } from "@/lib/media";
import { imagePaths, type Resort, type ResortContent } from "@/lib/kb";
import { useAuth } from "@/lib/auth";
import { useResortDetails, listValues, type Row } from "@/lib/resort-data";
import { TABS, type DetailTable, type TabSpec } from "@/lib/resort-schema";
import { FieldGrid, ListPoints, RecordList, EmptyState } from "@/components/resort/detail-views";
import { VisibilityBadge, VisibilityLegend } from "@/components/resort/visibility-badge";
import {
  CONTENT_BLOCK_VISIBILITY,
  PROFILE_VISIBILITY,
  tableVisibility,
} from "@/lib/api-visibility";
import { ReviewsPanel, HistoryPanel } from "@/components/resort/reviews-and-history";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, MapPin, Phone, PenLine } from "lucide-react";

export const Route = createFileRoute("/_authenticated/resorts/$slug")({
  head: () => ({
    meta: [
      { title: "Resort microsite | Sterling Knowledge Base" },
      {
        name: "description",
        content:
          "Tabbed resort microsite: overview, destination, rooms, dining, banquets, activities, nearby, seasonality, contacts, FAQs and gallery.",
      },
      { property: "og:title", content: "Resort microsite | Sterling Knowledge Base" },
      {
        property: "og:description",
        content:
          "Approved Sterling resort knowledge across rooms, dining, banquets, activities and more.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResortPage,
});

function ResortPage() {
  const { slug } = Route.useParams();
  const { isAdmin, managedResortIds } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ["resort", slug],
    queryFn: async () => {
      const { data: resort, error } = await supabase
        .from("resorts")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      if (!resort) return null;
      const { data: content } = await supabase
        .from("resort_content")
        .select("*")
        .eq("resort_id", resort.id)
        .eq("status", "approved")
        .order("sort_order");
      return { resort: resort as Resort, content: (content ?? []) as ResortContent[] };
    },
  });

  const resort = data?.resort;
  const { data: details, isLoading: detailsLoading } = useResortDetails(resort?.id);

  if (isLoading) return <Skeleton className="m-6 h-96 rounded-2xl" />;
  if (!data || !resort)
    return (
      <div className="p-10 text-center text-muted-foreground">This resort could not be found.</div>
    );

  const canEdit = isAdmin || managedResortIds.includes(resort.id);

  return (
    <article>
      <div className="relative h-[340px] overflow-hidden">
        <MediaImage
          path={resort.hero_image_url}
          alt={resort.name}
          fallbackSeed={resort.name}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-brand-ink/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-8">
          <Link
            to="/directory"
            className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Directory
          </Link>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white">{resort.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {[resort.city, resort.state, `${resort.zone} zone`].filter(Boolean).join(" · ")}
            </span>
            {resort.contact && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-4 w-4" />
                {resort.contact}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {resort.summary || "No summary added yet."}
          </p>
          {canEdit && (
            <Button asChild variant="outline">
              <Link to="/workspace/$resortId" params={{ resortId: resort.id }}>
                <PenLine className="mr-2 h-4 w-4" /> Edit content
              </Link>
            </Button>
          )}
        </div>

        {resort.address && <p className="mt-4 text-sm text-muted-foreground">{resort.address}</p>}

        <Tabs defaultValue="overview" className="mt-8">
          <div className="mb-4">
            <VisibilityLegend />
          </div>
          <div className="-mx-6 overflow-x-auto px-6">
            <TabsList className="w-max">
              {TABS.map((tab) => (
                <TabsTrigger key={tab.key} value={tab.key}>
                  {tab.label}
                </TabsTrigger>
              ))}
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
          </div>

          {TABS.map((tab) => (
            <TabsContent key={tab.key} value={tab.key} className="pt-8">
              {detailsLoading ? (
                <Skeleton className="h-64 rounded-2xl" />
              ) : (
                <TabPanel
                  tab={tab}
                  resortName={resort.name}
                  profile={details?.profile ?? null}
                  rows={details?.rows}
                  content={tab.key === "overview" ? data.content : []}
                />
              )}
            </TabsContent>
          ))}

          <TabsContent value="reviews" className="pt-8">
            <ReviewsPanel resortId={resort.id} resortName={resort.name} canModerate={canEdit} />
          </TabsContent>
          <TabsContent value="history" className="pt-8">
            <HistoryPanel resortId={resort.id} canModerate={isAdmin} />
          </TabsContent>
        </Tabs>
      </div>
    </article>
  );
}

function TabPanel({
  tab,
  resortName,
  profile,
  rows,
  content,
}: {
  tab: TabSpec;
  resortName: string;
  profile: Record<string, unknown> | null;
  rows: Record<DetailTable, Row[]> | undefined;
  content: ResortContent[];
}) {
  const profileFields = (tab.profileFields ?? []).filter((f) => f.type !== "list");
  const listFields = (tab.profileFields ?? []).filter((f) => f.type === "list");
  const hasProfile =
    !!profile &&
    (tab.profileFields ?? []).some((f) => {
      const v = profile[f.key];
      return Array.isArray(v) ? v.length > 0 : v !== "" && v !== null && v !== undefined && v !== 0;
    });

  const tables = tab.tables ?? [];
  const nothing = !hasProfile && tables.length === 0 && content.length === 0;

  return (
    <div className="space-y-10">
      {hasProfile && profile && (
        <section className="rounded-2xl border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-xl font-semibold">
              {tab.key === "destination" ? "Destination" : "Resort at a glance"}
            </h3>
            <VisibilityBadge visibility={PROFILE_VISIBILITY} />
          </div>
          <div className="mt-5">
            <FieldGrid fields={profileFields} row={profile} />
          </div>
          {listFields.length > 0 && (
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {listFields.map((f) => (
                <ListPoints key={f.key} label={f.label} values={listValues(profile[f.key])} />
              ))}
            </div>
          )}
        </section>
      )}

      {tables.map((spec) => (
        <div key={spec.table} className="space-y-3">
          <div className="flex justify-end">
            <VisibilityBadge visibility={tableVisibility(spec.table)} />
          </div>
          <RecordList spec={spec} rows={rows?.[spec.table] ?? []} resortName={resortName} />
        </div>
      ))}

      {content.length > 0 && (
        <div className="space-y-10">
          {content.map((block) => {
            const images = imagePaths(block.images);
            return (
              <section key={block.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {block.section}
                  </p>
                  <VisibilityBadge visibility={CONTENT_BLOCK_VISIBILITY} />
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold">
                  {block.title || block.section}
                </h3>
                {block.body && (
                  <div className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/85">
                    {block.body}
                  </div>
                )}
                {images.length > 0 && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {images.map((p) => (
                      <MediaImage
                        key={p}
                        path={p}
                        alt={`${resortName} — ${block.section}`}
                        fallbackSeed={resortName}
                        className="h-52 w-full rounded-xl"
                      />
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {nothing && <EmptyState label={tab.label} />}
    </div>
  );
}
