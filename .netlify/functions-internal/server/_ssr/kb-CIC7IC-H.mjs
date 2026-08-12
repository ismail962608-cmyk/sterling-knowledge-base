//#region node_modules/.nitro/vite/services/ssr/assets/kb-CIC7IC-H.js
var SECTIONS = [
	"Overview",
	"Rooms & Accommodation",
	"Dining",
	"Experiences & Activities",
	"Facilities & Amenities",
	"Location & Connectivity",
	"Nearby Attractions",
	"Meetings & Events",
	"Tariff & Packages",
	"Policies",
	"Key Contacts",
	"Photos & Videos"
];
var ZONES = [
	"North",
	"South",
	"East",
	"West"
];
var STATUS_LABEL = {
	draft: "Draft",
	pending: "Pending approval",
	approved: "Approved",
	rejected: "Changes requested"
};
var STATUS_CLASS = {
	draft: "bg-muted text-muted-foreground",
	pending: "bg-warning/15 text-warning-foreground ring-1 ring-warning/40",
	approved: "bg-success/15 text-success ring-1 ring-success/30",
	rejected: "bg-destructive/10 text-destructive ring-1 ring-destructive/30"
};
function imagePaths(images) {
	return Array.isArray(images) ? images.filter((i) => typeof i === "string") : [];
}
function formatDateTime(value) {
	return new Date(value).toLocaleString("en-IN", {
		day: "2-digit",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}
//#endregion
export { formatDateTime as a, ZONES as i, STATUS_CLASS as n, imagePaths as o, STATUS_LABEL as r, SECTIONS as t };
