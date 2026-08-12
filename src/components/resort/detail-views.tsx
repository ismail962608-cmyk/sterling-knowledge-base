import { useState } from "react";
import { MediaImage } from "@/lib/media";
import { displayValue, type Field, type TableSpec } from "@/lib/resort-schema";
import type { Row } from "@/lib/resort-data";

function isEmpty(field: Field, value: unknown) {
  if (field.type === "boolean") return value !== true;
  if (field.type === "number") return !value;
  return value === null || value === undefined || value === "";
}

export function FieldGrid({
  fields,
  row,
  columns = 3,
}: {
  fields: Field[];
  row: Record<string, unknown>;
  columns?: number;
}) {
  const visible = fields.filter((f) => !isEmpty(f, row[f.key]));
  if (visible.length === 0) return null;
  return (
    <dl
      className={`grid gap-x-6 gap-y-4 ${
        columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
      }`}
    >
      {visible.map((f) => (
        <div key={f.key}>
          <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {f.label}
          </dt>
          <dd className="mt-1 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/90">
            {displayValue(f, row[f.key])}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function EmptyState({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
      No {label.toLowerCase()} recorded yet.
    </div>
  );
}

export function RecordList({
  spec,
  rows,
  resortName,
}: {
  spec: TableSpec;
  rows: Row[];
  resortName: string;
}) {
  if (spec.table === "resort_gallery") {
    return <GalleryGrid rows={rows} resortName={resortName} spec={spec} />;
  }

  const [titleField, ...restFields] = spec.fields;

  return (
    <section>
      <h3 className="font-display text-xl font-semibold">{spec.label}</h3>
      {rows.length === 0 ? (
        <div className="mt-4">
          <EmptyState label={spec.label} />
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {rows.map((row) => (
            <article key={row.id} className="rounded-2xl border bg-card p-6">
              <h4 className="font-display text-lg font-semibold">
                {String(row[titleField!.key] || "Untitled")}
              </h4>
              <div className="mt-4">
                <FieldGrid fields={restFields} row={row} />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function GalleryGrid({
  spec,
  rows,
  resortName,
}: {
  spec: TableSpec;
  rows: Row[];
  resortName: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const groups = new Map<string, Row[]>();
  rows.forEach((row) => {
    const cat = String(row["category"] || "Gallery");
    groups.set(cat, [...(groups.get(cat) ?? []), row]);
  });
  const flat = rows;

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-semibold">{spec.label}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {rows.length} photograph{rows.length === 1 ? "" : "s"} across {groups.size} section
            {groups.size === 1 ? "" : "s"} — click any image to view it full size.
          </p>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="mt-4">
          <EmptyState label={spec.label} />
        </div>
      ) : (
        <div className="mt-6 space-y-10">
          {[...groups.entries()].map(([cat, items]) => (
            <div key={cat}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{cat}</h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((row) => {
                  const index = flat.indexOf(row);
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => setActive(index)}
                      className="group overflow-hidden rounded-2xl border bg-card text-left transition hover:shadow-lg"
                    >
                      <MediaImage
                        path={String(row["image_path"] ?? "")}
                        alt={String(row["caption"] || resortName)}
                        fallbackSeed={resortName}
                        className="h-56 w-full transition duration-500 group-hover:scale-[1.03]"
                      />
                      <p className="p-4 text-sm text-foreground/85">
                        {String(row["caption"] || "Untitled image")}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {active !== null && flat[active] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-ink/90 p-6"
          onClick={() => setActive(null)}
        >
          <div className="max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <MediaImage
              path={String(flat[active]["image_path"] ?? "")}
              alt={String(flat[active]["caption"] || resortName)}
              fallbackSeed={resortName}
              className="max-h-[75vh] w-full rounded-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-white">
              <p className="text-sm">
                {String(flat[active]["caption"] || resortName)} · {active + 1} / {flat.length}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="rounded-full border border-white/40 px-4 py-1.5 text-sm hover:bg-white/10"
                  onClick={() => setActive((i: number | null) => ((i ?? 0) - 1 + flat.length) % flat.length)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="rounded-full border border-white/40 px-4 py-1.5 text-sm hover:bg-white/10"
                  onClick={() => setActive((i: number | null) => ((i ?? 0) + 1) % flat.length)}
                >
                  Next
                </button>
                <button
                  type="button"
                  className="rounded-full bg-white px-4 py-1.5 text-sm text-brand-ink"
                  onClick={() => setActive(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function ListPoints({ label, values }: { label: string; values: string[] }) {
  if (values.length === 0) return null;
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </h3>
      <ul className="mt-2 space-y-1.5">
        {values.map((v, i) => (
          <li key={`${v}-${i}`} className="flex gap-2 text-[15px] leading-relaxed">
            <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
