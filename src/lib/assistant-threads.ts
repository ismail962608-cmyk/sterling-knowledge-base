import type { UIMessage } from "ai";

export type AssistantThread = {
  id: string;
  title: string;
  updatedAt: string;
  messages: UIMessage[];
};

const KEY = "sterling-concierge-threads";

function canUseStorage() {
  return typeof window !== "undefined";
}

export function newThreadId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `t-${Date.now()}`;
}

export function loadThreads(): AssistantThread[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as AssistantThread[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveThreads(threads: AssistantThread[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(KEY, JSON.stringify(threads.slice(0, 60)));
}

export function emptyThread(id = newThreadId()): AssistantThread {
  return { id, title: "New conversation", updatedAt: new Date().toISOString(), messages: [] };
}

export function getThread(id: string): AssistantThread | undefined {
  return loadThreads().find((t) => t.id === id);
}

export function upsertThread(thread: AssistantThread) {
  const rest = loadThreads().filter((t) => t.id !== thread.id);
  const next = [thread, ...rest].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  saveThreads(next);
  return next;
}

export function deleteThread(id: string) {
  const next = loadThreads().filter((t) => t.id !== id);
  saveThreads(next);
  return next;
}

export function messageText(message: UIMessage) {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join(" ")
    .trim();
}

export function titleFor(messages: UIMessage[], fallback = "New conversation") {
  const first = messages.find((m) => m.role === "user");
  const text = first ? messageText(first) : "";
  if (!text) return fallback;
  return text.length > 58 ? `${text.slice(0, 58)}…` : text;
}
