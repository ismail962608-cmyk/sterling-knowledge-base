import { i as __toESM } from "../_runtime.mjs";
import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { b as useNavigate, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useAuth } from "./router-B5cs8VX9.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CEcCpetl.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { i as ZONES } from "./kb-CIC7IC-H.mjs";
import { n as uploadResortMedia, t as MediaImage } from "./media-D9ipLEPl.mjs";
import { n as DESTINATION_PROFILE, r as OVERVIEW_PROFILE, t as ALL_TABLES } from "./resort-schema-BqWwJw8q.mjs";
import { A as ImagePlus, B as Clock3, I as Download, P as FileSpreadsheet, S as MapPin, T as LoaderCircle, U as CircleCheck, Y as Building2, _ as Plus, a as Upload, f as Sheet, m as Search, t as X } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
import { a as DialogOverlay$1, c as DialogTrigger$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as utils, r as writeFileSync, t as readSync } from "../_libs/xlsx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/directory-DdwKhQyv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var PROFILE_FIELDS = [...OVERVIEW_PROFILE, ...DESTINATION_PROFILE];
var norm = (v) => String(v ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
function slugify(name) {
	return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
/** Sheet-name aliases so partners can name tabs naturally. */
var SHEET_ALIASES = {
	rooms: "resort_rooms",
	roomcategories: "resort_rooms",
	accommodation: "resort_rooms",
	dining: "resort_dining",
	restaurants: "resort_dining",
	restaurantsbars: "resort_dining",
	banquets: "resort_banquets",
	banquetvenues: "resort_banquets",
	banquetcharges: "resort_banquet_charges",
	banquetingcharges: "resort_banquet_charges",
	activities: "resort_activities",
	experiences: "resort_activities",
	places: "resort_places",
	placestovisit: "resort_places",
	nearby: "resort_places",
	cities: "resort_cities",
	feedercities: "resort_cities",
	connectivity: "resort_cities",
	seasonality: "resort_seasonality",
	weather: "resort_seasonality",
	contacts: "resort_contacts",
	keycontacts: "resort_contacts",
	faqs: "resort_faqs",
	faq: "resort_faqs",
	gallery: "resort_gallery",
	compset: "resort_compset",
	competition: "resort_compset"
};
function specFor(table) {
	return ALL_TABLES.find((s) => s.table === table);
}
function coerce(field, raw) {
	if (raw === void 0 || raw === null || raw === "") return void 0;
	if (field.type === "number") {
		const n = Number(String(raw).replace(/[^0-9.-]/g, ""));
		return Number.isFinite(n) ? n : void 0;
	}
	if (field.type === "boolean") return /^(y|yes|true|1|available)/i.test(String(raw).trim());
	if (field.type === "list") return String(raw).split(/\r?\n|;|\u2022/).map((s) => s.trim()).filter(Boolean);
	return String(raw).trim();
}
function matchField(fields, header) {
	const h = norm(header);
	if (!h) return void 0;
	return fields.find((f) => norm(f.key) === h || norm(f.label) === h);
}
function readKeyValueSheet(sheet) {
	const rows = utils.sheet_to_json(sheet, {
		header: 1,
		blankrows: false
	});
	const out = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const key = norm(row?.[0]);
		if (!key) continue;
		const value = row?.[1];
		if (value !== void 0 && value !== "") out.set(key, value);
	}
	return out;
}
function readTableSheet(sheet, spec) {
	const raw = utils.sheet_to_json(sheet, { defval: "" });
	const rows = [];
	raw.forEach((line, i) => {
		const row = {};
		for (const [header, value] of Object.entries(line)) {
			const field = matchField(spec.fields, header);
			if (!field) continue;
			const v = coerce(field, value);
			if (v !== void 0) row[field.key] = v;
		}
		if (Object.keys(row).length > 0) rows.push({
			...row,
			sort_order: i + 1
		});
	});
	return rows;
}
var BASE_KEYS = {
	name: [
		"resortname",
		"name",
		"hotelname",
		"property"
	],
	slug: ["slug", "urlslug"],
	city: [
		"city",
		"location",
		"nearestcity"
	],
	state: ["state"],
	zone: ["zone", "region"],
	summary: [
		"summary",
		"resortbrief",
		"brief",
		"about"
	],
	address: ["address", "resortaddress"],
	contact: [
		"contact",
		"phone",
		"resortcontact",
		"mobile"
	]
};
async function parseResortWorkbook(file) {
	const buffer = await file.arrayBuffer();
	const wb = readSync(buffer, { type: "array" });
	const issues = [];
	const base = {
		name: "",
		slug: "",
		city: "",
		state: "",
		zone: "South",
		summary: "",
		address: "",
		contact: ""
	};
	const profile = {};
	const tables = {};
	for (const sheetName of wb.SheetNames) {
		const sheet = wb.Sheets[sheetName];
		if (!sheet) continue;
		const key = norm(sheetName);
		if (key === "resort" || key === "overview" || key === "profile" || key === "resortdetails") {
			const kv = readKeyValueSheet(sheet);
			for (const [baseKey, aliases] of Object.entries(BASE_KEYS)) for (const alias of aliases) {
				const v = kv.get(alias);
				if (v !== void 0) {
					base[baseKey] = String(v).trim();
					break;
				}
			}
			for (const field of PROFILE_FIELDS) {
				const coerced = coerce(field, kv.get(norm(field.key)) ?? kv.get(norm(field.label)));
				if (coerced !== void 0) profile[field.key] = coerced;
			}
			continue;
		}
		const table = SHEET_ALIASES[key];
		if (!table) {
			issues.push(`Sheet “${sheetName}” was skipped — no matching knowledge section.`);
			continue;
		}
		const spec = specFor(table);
		if (!spec) continue;
		const rows = readTableSheet(sheet, spec);
		if (rows.length === 0) issues.push(`Sheet “${sheetName}” had no readable rows.`);
		else tables[table] = rows;
	}
	if (!base.name) issues.push("No resort name found — add a “Resort name” row on the Resort sheet.");
	if (!base.slug && base.name) base.slug = slugify(base.name);
	return {
		base,
		profile,
		tables,
		issues
	};
}
async function createResortFromImport(parsed, heroImageUrl) {
	const { data: resort, error } = await supabase.from("resorts").insert({
		name: parsed.base.name,
		slug: parsed.base.slug || slugify(parsed.base.name),
		city: parsed.base.city,
		state: parsed.base.state,
		zone: parsed.base.zone || "South",
		summary: parsed.base.summary,
		address: parsed.base.address,
		contact: parsed.base.contact,
		is_published: false,
		...heroImageUrl ? { hero_image_url: heroImageUrl } : {}
	}).select("id,slug").single();
	if (error) throw error;
	const resortId = resort.id;
	if (Object.keys(parsed.profile).length > 0) {
		const { error: pErr } = await supabase.from("resort_profile").insert({
			resort_id: resortId,
			...parsed.profile
		});
		if (pErr) throw pErr;
	}
	for (const [table, rows] of Object.entries(parsed.tables)) {
		if (!rows?.length) continue;
		const payload = rows.map((r) => ({
			...r,
			resort_id: resortId
		}));
		const { error: tErr } = await supabase.from(table).insert(payload);
		if (tErr) throw tErr;
	}
	return resort;
}
/** Builds an .xlsx template that mirrors the knowledge-base schema. */
function downloadImportTemplate() {
	const wb = utils.book_new();
	const resortRows = [
		["Field", "Value"],
		["Resort name", "Sterling Example Resort"],
		["City", "Example City"],
		["State", "Karnataka"],
		["Zone", "South"],
		["Summary", "One-paragraph positioning line for sales teams."],
		["Address", "Full postal address"],
		["Contact", "+91 00000 00000"],
		...PROFILE_FIELDS.map((f) => [f.label, ""])
	];
	utils.book_append_sheet(wb, utils.aoa_to_sheet(resortRows), "Resort");
	const sheetNameFor = {
		resort_rooms: "Rooms",
		resort_dining: "Dining",
		resort_banquets: "Banquets",
		resort_banquet_charges: "Banquet charges",
		resort_activities: "Activities",
		resort_places: "Places",
		resort_cities: "Cities",
		resort_seasonality: "Seasonality",
		resort_contacts: "Contacts",
		resort_faqs: "FAQs",
		resort_compset: "Compset"
	};
	for (const spec of ALL_TABLES) {
		const name = sheetNameFor[spec.table];
		if (!name) continue;
		const headers = spec.fields.map((f) => f.label);
		utils.book_append_sheet(wb, utils.aoa_to_sheet([headers]), name);
	}
	writeFileSync(wb, "sterling-resort-import-template.xlsx");
}
var EMPTY = {
	name: "",
	city: "",
	state: "",
	zone: "South",
	summary: "",
	address: "",
	contact: ""
};
function AddResortDialog() {
	const navigate = useNavigate();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [mode, setMode] = (0, import_react.useState)("upload");
	const [form, setForm] = (0, import_react.useState)(EMPTY);
	const [parsed, setParsed] = (0, import_react.useState)(null);
	const [fileName, setFileName] = (0, import_react.useState)("");
	const [hero, setHero] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	function reset() {
		setForm(EMPTY);
		setParsed(null);
		setFileName("");
		setHero(null);
		setMode("upload");
	}
	async function handleFile(file) {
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
				contact: result.base.contact
			});
			const rows = Object.values(result.tables).reduce((a, r) => a + (r?.length ?? 0), 0);
			toast.success(`Read ${file.name} — ${rows} knowledge rows found`);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not read that spreadsheet");
		} finally {
			setBusy(false);
		}
	}
	async function handleHero(file) {
		try {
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
			const resort = await createResortFromImport({
				base: {
					...form,
					slug: slugify(form.name)
				},
				profile: parsed?.profile ?? {},
				tables: parsed?.tables ?? {},
				issues: []
			}, hero);
			toast.success(`${form.name} created as a draft`);
			setOpen(false);
			reset();
			navigate({
				to: "/workspace/$resortId",
				params: { resortId: resort.id }
			});
		} catch (e) {
			const message = e instanceof Error ? e.message : "Could not create the resort";
			toast.error(message.includes("duplicate") ? "A resort with this name already exists — rename it and try again." : message);
		} finally {
			setBusy(false);
		}
	}
	const sectionCounts = Object.entries(parsed?.tables ?? {}).map(([table, rows]) => ({
		label: ALL_TABLES.find((s) => s.table === table)?.label ?? table,
		count: rows?.length ?? 0
	})).filter((s) => s.count > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onOpenChange: (v) => {
			setOpen(v);
			if (!v) reset();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), " Add new resort"] })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[88vh] max-w-2xl overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "font-display text-2xl",
					children: "Add a new resort"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Upload a completed knowledge-base workbook to create the resort with all of its sections, or start from a blank record and fill it in the workspace." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2 rounded-xl bg-muted p-1",
					children: [{
						key: "upload",
						label: "Upload Excel",
						icon: FileSpreadsheet
					}, {
						key: "manual",
						label: "Blank record",
						icon: Plus
					}].map(({ key, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setMode(key),
						className: cn("flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors", mode === key ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }),
							" ",
							label
						]
					}, key))
				}),
				mode === "upload" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: cn("flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors hover:bg-muted/50", parsed && "border-success/50 bg-success/5"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: ".xlsx,.xls,.csv",
									className: "hidden",
									onChange: (e) => {
										const f = e.target.files?.[0];
										if (f) handleFile(f);
									}
								}),
								busy && !parsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-6 w-6 animate-spin text-muted-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-6 w-6 text-muted-foreground" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-medium",
									children: fileName || "Click to upload the resort workbook (.xlsx)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Sheets recognised: Resort, Rooms, Dining, Banquets, Activities, Places, Cities, Seasonality, Contacts, FAQs, Compset"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								onClick: downloadImportTemplate,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "mr-2 h-4 w-4" }), " Download template"]
							}), sectionCounts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [sectionCounts.reduce((a, s) => a + s.count, 0), " rows parsed"]
							})]
						}),
						sectionCounts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: sectionCounts.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, { className: "h-3 w-3" }),
									" ",
									s.label,
									" · ",
									s.count
								]
							}, s.label))
						}),
						parsed?.issues.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1 rounded-lg bg-warning/10 p-3 text-xs text-warning-foreground",
							children: parsed.issues.map((issue) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", issue] }, issue))
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Resort name *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.name,
								onChange: (e) => setForm({
									...form,
									name: e.target.value
								}),
								placeholder: "Sterling Example Resort"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "City" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.city,
								onChange: (e) => setForm({
									...form,
									city: e.target.value
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "State" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.state,
								onChange: (e) => setForm({
									...form,
									state: e.target.value
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Zone" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: form.zone,
								onChange: (e) => setForm({
									...form,
									zone: e.target.value
								}),
								className: "h-10 w-full rounded-md border border-input bg-background px-3 text-sm",
								children: ZONES.map((z) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: z,
									children: z
								}, z))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Contact" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.contact,
								onChange: (e) => setForm({
									...form,
									contact: e.target.value
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Summary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								rows: 2,
								value: form.summary,
								onChange: (e) => setForm({
									...form,
									summary: e.target.value
								}),
								placeholder: "One-line positioning for sales teams"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Address" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: form.address,
								onChange: (e) => setForm({
									...form,
									address: e.target.value
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Hero image (optional)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex cursor-pointer items-center gap-2 text-sm font-medium text-primary",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										className: "hidden",
										onChange: (e) => {
											const f = e.target.files?.[0];
											if (f) handleHero(f);
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-4 w-4" }),
									" ",
									hero ? "Image ready" : "Upload hero image"
								]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-end gap-2 border-t pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => setOpen(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => void create(),
						disabled: busy || !form.name.trim(),
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 h-4 w-4 animate-spin" }) : null, "Create resort"]
					})]
				})
			]
		})]
	});
}
function DirectoryPage() {
	const { isAdmin } = useAuth();
	const [q, setQ] = (0, import_react.useState)("");
	const [zone, setZone] = (0, import_react.useState)("All");
	const { data, isLoading } = useQuery({
		queryKey: ["directory"],
		queryFn: async () => {
			const [resorts, counts] = await Promise.all([supabase.from("resorts").select("*").order("name"), supabase.from("resort_content").select("resort_id,status")]);
			if (resorts.error) throw resorts.error;
			const byResort = /* @__PURE__ */ new Map();
			for (const row of counts.data ?? []) {
				const entry = byResort.get(row.resort_id) ?? {
					approved: 0,
					pending: 0
				};
				if (row.status === "approved") entry.approved += 1;
				if (row.status === "pending") entry.pending += 1;
				byResort.set(row.resort_id, entry);
			}
			return {
				resorts: resorts.data,
				counts: byResort
			};
		}
	});
	const resorts = (0, import_react.useMemo)(() => {
		const list = (data?.resorts ?? []).filter((r) => isAdmin || r.is_published);
		const term = q.trim().toLowerCase();
		return list.filter((r) => (zone === "All" || r.zone === zone) && (!term || [
			r.name,
			r.city,
			r.state,
			r.zone
		].join(" ").toLowerCase().includes(term)));
	}, [
		data,
		q,
		zone,
		isAdmin
	]);
	const stats = (0, import_react.useMemo)(() => {
		const all = data?.resorts ?? [];
		return {
			total: all.length,
			published: all.filter((r) => r.is_published).length,
			pending: [...data?.counts.values() ?? []].reduce((a, c) => a + c.pending, 0)
		};
	}, [data]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "border-b bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-6 py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground",
					children: "Internal knowledge base"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-3 font-display text-4xl font-semibold",
					children: [
						"Every Sterling resort, ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-text-gradient",
							children: "one place"
						}),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-muted-foreground",
					children: "Approved resort information published for sales, reservations and guest-facing teams."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid gap-3 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: Building2,
							label: "Resorts",
							value: stats.total
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: CircleCheck,
							label: "Published",
							value: stats.published
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							icon: Clock3,
							label: "Awaiting approval",
							value: stats.pending
						})
					]
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-6 py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-w-[240px] flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: q,
						onChange: (e) => setQ(e.target.value),
						placeholder: "Search resort, city or state",
						className: "pl-9"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: ["All", ...ZONES].map((z) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: zone === z ? "default" : "outline",
						onClick: () => setZone(z),
						className: "rounded-full",
						children: z
					}, z))
				}),
				isAdmin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddResortDialog, {})
			]
		}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-72 rounded-2xl" }, i))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-6 text-sm text-muted-foreground",
			children: [
				resorts.length,
				" resort",
				resorts.length === 1 ? "" : "s"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: resorts.map((r) => {
				const c = data?.counts.get(r.id);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/resorts/$slug",
					params: { slug: r.slug },
					className: "group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative h-44 overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaImage, {
								path: r.hero_image_url,
								alt: r.name,
								fallbackSeed: r.name,
								className: "h-full w-full transition-transform duration-500 group-hover:scale-105"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-ink",
								children: r.zone
							}),
							!r.is_published && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute right-3 top-3 rounded-full bg-brand-ink/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white",
								children: "Unpublished"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-semibold leading-snug",
								children: r.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1.5 flex items-center gap-1.5 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), [r.city, r.state].filter(Boolean).join(", ")]
							}),
							r.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 line-clamp-2 text-sm text-muted-foreground",
								children: r.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-3 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: cn("font-medium", (c?.approved ?? 0) > 0 && "text-success"),
									children: [c?.approved ?? 0, " approved sections"]
								}), (c?.pending ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"· ",
									c?.pending,
									" pending"
								] })]
							})
						]
					})]
				}, r.id);
			})
		})] })]
	})] });
}
function StatCard({ icon: Icon, label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-4 rounded-xl border bg-background p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-secondary-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-2xl font-semibold leading-none",
			children: value
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs uppercase tracking-wide text-muted-foreground",
			children: label
		})] })]
	});
}
//#endregion
export { DirectoryPage as component };
