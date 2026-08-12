import { useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { emptyThread, loadThreads, newThreadId, upsertThread } from "@/lib/assistant-threads";

export const Route = createFileRoute("/_authenticated/assistant/")({
  head: () => ({
    meta: [
      { title: "Ask the knowledge base | Sterling Concierge" },
      {
        name: "description",
        content:
          "Chat with Sterling Concierge to find resort rooms, dining, activities, policies and photographs instantly.",
      },
      { property: "og:title", content: "Ask the knowledge base | Sterling Concierge" },
      {
        property: "og:description",
        content: "AI answers across every Sterling resort knowledge record.",
      },
    ],
  }),
  component: AssistantIndex,
});

function AssistantIndex() {
  const navigate = useNavigate();

  useEffect(() => {
    const existing = loadThreads();
    const target = existing.find((t) => t.messages.length === 0) ?? existing[0];
    const threadId = target?.id ?? upsertThread(emptyThread(newThreadId()))[0]!.id;
    void navigate({ to: "/assistant/$threadId", params: { threadId }, replace: true });
  }, [navigate]);

  return (
    <div className="flex h-[60vh] items-center justify-center text-sm text-muted-foreground">
      Opening Sterling Concierge…
    </div>
  );
}
