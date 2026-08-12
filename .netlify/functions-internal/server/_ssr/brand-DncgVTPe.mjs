import { o as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand-DncgVTPe.js
var import_jsx_runtime = require_jsx_runtime();
var DOTS = [
	{
		x: 6,
		y: 26,
		r: 3.2,
		c: "var(--brand-purple)",
		o: .85
	},
	{
		x: 13,
		y: 18,
		r: 4.2,
		c: "var(--brand-purple)",
		o: 1
	},
	{
		x: 22,
		y: 12,
		r: 5,
		c: "var(--brand-coral)",
		o: 1
	},
	{
		x: 32,
		y: 9,
		r: 5.6,
		c: "var(--brand-coral)",
		o: 1
	},
	{
		x: 42,
		y: 12,
		r: 5,
		c: "var(--brand-orange)",
		o: 1
	},
	{
		x: 49,
		y: 19,
		r: 4,
		c: "var(--brand-orange)",
		o: .95
	},
	{
		x: 47,
		y: 30,
		r: 3.4,
		c: "var(--brand-orange)",
		o: .8
	},
	{
		x: 37,
		y: 34,
		r: 4.6,
		c: "var(--brand-coral)",
		o: .9
	},
	{
		x: 26,
		y: 33,
		r: 4,
		c: "var(--brand-purple)",
		o: .85
	},
	{
		x: 17,
		y: 34,
		r: 3,
		c: "var(--brand-purple)",
		o: .6
	},
	{
		x: 31,
		y: 22,
		r: 3,
		c: "var(--brand-orange)",
		o: .75
	}
];
function BrandMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 56 44",
		className: cn("h-9 w-11", className),
		role: "img",
		"aria-label": "Sterling",
		children: DOTS.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: d.x,
			cy: d.y,
			r: d.r,
			fill: d.c,
			opacity: d.o
		}, i))
	});
}
function BrandLockup({ className, subtitle = "Knowledge Base", invert = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex items-center gap-3", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "leading-none",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("font-display text-xl font-semibold tracking-tight", invert ? "text-sidebar-foreground" : "text-foreground"),
				children: "Sterling"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("mt-1 text-[11px] font-medium uppercase tracking-[0.18em]", invert ? "text-sidebar-foreground/60" : "text-muted-foreground"),
				children: subtitle
			})]
		})]
	});
}
//#endregion
export { BrandLockup as t };
