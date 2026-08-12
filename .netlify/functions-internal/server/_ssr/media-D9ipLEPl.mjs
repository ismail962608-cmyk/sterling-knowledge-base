import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { o as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media-D9ipLEPl.js
var import_jsx_runtime = require_jsx_runtime();
var BUCKET = "resort-media";
function isRemote(src) {
	return /^https?:\/\//i.test(src);
}
async function signedUrl(path) {
	if (!path) return "";
	if (isRemote(path)) return path;
	const { data } = await supabase.storage.from(BUCKET).createSignedUrl(path, 3600);
	return data?.signedUrl ?? "";
}
function useSignedUrl(path) {
	return useQuery({
		queryKey: ["signed-url", path],
		enabled: !!path,
		staleTime: 18e5,
		queryFn: () => signedUrl(path)
	});
}
async function uploadResortMedia(resortId, file) {
	const ext = file.name.split(".").pop() ?? "jpg";
	const path = `${resortId}/${crypto.randomUUID()}.${ext}`;
	const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
		cacheControl: "3600",
		upsert: false
	});
	if (error) throw error;
	return path;
}
function MediaImage({ path, alt, className, fallbackSeed }) {
	const { data: url, isLoading } = useSignedUrl(path);
	if (!path || !url && !isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaPlaceholder, {
		seed: fallbackSeed ?? alt,
		className
	});
	if (!url) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cn("animate-pulse bg-muted", className) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt,
		loading: "lazy",
		className: cn("object-cover", className)
	});
}
function MediaPlaceholder({ seed, className }) {
	const initials = seed.replace(/^Sterling\s+/i, "").split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");
	const hue = [...seed].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex items-center justify-center", className),
		style: { backgroundImage: `linear-gradient(130deg, oklch(0.42 0.185 305) 0%, oklch(0.6 0.19 ${hue}) 60%, oklch(0.73 0.176 55) 100%)` },
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "font-display text-3xl font-semibold tracking-tight text-white/90",
			children: initials
		})
	});
}
//#endregion
export { uploadResortMedia as n, MediaImage as t };
