import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSearch } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { MediaImage, uploadResortMedia } from "@/lib/media";
import { useResortDetails, listValues, type Row } from "@/lib/resort-data";
import { TABS, emptyRow, type Field, type TableSpec, type TabSpec } from "@/lib/resort-schema";
import { submitChangeRequest, usePendingChangeMap, type ChangeRequest } from "@/lib/change-requests";
import { ChangeCard } from "@/components/resort/change-diff";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Save, Send, Trash2 } from "lucide-react";

type AnyRecord = Record<string, unknown>;

type Ctx = {
  isAdmin: boolean;
  userId: string | null;
  userName: string;
  resortId: string;
  resortName: string;
  pending: Map<string, ChangeRequest[]>;
  onChanged: () => void;
};

function pendingFor(ctx: Ctx, table: string, recordId: string | null) {
  return ctx.pending.get(`${table}:${recordId ?? "new"}`) ?? [];
}

export function MetadataManager({ resortId, resortName }: { resortId: string; resortName: string }) {
  const { data, isLoading } = useResortDetails(resortId);
  const { isAdmin, user, fullName } = useAuth();
  const { map, list } = usePendingChangeMap(resortId);
  const qc = useQueryClient();
  const search = useSearch({ strict: false }) as { section?: string; change?: string };
  const [tab, setTab] = useState<string>(search.section ?? "overview");

  const refresh = () => {
    void qc.invalidateQueries({ queryKey: ["resort-details", resortId] });
    void qc.invalidateQueries({ queryKey: ["change-requests"] });
    void qc.invalidateQueries({ queryKey: ["resort-audit", resortId] });
  };

  if (isLoading) return <Skeleton className="mt-8 h-96 rounded-2xl" />;

  const ctx: Ctx = {
    isAdmin,
    userId: user?.id ?? null,
    userName: fullName || user?.email || "Team member",
    resortId,
    resortName,
    pending: map,
    onChanged: refresh,
  };

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold">Resort metadata</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {isAdmin
              ? "Administrator edits publish immediately. Manager-proposed changes appear inline for approval."
              : "Your edits are submitted as change requests — an administrator sees the old and new values before approving."}
          </p>
        </div>
        {list.length > 0 && (
          <Badge variant="outline" className="border-warning/40 text-warning-foreground">
            {list.length} change{list.length === 1 ? "" : "s"} awaiting approval
          </Badge>
        )}
      </div>

      <Tabs value={tab} onValueChange={setTab} className="mt-5">
        <div className="-mx-6 overflow-x-auto px-6">
          <TabsList className="w-max">
            {TABS.map((spec) => {
              const count = list.filter(
                (c) =>
                  (spec.tables ?? []).some((s) => s.table === c.table_name) ||
                  (spec.profileFields && c.table_name === "resort_profile" && spec.key === "overview"),
              ).length;
              return (
                <TabsTrigger key={spec.key} value={spec.key}>
                  {spec.label}
                  {count > 0 && (
                    <span className="ml-1.5 rounded-full bg-warning/20 px-1.5 text-[11px] font-semibold text-warning-foreground">
                      {count}
                    </span>
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        {TABS.map((spec) => (
          <TabsContent key={spec.key} value={spec.key} className="space-y-8 pt-6">
            <SectionEditor
              tab={spec}
              ctx={ctx}
              profile={(data?.profile as AnyRecord | null) ?? null}
              rows={data?.rows}
            />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function PendingList({ changes, ctx }: { changes: ChangeRequest[]; ctx: Ctx }) {
  if (changes.length === 0) return null;
  return (
    <div className="mt-4 space-y-3 rounded-2xl border border-warning/40 bg-warning/5 p-4">
      <p className="text-sm font-semibold text-warning-foreground">
        {changes.length} proposed change{changes.length === 1 ? "" : "s"} awaiting approval
      </p>
      {changes.map((c) => (
        <ChangeCard
          key={c.id}
          change={c}
          canReview={ctx.isAdmin}
          onReviewed={ctx.onChanged}
          showOpenLink={false}
        />
      ))}
    </div>
  );
}

function SectionEditor({
  tab,
  ctx,
  profile,
  rows,
}: {
  tab: TabSpec;
  ctx: Ctx;
  profile: AnyRecord | null;
  rows: Record<string, Row[]> | undefined;
}) {
  return (
    <>
      {tab.profileFields && (
        <ProfileEditor fields={tab.profileFields} ctx={ctx} profile={profile} />
      )}
      {(tab.tables ?? []).map((spec) => (
        <TableEditor key={spec.table} spec={spec} ctx={ctx} rows={rows?.[spec.table] ?? []} />
      ))}
    </>
  );
}

function ProfileEditor({
  fields,
  ctx,
  profile,
}: {
  fields: Field[];
  ctx: Ctx;
  profile: AnyRecord | null;
}) {
  const [form, setForm] = useState<AnyRecord>(() => {
    const base: AnyRecord = {};
    for (const f of fields) {
      const current = profile?.[f.key];
      base[f.key] =
        f.type === "list"
          ? listValues(current).join("\n")
          : f.type === "boolean"
            ? Boolean(current)
            : f.type === "number"
              ? Number(current ?? 0)
              : ((current as string) ?? "");
    }
    return base;
  });
  const [saving, setSaving] = useState(false);
  const pending = pendingFor(ctx, "resort_profile", null);

  function payloadFrom(source: AnyRecord) {
    const payload: AnyRecord = {};
    for (const f of fields) {
      payload[f.key] =
        f.type === "list"
          ? String(source[f.key] ?? "")
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean)
          : f.type === "number"
            ? Number(source[f.key] ?? 0)
            : source[f.key];
    }
    return payload;
  }

  async function save() {
    setSaving(true);
    const after = payloadFrom(form);
    try {
      if (ctx.isAdmin) {
        const { error } = await supabase
          .from("resort_profile")
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .upsert({ ...after, resort_id: ctx.resortId } as any, { onConflict: "resort_id" });
        if (error) throw error;
        toast.success("Section saved");
      } else {
        const before: AnyRecord = {};
        for (const f of fields) before[f.key] = profile?.[f.key] ?? (f.type === "number" ? 0 : f.type === "boolean" ? false : "");
        const res = await submitChangeRequest({
          resortId: ctx.resortId,
          resortName: ctx.resortName,
          table: "resort_profile",
          recordId: null,
          recordLabel: "Resort profile",
          operation: "update",
          before,
          after,
          requestedBy: ctx.userId,
          requesterName: ctx.userName,
        });
        toast.success(res.skipped ? "Nothing changed" : "Sent to head office for approval");
      }
      ctx.onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="rounded-2xl border bg-card p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((f) => (
            <FieldInput
              key={f.key}
              field={f}
              value={form[f.key]}
              onChange={(v) => setForm((prev) => ({ ...prev, [f.key]: v }))}
            />
          ))}
        </div>
        <Button className="mt-5" onClick={save} disabled={saving}>
          {ctx.isAdmin ? <Save className="mr-2 h-4 w-4" /> : <Send className="mr-2 h-4 w-4" />}
          {ctx.isAdmin ? "Save section" : "Submit for approval"}
        </Button>
      </div>
      <PendingList changes={pending} ctx={ctx} />
    </div>
  );
}

function TableEditor({ spec, ctx, rows }: { spec: TableSpec; ctx: Ctx; rows: Row[] }) {
  const [adding, setAdding] = useState(false);
  const newRowChanges = pendingFor(ctx, spec.table, null);

  async function addRow() {
    setAdding(true);
    const payload = { ...emptyRow(spec), resort_id: ctx.resortId, sort_order: rows.length + 1 };
    try {
      if (ctx.isAdmin) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await supabase.from(spec.table).insert(payload as any);
        if (error) throw error;
      } else {
        await submitChangeRequest({
          resortId: ctx.resortId,
          resortName: ctx.resortName,
          table: spec.table,
          recordId: null,
          recordLabel: `New ${spec.singular}`,
          operation: "insert",
          before: {},
          after: payload,
          requestedBy: ctx.userId,
          requesterName: ctx.userName,
        });
        toast.success(`New ${spec.singular} sent for approval`);
      }
      ctx.onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add");
    } finally {
      setAdding(false);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold">{spec.label}</h3>
          <p className="text-sm text-muted-foreground">
            {rows.length} {rows.length === 1 ? spec.singular : `${spec.singular}s`}
          </p>
        </div>
        <Button variant="outline" onClick={addRow} disabled={adding}>
          <Plus className="mr-2 h-4 w-4" /> Add {spec.singular}
        </Button>
      </div>

      <PendingList changes={newRowChanges} ctx={ctx} />

      <div className="mt-4 space-y-4">
        {rows.length === 0 && newRowChanges.length === 0 && (
          <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">
            No {spec.singular}s added yet.
          </div>
        )}
        {rows.map((row, index) => (
          <RowEditor key={row.id} spec={spec} row={row} index={index} ctx={ctx} />
        ))}
      </div>
    </div>
  );
}

function RowEditor({
  spec,
  row,
  index,
  ctx,
}: {
  spec: TableSpec;
  row: Row;
  index: number;
  ctx: Ctx;
}) {
  const [form, setForm] = useState<AnyRecord>(() => {
    const base: AnyRecord = {};
    for (const f of spec.fields)
      base[f.key] = row[f.key] ?? (f.type === "number" ? 0 : f.type === "boolean" ? false : "");
    return base;
  });
  const [busy, setBusy] = useState(false);
  const pending = pendingFor(ctx, spec.table, row.id);

  const titleField = spec.fields[0]!;
  const heading = String(form[titleField.key] || `${spec.singular} ${index + 1}`);

  function payload() {
    const out: AnyRecord = {};
    for (const f of spec.fields) out[f.key] = f.type === "number" ? Number(form[f.key] ?? 0) : form[f.key];
    return out;
  }

  async function save() {
    setBusy(true);
    const after = payload();
    try {
      if (ctx.isAdmin) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const { error } = await supabase.from(spec.table).update(after as any).eq("id", row.id);
        if (error) throw error;
        toast.success("Saved");
      } else {
        const before: AnyRecord = {};
        for (const f of spec.fields)
          before[f.key] = row[f.key] ?? (f.type === "number" ? 0 : f.type === "boolean" ? false : "");
        const res = await submitChangeRequest({
          resortId: ctx.resortId,
          resortName: ctx.resortName,
          table: spec.table,
          recordId: row.id,
          recordLabel: heading,
          operation: "update",
          before,
          after,
          requestedBy: ctx.userId,
          requesterName: ctx.userName,
        });
        toast.success(res.skipped ? "Nothing changed" : "Sent to head office for approval");
      }
      ctx.onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    try {
      if (ctx.isAdmin) {
        const { error } = await supabase.from(spec.table).delete().eq("id", row.id);
        if (error) throw error;
      } else {
        const before: AnyRecord = {};
        for (const f of spec.fields) before[f.key] = row[f.key];
        await submitChangeRequest({
          resortId: ctx.resortId,
          resortName: ctx.resortName,
          table: spec.table,
          recordId: row.id,
          recordLabel: heading,
          operation: "delete",
          before,
          after: before,
          requestedBy: ctx.userId,
          requesterName: ctx.userName,
        });
        toast.success("Removal sent for approval");
      }
      ctx.onChanged();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
    }
  }

  return (
    <div>
      <div
        className={`rounded-2xl border bg-card p-6 ${pending.length > 0 ? "border-warning/50 ring-1 ring-warning/30" : ""}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-display text-base font-semibold capitalize">{heading}</h4>
            {pending.length > 0 && (
              <Badge variant="outline" className="border-warning/50 text-warning-foreground">
                Change pending approval
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={save} disabled={busy}>
              {ctx.isAdmin ? <Save className="mr-2 h-4 w-4" /> : <Send className="mr-2 h-4 w-4" />}
              {ctx.isAdmin ? "Save" : "Submit"}
            </Button>
            <Button size="sm" variant="ghost" onClick={remove} className="text-destructive">
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete</span>
            </Button>
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {spec.fields.map((f) => (
            <FieldInput
              key={f.key}
              field={f}
              value={form[f.key]}
              resortId={row.resort_id}
              resortName={ctx.resortName}
              onChange={(v) => setForm((prev) => ({ ...prev, [f.key]: v }))}
            />
          ))}
        </div>
      </div>
      <PendingList changes={pending} ctx={ctx} />
    </div>
  );
}

function FieldInput({
  field,
  value,
  onChange,
  resortId,
  resortName,
}: {
  field: Field;
  value: unknown;
  onChange: (value: unknown) => void;
  resortId?: string;
  resortName?: string;
}) {
  const label = field.suffix ? `${field.label} (${field.suffix})` : field.label;
  const wide = field.type === "textarea" || field.type === "list";

  return (
    <div className={`space-y-2 ${wide ? "sm:col-span-2" : ""}`}>
      <Label>{label}</Label>
      {field.type === "textarea" && (
        <Textarea rows={3} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
      )}
      {field.type === "list" && (
        <Textarea
          rows={4}
          placeholder="One point per line"
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {field.type === "text" && (
        <Input value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
      )}
      {field.type === "number" && (
        <Input
          type="number"
          value={Number(value ?? 0)}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      )}
      {field.type === "boolean" && (
        <div className="flex h-10 items-center">
          <Switch checked={Boolean(value)} onCheckedChange={(v) => onChange(v)} />
        </div>
      )}
      {field.type === "image" && (
        <div className="flex items-center gap-3">
          <MediaImage
            path={String(value ?? "")}
            alt={resortName ?? "Image"}
            fallbackSeed={resortName ?? "Image"}
            className="h-16 w-24 rounded-lg"
          />
          <label className="cursor-pointer text-sm font-medium text-primary">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file || !resortId) return;
                try {
                  const path = await uploadResortMedia(resortId, file);
                  onChange(path);
                  toast.success("Image uploaded — remember to save");
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : "Upload failed");
                }
              }}
            />
            Upload image
          </label>
        </div>
      )}
    </div>
  );
}
