import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChatWindow, ThreadRail, useThreadStore } from "@/components/assistant/concierge";
import { getThread } from "@/lib/assistant-threads";

export const Route = createFileRoute("/_authenticated/assistant/$threadId")({
  head: () => ({
    meta: [
      { title: "Sterling Concierge | Resort knowledge chat" },
      {
        name: "description",
        content:
          "Ask Sterling Concierge about any resort — rooms, dining, banquets, activities, seasonality and photographs.",
      },
      { property: "og:title", content: "Sterling Concierge | Resort knowledge chat" },
      {
        property: "og:description",
        content: "Conversational answers drawn from the Sterling resort knowledge base.",
      },
    ],
  }),
  component: AssistantThreadPage,
});

function AssistantThreadPage() {
  const { threadId } = Route.useParams();
  const { threads, persist, startNew, remove } = useThreadStore(threadId);
  const initialMessages = useMemo(() => getThread(threadId)?.messages ?? [], [threadId]);

  return (
    <div className="flex h-[calc(100vh-0px)] min-h-0 lg:h-screen">
      <ThreadRail threads={threads} activeId={threadId} onNew={startNew} onDelete={remove} />
      <ChatWindow
        key={threadId}
        threadId={threadId}
        initialMessages={initialMessages}
        onPersist={persist}
        onQuit={startNew}
      />
    </div>
  );
}
