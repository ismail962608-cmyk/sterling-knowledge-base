import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { uploadResortMedia } from "@/lib/media";
import { ZONES } from "@/lib/kb";
import {
  createResortFromImport,
  downloadImportTemplate,
  parseResortWorkbook,
  slugify,
  type ParsedImport,
} from "@/lib/resort-import";
import { ALL_TABLES } from "@/lib/resort-schema";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  Download,
  FileSpreadsheet,
  ImagePlus,
  Loader2,
  Plus,
  Sheet as SheetIcon,
  Upload,
} from "lucide-react";

type Mode = "upload" | "manual";

const EMPTY = {
  name: "",
  city: "",
  state: "",
  zone: "South" as string,
  summary: "",
  address: "",
  contact: "",
};

export function AddResortDialog() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("upload");
  const [form, setForm] = useState(EMPTY);
  const [parsed, setParsed] = useState<ParsedImport | null>(null);
  const [fileName, setFileName] = useState("");
  const [hero, setHero] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function reset() {
    setForm(EMPTY);
    setParsed(null);
    setFileName("");
    setHero(null);
    setMode("upload");
  }

  async function handleFile(file: File) {
    setBusy(true);
    try {
      const result = await parseResortWorkbook(file);
      setParsed(result);
      setFileName(file.name);
      setForm({
        name: result.base.name,
        city: result.base.city,
        state: result.base.state,
        zone: result.base.zone || "South",
        summary: result.base.summary,
        address: result.base.address,
        contact: result.base.contact,
      });
      const rows = Object.values(result.tables).reduce((a, r) => a + (r?.length ?? 0), 0);
      toast.success(`Read ${file.name} — ${rows} knowledge rows found`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not read that spreadsheet");
    } finally {
      setBusy(false);
    }
  }

  async function handleHero(file: File) {
    try {
      // temp folder keyed by slug so the image is retrievable after creation
      const path = await uploadResortMedia(`incoming/${slugify(form.name || "resort")}`, file);
      setHero(path);
      toast.success("Hero image ready");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    }
  }

  async function create() {
    if (!form.name.trim()) {
      toast.error("Resort name is required");
      return;
    }
    setBusy(true);
    try {
      const payload: ParsedImport = {
        base: { ...form, slug: slugify(form.name) } as ParsedImport["base"],
        profile: parsed?.profile ?? {},
        tables: parsed?.tables ?? {},
        issues: [],
      };
      const resort = await createResortFromImport(payload, hero);
      toast.success(`${form.name} created as a draft`);
      setOpen(false);
      reset();
      void navigate({ to: "/workspace/$resortId", params: { resortId: resort.id } });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Could not create the resort";
      toast.error(
        message.includes("duplicate")
          ? "A resort with this name already exists — rename it and try again."
          : message,
      );
    } finally {
      setBusy(false);
    }
  }

  const sectionCounts = Object.entries(parsed?.tables ?? {})
    .map(([table, rows]) => ({
      label: ALL_TABLES.find((s) => s.table === table)?.label ?? table,
      count: rows?.length ?? 0,
    }))
    .filter((s) => s.count > 0);

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add new resort
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[88vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Add a new resort</DialogTitle>
          <DialogDescription>
            Upload a completed knowledge-base workbook to create the resort with all of its
            sections, or start from a blank record and fill it in the workspace.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
          {(
            [
              { key: "upload", label: "Upload Excel", icon: FileSpreadsheet },
              { key: "manual", label: "Blank record", icon: Plus },
            ] as { key: Mode; label: string; icon: typeof Plus }[]
          ).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key)}
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors",
                mode === key ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        {mode === "upload" && (
          <div className="space-y-3">
            <label
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors hover:bg-muted/50",
                parsed && "border-success/50 bg-success/5",
              )}
            >
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleFile(f);
                }}
              />
              {busy && !parsed ? (
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              ) : (
                <Upload className="h-6 w-6 text-muted-foreground" />
              )}
              <p className="text-sm font-medium">
                {fileName || "Click to upload the resort workbook (.xlsx)"}
              </p>
              <p className="text-xs text-muted-foreground">
                Sheets recognised: Resort, Rooms, Dining, Banquets, Activities, Places, Cities,
                Seasonality, Contacts, FAQs, Compset
              </p>
            </label>

            <div className="flex items-center justify-between">
              <Button variant="outline" size="sm" onClick={downloadImportTemplate}>
                <Download className="mr-2 h-4 w-4" /> Download template
              </Button>
              {sectionCounts.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  {sectionCounts.reduce((a, s) => a + s.count, 0)} rows parsed
                </p>
              )}
            </div>

            {sectionCounts.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {sectionCounts.map((s) => (
                  <span
                    key={s.label}
                    className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                  >
                    <SheetIcon className="h-3 w-3" /> {s.label} · {s.count}
                  </span>
                ))}
              </div>
            )}

            {parsed?.issues.length ? (
              <ul className="space-y-1 rounded-lg bg-warning/10 p-3 text-xs text-warning-foreground">
                {parsed.issues.map((issue) => (
                  <li key={issue}>• {issue}</li>
                ))}
              </ul>
            ) : null}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <Label>Resort name *</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Sterling Example Resort"
            />
          </div>
          <div className="space-y-2">
            <Label>City</Label>
            <Input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>State</Label>
            <Input
              value={form.state}
              onChange={(e) => setForm({ ...form, state: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Zone</Label>
            <select
              value={form.zone}
              onChange={(e) => setForm({ ...form, zone: e.target.value })}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              {ZONES.map((z) => (
                <option key={z} value={z}>
                  {z}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Contact</Label>
            <Input
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Summary</Label>
            <Textarea
              rows={2}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="One-line positioning for sales teams"
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Address</Label>
            <Input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label>Hero image (optional)</Label>
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-primary">
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleHero(f);
                }}
              />
              <ImagePlus className="h-4 w-4" /> {hero ? "Image ready" : "Upload hero image"}
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t pt-4">
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => void create()} disabled={busy || !form.name.trim()}>
            {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Create resort
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
