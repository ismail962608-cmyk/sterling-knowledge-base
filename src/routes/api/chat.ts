import { createFileRoute } from "@tanstack/react-router";
import { createUIMessageStream, createUIMessageStreamResponse, type UIMessage } from "ai";

/** Pull the plain text out of the newest user message. */
function lastUserText(messages: UIMessage[]) {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (m?.role !== "user") continue;
    return m.parts
      .map((p) => (p.type === "text" ? p.text : ""))
      .join(" ")
      .trim();
  }
  return "";
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as { messages?: unknown };
        if (!Array.isArray(body.messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const messages = body.messages as UIMessage[];
        const query = lastUserText(messages);

        const [kb, sim] = await Promise.all([
          import("@/lib/kb-search.server"),
          import("@/lib/mock-concierge.server"),
        ]);

        const stream = createUIMessageStream({
          originalMessages: messages,
          execute: async ({ writer }) => {
            const index = await kb.resortIndex();
            const plan = sim.planFor(query, index.map((r) => r.name));

            // Simulated knowledge-base lookup (no AI model involved).
            const searchId = `kb-${Date.now()}`;
            writer.write({
              type: "tool-input-available",
              toolCallId: searchId,
              toolName: "searchKnowledge",
              input: { query, resort: plan.resortHint ?? "" },
            });
            const found = await kb.searchKnowledge(query, plan.resortHint);
            const named = plan.resortHint
              ? found.filter((h) => h.name === plan.resortHint)
              : [];
            const hits = named.length ? named : found;
            writer.write({
              type: "tool-output-available",
              toolCallId: searchId,
              output: {
                matches: hits.map((h) => ({
                  resort: h.name,
                  location: `${h.city}, ${h.state}`,
                  link: `/resorts/${h.slug}`,
                })),
              },
            });

            let images: Awaited<ReturnType<typeof kb.findImages>> = [];
            if (plan.wantsImages) {
              const imgId = `img-${Date.now()}`;
              writer.write({
                type: "tool-input-available",
                toolCallId: imgId,
                toolName: "findImages",
                input: { subject: query, resort: plan.resortHint ?? "" },
              });
              images = await kb.findImages(query, plan.resortHint ?? hits[0]?.name);
              writer.write({
                type: "tool-output-available",
                toolCallId: imgId,
                output: { subject: plan.resortHint ?? query, images },
              });
            }

            // Stream the composed answer word by word so it feels live.
            const text = sim.composeAnswer(plan, hits, images);
            const textId = `txt-${Date.now()}`;
            writer.write({ type: "text-start", id: textId });
            for (const chunk of text.match(/\S+\s*/g) ?? [text]) {
              writer.write({ type: "text-delta", id: textId, delta: chunk });
              await sleep(12);
            }
            writer.write({ type: "text-end", id: textId });
          },
          onError: (error) => {
            console.error("[api/chat]", error);
            return "The knowledge base could not be reached just now. Please retry.";
          },
        });

        return createUIMessageStreamResponse({ stream });
      },
    },
  },
});
