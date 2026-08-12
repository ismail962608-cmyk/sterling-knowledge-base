import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { MediaImage, uploadResortMedia } from "@/lib/media";
import { SECTIONS, imagePaths, formatDateTime, type Resort, type ResortContent } from "@/lib/kb";
import { StatusBadge } from "@/components/status-badge";
import { MetadataManager } from "@/components/resort/metadata-manager";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Plus, Send, Save, Trash2, ImagePlus } from "lucide-react";

export const Route = createFileRoute("/_authenticated/workspace/$resortId")({
  validateSearch: (search: Record<string, unknown>): { section?: string; change?: string } => {
    const out: { section?: string; change?: string } = {};
    if (typeof search["section"] === "string") out.section = search["section"];
    if (typeof search["change"] === "string") out.change = search["change"];
    return out;
  },


  head: () => ({
    meta: [
      { title: "Edit resort content | Sterling Knowledge Base" },
      {
        name: "description",
        content: "Add resort sections, upload imagery and submit updates for head-office approval.",
      },
      { property: "og:title", content: "Edit resort content | Sterling Knowledge Base" },
      {
        property: "og:description",
        content: "Add resort sections, imagery and submit updates for approval.",
      },
    ],
  }),
  component: EditorPage,
});

function EditorPage() {
  const { resortId } = Route.useParams();
  const { isAdmin } = useAuth();
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["editor", resortId],
    queryFn: async () => {
      const { data: resort, error } = await supabase
        .from("resorts")
        .select("*")
        .eq("id", resortId)
        .maybeSingle();
      if (error) throw error;
      const { data: content } = await supabase
        .from("resort_content")
        .select("*")
        .eq("resort_id", resortId)
        .order("sort_order");
      return { resort: resort as Resort | null, content: (content ?? []) as ResortContent[] };
    },
  });

  const refresh = () => qc.invalidateQueries();

  async function addBlock() {
    const { error } = await supabase.from("resort_content").insert({
      resort_id: resortId,
      section: SECTIONS[0],
      title: "",
      body: "",
      status: "draft",
      sort_order: (data?.content.length ?? 0) + 1,
    });
    if (error) toast.error(error.message);
    else refresh();
  }

  if (isLoading) return <Skeleton className="m-6 h-96 rounded-2xl" />;
  if (!data?.resort)
    return <div className="p-10 text-center text-muted-foreground">Resort not found.</div>;

  const resort = data.resort;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <Link
        to="/workspace"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Workspace
      </Link>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold">{resort.name}</h1>
          <p className="mt-1 text-muted-foreground">
            {[resort.city, resort.state, `${resort.zone} zone`].filter(Boolean).join(" · ")}
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to="/resorts/$slug" params={{ slug: resort.slug }}>
            View published page
          </Link>
        </Button>
      </div>

      {isAdmin && <ResortSettings resort={resort} onSaved={refresh} />}

      <MetadataManager resortId={resort.id} resortName={resort.name} />

      <div className="mt-10 flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold">Narrative content blocks</h2>
        <Button onClick={addBlock}>
          <Plus className="mr-2 h-4 w-4" /> Add section
        </Button>
      </div>

      <div className="mt-4 space-y-4">
        {data.content.length === 0 && (
          <div className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
            No sections yet. Add your first section to start building this resort page.
          </div>
        )}
        {data.content.map((block) => (
          <BlockEditor key={block.id} block={block} isAdmin={isAdmin} onChanged={refresh} />
        ))}
      </div>
    </div>
  );
}

