//#region node_modules/.nitro/vite/services/ssr/assets/assistant-threads-CCaF9OfE.js
var KEY = "sterling-concierge-threads";
function canUseStorage() {
	return typeof window !== "undefined";
}
function newThreadId() {
	return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `t-${Date.now()}`;
}
function loadThreads() {
	if (!canUseStorage()) return [];
	try {
		const raw = window.localStorage.getItem(KEY);
		const parsed = raw ? JSON.parse(raw) : [];
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveThreads(threads) {
	if (!canUseStorage()) return;
	window.localStorage.setItem(KEY, JSON.stringify(threads.slice(0, 60)));
}
function emptyThread(id = newThreadId()) {
	return {
		id,
		title: "New conversation",
		updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
		messages: []
	};
}
function getThread(id) {
	return loadThreads().find((t) => t.id === id);
}
function upsertThread(thread) {
	const next = [thread, ...loadThreads().filter((t) => t.id !== thread.id)].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
	saveThreads(next);
	return next;
}
function deleteThread(id) {
	const next = loadThreads().filter((t) => t.id !== id);
	saveThreads(next);
	return next;
}
function messageText(message) {
	return message.parts.map((part) => part.type === "text" ? part.text : "").join(" ").trim();
}
function titleFor(messages, fallback = "New conversation") {
	const first = messages.find((m) => m.role === "user");
	const text = first ? messageText(first) : "";
	if (!text) return fallback;
	return text.length > 58 ? `${text.slice(0, 58)}…` : text;
}
//#endregion
export { newThreadId as a, loadThreads as i, emptyThread as n, titleFor as o, getThread as r, upsertThread as s, deleteThread as t };
