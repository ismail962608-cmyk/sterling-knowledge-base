import { i as __toESM } from "../_runtime.mjs";
import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { i as SENSITIVE_SECTIONS, t as API_SECTIONS } from "./api-access-DAm06mot.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useAuth, r as Route$3 } from "./router-BZJde6QC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CEcCpetl.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { a as formatDateTime, n as STATUS_CLASS, o as imagePaths, r as STATUS_LABEL } from "./kb-CIC7IC-H.mjs";
import { t as MediaImage } from "./media-D9ipLEPl.mjs";
import { a as displayValue, i as TABS } from "./resort-schema-BqWwJw8q.mjs";
import { $ as ArrowLeft, J as Check, M as Globe, S as MapPin, d as ShieldAlert, s as Star, t as X, v as Phone, w as Lock, y as PenLine } from "../_libs/lucide-react.mjs";
import { i as useChangeRequests, n as ChangeCard, t as AuditChangeDiff } from "./change-diff-DDXulJq-.mjs";
import { a as listValues, i as TabsTrigger, n as TabsContent, o as useResortDetails, r as TabsList, t as Tabs } from "./tabs-DMfIWVt2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/resorts._slug-D0OGyg1G.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function isEmpty(field, value) {
	if (field.type === "boolean") return value !== true;
	if (field.type === "number") return !value;
	return value === null || value === void 0 || value === "";
}
function FieldGrid({ fields, row, columns = 3 }) {
	const visible = fields.filter((f) => !isEmpty(f, row[f.key]));
	if (visible.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
		className: `grid gap-x-6 gap-y-4 ${columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`,
		children: visible.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
			children: f.label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/90",
			children: displayValue(f, row[f.key])
		})] }, f.key))
	});
}
function EmptyState({ label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-dashed p-10 text-center text-muted-foreground",
		children: [
			"No ",
			label.toLowerCase(),
			" recorded yet."
		]
	});
}
function RecordList({ spec, rows, resortName }) {
	if (spec.table === "resort_gallery") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GalleryGrid, {
		rows,
		resortName,
		spec
	});
	const [titleField, ...restFields] = spec.fields;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "font-display text-xl font-semibold",
		children: spec.label
	}), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { label: spec.label })
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4 space-y-4",
		children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-2xl border bg-card p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "font-display text-lg font-semibold",
				children: String(row[titleField.key] || "Untitled")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldGrid, {
					fields: restFields,
					row
				})
			})]
		}, row.id))
	})] });
}
function GalleryGrid({ spec, rows, resortName }) {
	const [active, setActive] = (0, import_react.useState)(null);
	const groups = /* @__PURE__ */ new Map();
	rows.forEach((row) => {
		const cat = String(row["category"] || "Gallery");
		groups.set(cat, [...groups.get(cat) ?? [], row]);
	});
	const flat = rows;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl font-semibold",
				children: spec.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: [
					rows.length,
					" photograph",
					rows.length === 1 ? "" : "s",
					" across ",
					groups.size,
					" section",
					groups.size === 1 ? "" : "s",
					" — click any image to view it full size."
				]
			})] })
		}),
		rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { label: spec.label })
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 space-y-10",
			children: [...groups.entries()].map(([cat, items]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "text-xs font-semibold uppercase tracking-[0.2em] text-primary",
				children: cat
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: items.map((row) => {
					const index = flat.indexOf(row);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setActive(index),
						className: "group overflow-hidden rounded-2xl border bg-card text-left transition hover:shadow-lg",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
							path: String(row["image_path"] ?? ""),
							alt: String(row["caption"] || resortName),
							fallbackSeed: resortName,
							className: "h-56 w-full transition duration-500 group-hover:scale-[1.03]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "p-4 text-sm text-foreground/85",
							children: String(row["caption"] || "Untitled image")
						})]
					}, row.id);
				})
			})] }, cat))
		}),
		active !== null && flat[active] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "Gallery image",
			className: "fixed inset-0 z-50 flex items-center justify-center bg-brand-ink/90 p-6",
			onClick: () => setActive(null),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-h-full w-full max-w-5xl",
				onClick: (e) => e.stopPropagation(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
					path: String(flat[active]["image_path"] ?? ""),
					alt: String(flat[active]["caption"] || resortName),
					fallbackSeed: resortName,
					className: "max-h-[75vh] w-full rounded-2xl"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center justify-between gap-3 text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: [
							String(flat[active]["caption"] || resortName),
							" · ",
							active + 1,
							" / ",
							flat.length
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full border border-white/40 px-4 py-1.5 text-sm hover:bg-white/10",
								onClick: () => setActive((i) => ((i ?? 0) - 1 + flat.length) % flat.length),
								children: "Previous"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full border border-white/40 px-4 py-1.5 text-sm hover:bg-white/10",
								onClick: () => setActive((i) => ((i ?? 0) + 1) % flat.length),
								children: "Next"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "rounded-full bg-white px-4 py-1.5 text-sm text-brand-ink",
								onClick: () => setActive(null),
								children: "Close"
							})
						]
					})]
				})]
			})
		})
	] });
}
function ListPoints({ label, values }) {
	if (values.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-2 space-y-1.5",
		children: values.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "flex gap-2 text-[15px] leading-relaxed",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				className: "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: v })]
		}, `${v}-${i}`))
	})] });
}
/** Maps resort content sections to how they are exposed on the partner API. */
var VISIBILITY_LABEL = {
	external: "Shared via API",
	restricted: "API — on request",
	internal: "Internal only"
};
var VISIBILITY_HINT = {
	external: "Included in the default token scopes, so partners receive this data.",
	restricted: "Sensitive: only shared when an admin explicitly grants the scope to a token.",
	internal: "Never returned by the API — visible to Sterling teams only."
};
var VISIBILITY_CLASS = {
	external: "bg-success/15 text-success ring-1 ring-success/30",
	restricted: "bg-warning/15 text-warning-foreground ring-1 ring-warning/40",
	internal: "bg-muted text-muted-foreground ring-1 ring-border"
};
var TABLE_TO_SECTION = new Map(API_SECTIONS.filter((s) => s.table).map((s) => [s.table, s.key]));
/** Visibility for a detail table (rooms, dining, contacts, …). */
function tableVisibility(table) {
	const key = TABLE_TO_SECTION.get(table);
	if (!key) return "internal";
	return SENSITIVE_SECTIONS.includes(key) ? "restricted" : "external";
}
var ICON = {
	external: Globe,
	restricted: ShieldAlert,
	internal: Lock
};
function VisibilityBadge({ visibility, className }) {
	const Icon = ICON[visibility];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		title: VISIBILITY_HINT[visibility],
		className: cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide", VISIBILITY_CLASS[visibility], className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3 w-3" }), VISIBILITY_LABEL[visibility]]
	});
}
function VisibilityLegend() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2 rounded-xl border bg-muted/30 px-3 py-2 text-xs text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-medium text-foreground",
				children: "API visibility:"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisibilityBadge, { visibility: "external" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisibilityBadge, { visibility: "restricted" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisibilityBadge, { visibility: "internal" })
		]
	});
}
function useResortReviews(resortId) {
	return useQuery({
		queryKey: ["resort-reviews", resortId],
		enabled: !!resortId,
		queryFn: async () => {
			const { data, error } = await supabase.from("resort_reviews").select("*").eq("resort_id", resortId).order("sort_order");
			if (error) throw error;
			return data ?? [];
		}
	});
}
function Stars({ rating }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-0.5",
		"aria-label": `${rating} out of 5`,
		children: [
			1,
			2,
			3,
			4,
			5
		].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: `h-4 w-4 ${i <= rating ? "fill-warning text-warning" : "text-muted-foreground/40"}` }, i))
	});
}
function ReviewsPanel({ resortId, resortName, canModerate }) {
	const qc = useQueryClient();
	const { data, isLoading } = useResortReviews(resortId);
	async function decide(id, status) {
		const note = status === "rejected" ? window.prompt("What should be corrected before publishing?") ?? "" : "";
		const { error } = await supabase.from("resort_reviews").update({
			status,
			review_note: note,
			reviewed_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", id);
		if (error) {
			toast.error(error.message);
			return;
		}
		toast.success(status === "approved" ? "Review published" : "Sent back for changes");
		qc.invalidateQueries();
	}
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 rounded-2xl" });
	const reviews = data ?? [];
	const published = reviews.filter((r) => r.status === "approved");
	const waiting = reviews.filter((r) => r.status !== "approved");
	const avg = published.length > 0 ? (published.reduce((a, r) => a + r.rating, 0) / published.length).toFixed(1) : "—";
	if (reviews.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { label: "guest reviews" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-wrap items-center gap-8 rounded-2xl border bg-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-4xl font-semibold",
						children: avg
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, { rating: Math.round(Number(avg) || 0) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							published.length,
							" published review",
							published.length === 1 ? "" : "s"
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-medium text-foreground",
						children: ["Guest voice for ", resortName]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1",
						children: ["Collected from Google, TripAdvisor, OTA channels and in-stay feedback cards.", waiting.length > 0 && ` ${waiting.length} awaiting review.`]
					})]
				})]
			}),
			canModerate && waiting.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl font-semibold",
				children: "Awaiting moderation"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-4",
				children: waiting.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewCard, {
					review: r,
					resortName,
					onDecide: decide
				}, r.id))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl font-semibold",
				children: "Published reviews"
			}), published.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { label: "published reviews" })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-4 lg:grid-cols-2",
				children: published.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewCard, {
					review: r,
					resortName
				}, r.id))
			})] })
		]
	});
}
function ReviewCard({ review, resortName, onDecide }) {
	const images = imagePaths(review.images);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-2xl border bg-card p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, { rating: review.rating }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "mt-2 font-display text-lg font-semibold",
						children: review.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							review.guest_name,
							review.source ? ` · ${review.source}` : "",
							review.stay_period ? ` · stayed ${review.stay_period}` : ""
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_CLASS[review.status]}`,
					children: STATUS_LABEL[review.status]
				})]
			}),
			review.comment && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/85",
				children: review.comment
			}),
			images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-3",
				children: images.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
					path: p,
					alt: `Guest photo — ${resortName}`,
					fallbackSeed: resortName,
					className: "h-24 w-32 rounded-lg"
				}, p))
			}),
			review.response && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 rounded-xl bg-muted/60 p-3 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium text-foreground",
					children: "Resort response: "
				}), review.response]
			}),
			review.review_note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-destructive",
				children: ["Note to resort: ", review.review_note]
			}),
			onDecide && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					onClick: () => onDecide(review.id, "approved"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-2 h-4 w-4" }), " Approve & publish"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					size: "sm",
					variant: "outline",
					onClick: () => onDecide(review.id, "rejected"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "mr-2 h-4 w-4" }), " Request changes"]
				})]
			})
		]
	});
}
function HistoryPanel({ resortId, canModerate }) {
	const qc = useQueryClient();
	const { data: pending } = useChangeRequests(resortId, "pending");
	const { data, isLoading } = useQuery({
		queryKey: ["resort-audit", resortId],
		queryFn: async () => {
			const { data: rows, error } = await supabase.from("audit_log").select("*").eq("resort_id", resortId).order("created_at", { ascending: false }).limit(200);
			if (error) throw error;
			return rows ?? [];
		}
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 rounded-2xl" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10",
		children: [(pending?.length ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl font-semibold",
				children: "Changes awaiting approval"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Proposed by resort managers — each entry shows the current value against the proposed value."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 space-y-4",
				children: pending?.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangeCard, {
					change: c,
					canReview: Boolean(canModerate),
					onReviewed: () => qc.invalidateQueries()
				}, c.id))
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-xl font-semibold",
				children: "Change history"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "Every edit, submission and approval recorded for this resort, with the values before and after."
			}),
			(data?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { label: "change history" })
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-6 space-y-4 border-l pl-6",
				children: data?.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full brand-gradient" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: row.summary || `${row.action} · ${row.entity}`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: formatDateTime(row.created_at)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: [
									row.actor_name || "System",
									" · ",
									row.action,
									" · ",
									row.entity.replace("_", " ")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuditChangeDiff, { changes: row.changes })
						]
					})]
				}, row.id))
			})
		] })]
	});
}
function ResortPage() {
	const { slug } = Route$3.useParams();
	const { isAdmin, managedResortIds } = useAuth();
	const { data, isLoading } = useQuery({
		queryKey: ["resort", slug],
		queryFn: async () => {
			const { data: resort, error } = await supabase.from("resorts").select("*").eq("slug", slug).maybeSingle();
			if (error) throw error;
			if (!resort) return null;
			const { data: content } = await supabase.from("resort_content").select("*").eq("resort_id", resort.id).eq("status", "approved").order("sort_order");
			return {
				resort,
				content: content ?? []
			};
		}
	});
	const resort = data?.resort;
	const { data: details, isLoading: detailsLoading } = useResortDetails(resort?.id);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "m-6 h-96 rounded-2xl" });
	if (!data || !resort) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "p-10 text-center text-muted-foreground",
		children: "This resort could not be found."
	});
	const canEdit = isAdmin || managedResortIds.includes(resort.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative h-[340px] overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
				path: resort.hero_image_url,
				alt: resort.name,
				fallbackSeed: resort.name,
				className: "h-full w-full"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-brand-ink/30 to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-6 pb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/directory",
						className: "inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Directory"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-4xl font-semibold text-white",
						children: resort.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap items-center gap-4 text-sm text-white/80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4" }), [
								resort.city,
								resort.state,
								`${resort.zone} zone`
							].filter(Boolean).join(" · ")]
						}), resort.contact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), resort.contact]
						})]
					})
				]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-6 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-3xl text-lg leading-relaxed text-muted-foreground",
					children: resort.summary || "No summary added yet."
				}), canEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/workspace/$resortId",
						params: { resortId: resort.id },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "mr-2 h-4 w-4" }), " Edit content"]
					})
				})]
			}),
			resort.address && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: resort.address
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "overview",
				className: "mt-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisibilityLegend, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "-mx-6 overflow-x-auto px-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
							className: "w-max",
							children: [
								TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: tab.key,
									children: tab.label
								}, tab.key)),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "reviews",
									children: "Reviews"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "history",
									children: "History"
								})
							]
						})
					}),
					TABS.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: tab.key,
						className: "pt-8",
						children: detailsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-64 rounded-2xl" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabPanel, {
							tab,
							resortName: resort.name,
							profile: details?.profile ?? null,
							rows: details?.rows,
							content: tab.key === "overview" ? data.content : []
						})
					}, tab.key)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "reviews",
						className: "pt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewsPanel, {
							resortId: resort.id,
							resortName: resort.name,
							canModerate: canEdit
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "history",
						className: "pt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HistoryPanel, {
							resortId: resort.id,
							canModerate: isAdmin
						})
					})
				]
			})
		]
	})] });
}
function TabPanel({ tab, resortName, profile, rows, content }) {
	const profileFields = (tab.profileFields ?? []).filter((f) => f.type !== "list");
	const listFields = (tab.profileFields ?? []).filter((f) => f.type === "list");
	const hasProfile = !!profile && (tab.profileFields ?? []).some((f) => {
		const v = profile[f.key];
		return Array.isArray(v) ? v.length > 0 : v !== "" && v !== null && v !== void 0 && v !== 0;
	});
	const tables = tab.tables ?? [];
	const nothing = !hasProfile && tables.length === 0 && content.length === 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10",
		children: [
			hasProfile && profile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border bg-card p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-semibold",
							children: tab.key === "destination" ? "Destination" : "Resort at a glance"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisibilityBadge, { visibility: "external" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FieldGrid, {
							fields: profileFields,
							row: profile
						})
					}),
					listFields.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-6 sm:grid-cols-2",
						children: listFields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListPoints, {
							label: f.label,
							values: listValues(profile[f.key])
						}, f.key))
					})
				]
			}),
			tables.map((spec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisibilityBadge, { visibility: tableVisibility(spec.table) })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordList, {
					spec,
					rows: rows?.[spec.table] ?? [],
					resortName
				})]
			}, spec.table)),
			content.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-10",
				children: content.map((block) => {
					const images = imagePaths(block.images);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold uppercase tracking-[0.2em] text-primary",
								children: block.section
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisibilityBadge, { visibility: "internal" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 font-display text-2xl font-semibold",
							children: block.title || block.section
						}),
						block.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/85",
							children: block.body
						}),
						images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
							children: images.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
								path: p,
								alt: `${resortName} — ${block.section}`,
								fallbackSeed: resortName,
								className: "h-52 w-full rounded-xl"
							}, p))
						})
					] }, block.id);
				})
			}),
			nothing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { label: tab.label })
		]
	});
}
//#endregion
export { ResortPage as component };