function ResortSettings({ resort, onSaved }: { resort: Resort; onSaved: () => void }) {
  const [form, setForm] = useState({
    summary: resort.summary,
    address: resort.address,
    contact: resort.contact,
    is_published: resort.is_published,
    hero_image_url: resort.hero_image_url ?? "",
  });
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    const { error } = await supabase
      .from("resorts")
      .update({
        summary: form.summary,
        address: form.address,
        contact: form.contact,
        is_published: form.is_published,
        hero_image_url: form.hero_image_url || null,
      })
      .eq("id", resort.id);
    setSaving(false);
    if (error) toast.error(error.message);
    else {
      toast.success("Resort details saved");
      onSaved();
    }
  }

  async function uploadHero(file: File) {
    try {
      const path = await uploadResortMedia(resort.id, file);
      setForm((f) => ({ ...f, hero_image_url: path }));
      toast.success("Hero image uploaded — remember to save");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    }
  }

  return (
    <section className="mt-8 rounded-2xl border bg-card p-6">
      <h2 className="font-display text-xl font-semibold">Resort details</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2 space-y-2">
          <Label>Summary</Label>
          <Textarea
            rows={3}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label>Address</Label>
          <Input
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label>Contact</Label>
          <Input
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label>Hero image</Label>
          <div className="flex items-center gap-3">
            <MediaImage
              path={form.hero_image_url}
              alt={resort.name}
              fallbackSeed={resort.name}
              className="h-16 w-24 rounded-lg"
            />
            <label className="cursor-pointer text-sm font-medium text-primary">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void uploadHero(f);
                }}
              />
              Upload image
            </label>
          </div>
        </div>
        <div className="flex items-center gap-3 pt-6">
          <Switch
            checked={form.is_published}
            onCheckedChange={(v) => setForm({ ...form, is_published: v })}
          />
          <span className="text-sm">Published to internal directory</span>
        </div>
      </div>
      <Button className="mt-5" onClick={save} disabled={saving}>
        <Save className="mr-2 h-4 w-4" /> Save details
      </Button>
    </section>
  );
}

function BlockEditor({
  block,
  isAdmin,
  onChanged,
}: {
  block: ResortContent;
  isAdmin: boolean;
  onChanged: () => void;
}) {
  const [form, setForm] = useState({
    section: block.section,
    title: block.title,
    body: block.body,
  });
  const [images, setImages] = useState<string[]>(imagePaths(block.images));
  const [busy, setBusy] = useState(false);

  async function persist(status?: ResortContent["status"], note?: string) {
    setBusy(true);
    const { error } = await supabase
      .from("resort_content")
      .update({
        ...form,
        images,
        ...(status ? { status } : {}),
        ...(note !== undefined ? { review_note: note } : {}),
      })
      .eq("id", block.id);
    setBusy(false);
    if (error) toast.error(error.message);
    else {
      toast.success(status === "pending" ? "Submitted for approval" : "Saved");
      onChanged();
    }
  }

  async function remove() {
    const { error } = await supabase.from("resort_content").delete().eq("id", block.id);
    if (error) toast.error(error.message);
    else onChanged();
  }

  async function addImage(file: File) {
    try {
      const path = await uploadResortMedia(block.resort_id, file);
      setImages((prev) => [...prev, path]);
      toast.success("Image added — remember to save");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    }
  }

  return (
    <section className="rounded-2xl border bg-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusBadge status={block.status} />
        <span className="text-xs text-muted-foreground">
          Updated {formatDateTime(block.updated_at)}
        </span>
      </div>

      {block.review_note && block.status === "rejected" && (
        <p className="mt-3 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          Reviewer note: {block.review_note}
        </p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Section</Label>
          <select
            value={form.section}
            onChange={(e) => setForm({ ...form, section: e.target.value })}
            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {SECTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label>Heading</Label>
          <Input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Optional heading"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <Label>Content</Label>
        <Textarea
          rows={6}
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          placeholder="Write the details for this section…"
        />
      </div>

      <div className="mt-4">
        <Label>Images</Label>
        <div className="mt-2 flex flex-wrap gap-3">
          {images.map((p) => (
            <div key={p} className="relative">
              <MediaImage path={p} alt="Resort media" className="h-20 w-28 rounded-lg" />
              <button
                onClick={() => setImages((prev) => prev.filter((x) => x !== p))}
                className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-destructive-foreground"
                aria-label="Remove image"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
          <label className="flex h-20 w-28 cursor-pointer items-center justify-center rounded-lg border border-dashed text-muted-foreground hover:bg-muted/50">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void addImage(f);
              }}
            />
            <ImagePlus className="h-5 w-5" />
          </label>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => void persist()} disabled={busy}>
          <Save className="mr-2 h-4 w-4" /> Save draft
        </Button>
        {isAdmin ? (
          <Button onClick={() => void persist("approved", "")} disabled={busy}>
            Save &amp; approve
          </Button>
        ) : (
          <Button onClick={() => void persist("pending", "")} disabled={busy}>
            <Send className="mr-2 h-4 w-4" /> Submit for approval
          </Button>
        )}
        <Button variant="ghost" className="text-destructive" onClick={() => void remove()}>
          <Trash2 className="mr-2 h-4 w-4" /> Delete
        </Button>
      </div>
    </section>
  );
}
