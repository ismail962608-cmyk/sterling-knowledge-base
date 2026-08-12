import { createFileRoute } from "@tanstack/react-router";
import { createUIMessageStream, createUIMessageStreamResponse, type UIMessage, type CoreMessage } from "ai";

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

/** Map UIMessage conversation history to CoreMessage context. */
function getCoreMessages(uiMessages: UIMessage[]): CoreMessage[] {
  const coreMessages: CoreMessage[] = [];
  for (const m of uiMessages) {
    if (m?.role !== "user" && m?.role !== "assistant") continue;
    const textContent = (m.parts ?? [])
      .map((p) => (p.type === "text" ? p.text : ""))
      .join(" ")
      .trim();
    if (textContent) {
      coreMessages.push({
        role: m.role as "user" | "assistant",
        content: textContent,
      });
    }
  }
  return coreMessages;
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

        const lovableKey = process.env.LOVABLE_API_KEY;
        const openaiKey = process.env.OPENAI_API_KEY;
        const geminiKey = process.env.GEMINI_API_KEY;

        let model: any = null;

        if (lovableKey) {
          try {
            const { createLovableAiGatewayProvider } = await import("@/lib/ai-gateway.server");
            const provider = createLovableAiGatewayProvider(lovableKey);
            model = provider.chatModel("gpt-4o-mini");
          } catch (err) {
            console.error("Failed to initialize Lovable AI Gateway:", err);
          }
        } else if (openaiKey) {
          try {
            const { createOpenAICompatible } = await import("@ai-sdk/openai-compatible");
            const provider = createOpenAICompatible({
              name: "openai",
              baseURL: "https://api.openai.com/v1",
              apiKey: openaiKey,
            });
            model = provider.chatModel("gpt-4o-mini");
          } catch (err) {
            console.error("Failed to initialize OpenAI provider:", err);
          }
        } else if (geminiKey) {
          try {
            const { createOpenAICompatible } = await import("@ai-sdk/openai-compatible");
            const provider = createOpenAICompatible({
              name: "gemini",
              baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
              apiKey: geminiKey,
            });
            model = provider.chatModel("gemini-1.5-flash");
          } catch (err) {
            console.error("Failed to initialize Gemini provider:", err);
          }
        }

        const authHeader = request.headers.get("authorization") || "";
        let userToken = "";
        if (authHeader.toLowerCase().startsWith("bearer ")) {
          userToken = authHeader.slice(7).trim();
        }

        let dbClient: any = kb.supabaseAdmin;
        if (userToken && userToken !== "undefined" && userToken !== "null") {
          try {
            const { createClient } = await import("@supabase/supabase-js");
            const SUPABASE_URL = process.env.SUPABASE_URL || "https://utrefkljavjyiuqollqg.supabase.co";
            const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_m25X8F3TWANXm-_sq6-WIw_bX-c2hJ7";

            const isNewSupabaseApiKey = (value: string) => value.startsWith('sb_publishable_') || value.startsWith('sb_secret_');
            const createSupabaseFetch = (supabaseKey: string) => {
              return (input: any, init: any) => {
                const headers = new Headers(
                  typeof Request !== 'undefined' && input instanceof Request ? input.headers : undefined,
                );
                if (init?.headers) {
                  new Headers(init.headers).forEach((value, key) => headers.set(key, value));
                }
                if (isNewSupabaseApiKey(supabaseKey) && headers.get('Authorization') === `Bearer ${supabaseKey}`) {
                  headers.delete('Authorization');
                }
                headers.set('apikey', supabaseKey);
                return fetch(input, { ...init, headers });
              };
            };

            dbClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
              global: {
                fetch: createSupabaseFetch(SUPABASE_PUBLISHABLE_KEY),
                headers: {
                  Authorization: `Bearer ${userToken}`,
                },
              },
              auth: {
                storage: undefined,
                persistSession: false,
                autoRefreshToken: false,
              },
            }) as any;
          } catch (err) {
            console.error("Failed to initialize user-authenticated Supabase client:", err);
          }
        }

        const stream = createUIMessageStream({
          originalMessages: messages,
          execute: async ({ writer }) => {
            const index = await kb.resortIndex(dbClient);
            const plan = sim.planFor(query, index.map((r) => r.name));

            // Simulated knowledge-base lookup (no AI model involved).
            const searchId = `kb-${Date.now()}`;
            writer.write({
              type: "tool-input-available",
              toolCallId: searchId,
              toolName: "searchKnowledge",
              input: { query, resort: plan.resortHint ?? "" },
            });
            const found = await kb.searchKnowledge(query, plan.resortHint, dbClient);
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
              images = await kb.findImages(query, plan.resortHint ?? hits[0]?.name, dbClient);
              writer.write({
                type: "tool-output-available",
                toolCallId: imgId,
                output: { subject: plan.resortHint ?? query, images },
              });
            }

            if (model) {
              try {
                const coreMessages = getCoreMessages(messages);
                const systemPrompt = `You are "Sterling Concierge", the official AI assistant for Sterling Resorts.
Your primary role is to answer questions about Sterling Resorts using the factual information retrieved from the resort knowledge base.

Rules:
1. Base your answer ONLY on the provided Resort Data and matching images. Do not make up any information or quote external sources.
2. If details (e.g. specific room types, contact details, restaurant names, activities, or seasonality wear) are present in the provided Resort Data, you must include them in your response. Ensure the response is highly detailed, comprehensive, and professional.
3. Be conversational and warm. Speak directly to the user.
4. Format your response beautifully using markdown (headers, bolding, bullet points, tables where appropriate).
5. If the user asks for images or photos and matching images are listed in the images array, mention that you've fetched the photographs for them, which are displayed below.
6. Since you are an assistant, never output raw database JSON. Present the values in readable sentences or clean lists.

Retrieved Resort Data:
${hits
  .map(
    (hit) => `
### ${hit.name}
Location: ${hit.city}, ${hit.state} (${hit.zone} zone)
Summary: ${hit.summary}
Detailed Facts:
${hit.facts}
`,
  )
  .join("\n\n")}

${
  images.length
    ? `Retrieved Images:
${images
  .map((img) => `- Path: ${img.path}, Caption: ${img.caption}, Category: ${img.category}`)
  .join("\n")}`
    : ""
}`;

                const { streamText } = await import("ai");
                const result = streamText({
                  model: model,
                  system: systemPrompt,
                  messages: coreMessages,
                });

                const textId = `txt-${Date.now()}`;
                writer.write({ type: "text-start", id: textId });
                for await (const chunk of result.textStream) {
                  writer.write({ type: "text-delta", id: textId, delta: chunk });
                }
                writer.write({ type: "text-end", id: textId });
              } catch (e) {
                console.error("[api/chat] Error during LLM generation, falling back to simulator:", e);
                const text = sim.composeAnswer(plan, hits, images);
                const textId = `txt-${Date.now()}`;
                writer.write({ type: "text-start", id: textId });
                for (const chunk of text.match(/\S+\s*/g) ?? [text]) {
                  writer.write({ type: "text-delta", id: textId, delta: chunk });
                  await sleep(12);
                }
                writer.write({ type: "text-end", id: textId });
              }
            } else {
              // Simulator fallback (running in offline/mock mode)
              const simText = sim.composeAnswer(plan, hits, images);
              const notice = "_Note: Running in offline simulation mode. To enable real AI responses, configure LOVABLE_API_KEY, OPENAI_API_KEY, or GEMINI_API_KEY._\n\n";
              const text = notice + simText;
              const textId = `txt-${Date.now()}`;
              writer.write({ type: "text-start", id: textId });
              for (const chunk of text.match(/\S+\s*/g) ?? [text]) {
                writer.write({ type: "text-delta", id: textId, delta: chunk });
                await sleep(12);
              }
              writer.write({ type: "text-end", id: textId });
            }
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
