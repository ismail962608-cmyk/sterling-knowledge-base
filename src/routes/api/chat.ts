import { createFileRoute } from "@tanstack/react-router";
import { type UIMessage, createUIMessageStreamResponse } from "ai";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as { messages?: unknown };
        if (!Array.isArray(body.messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const [{ resortIndex, findImages, searchKnowledge }] = await Promise.all([
          import("../../lib/kb-search.server"),
        ]);
        
        const index = await resortIndex();
        const messages = body.messages as UIMessage[];
        const lastMessage = messages[messages.length - 1];
        const userQuery = lastMessage?.content ?? "";
        const queryLower = userQuery.toLowerCase();
        
        // Match resort name from query
        const resort = index.find(r => 
          queryLower.includes(r.name.toLowerCase()) || 
          queryLower.includes(r.city.toLowerCase()) ||
          queryLower.includes(r.slug.replace(/-/g, ' '))
        );
        
        const imageKeywords = ["photo", "image", "picture", "pic", "gallery", "show me", "look at", "see"];
        const isImageQuery = imageKeywords.some(kw => queryLower.includes(kw));
                             
        let streamParts: any[] = [];
        
        if (isImageQuery) {
          let subject = "general";
          // More specific ones first
          if (queryLower.includes("dining") || queryLower.includes("restaurant") || queryLower.includes("food") || queryLower.includes("eat")) subject = "dining";
          else if (queryLower.includes("pool") || queryLower.includes("swimming")) subject = "pool";
          else if (queryLower.includes("banquet") || queryLower.includes("hall") || queryLower.includes("wedding")) subject = "banquets";
          else if (queryLower.includes("lobby") || queryLower.includes("reception")) subject = "lobby";
          else if (queryLower.includes("room") || queryLower.includes("bedroom") || queryLower.includes("cottage") || queryLower.includes("accommodation")) subject = "rooms";
          else if (queryLower.includes("activity") || queryLower.includes("game")) subject = "activities";
          
          const images = await findImages(subject, resort?.name);
          
          streamParts.push({ type: "tool-input-available", toolCallId: "call_img", toolName: "findImages", input: { subject, resort: resort?.name ?? "" } });
          streamParts.push({ type: "tool-output-available", toolCallId: "call_img", output: { subject, resort: resort?.name ?? "", images } });
          
          const resortLink = resort ? `[${resort.name}](/resorts/${resort.slug})` : "the requested resort";
          const textResponse = `Here are the ${subject} photos you requested for ${resortLink}. Let me know if you need any other details!`;
          
          streamParts.push({ type: "text-start", id: "1" });
          streamParts.push({ type: "text-delta", id: "1", delta: textResponse });
          streamParts.push({ type: "text-end", id: "1" });
        } else {
          const hits = await searchKnowledge(userQuery, resort?.name);
          
          streamParts.push({ type: "tool-input-available", toolCallId: "call_kb", toolName: "searchKnowledge", input: { query: userQuery, resort: resort?.name ?? "" } });
          streamParts.push({ type: "tool-output-available", toolCallId: "call_kb", output: { matches: hits.map(h => ({ resort: h.name, location: `${h.city}, ${h.state}`, link: `/resorts/${h.slug}`, summary: h.summary })) } });
          
          let textResponse = `Based on the Sterling knowledge base:\n\n`;
          if (hits.length === 0) {
            textResponse += `No specific records were found matching your query. Please let me know if you want to search for a different resort.`;
          } else {
            hits.forEach(h => {
              textResponse += `### [${h.name}](/resorts/${h.slug})\n${h.summary}\n\n`;
              
              if (h.facts) {
                  const factLines = h.facts.split('\\n');
                  const queryWords = queryLower.split(/[^a-z0-9]+/).filter(w => w.length > 3);
                  const relevantLines = factLines.filter(l => 
                      l.toLowerCase().includes(queryLower) || 
                      queryWords.some(word => l.toLowerCase().includes(word))
                  ).slice(0, 4);
                  
                  if (relevantLines.length > 0) {
                      textResponse += `**Relevant details:**\n` + relevantLines.map(l => `- ${l.trim()}`).join('\n') + `\n\n`;
                  }
              }
            });
          }
          streamParts.push({ type: "text-start", id: "1" });
          streamParts.push({ type: "text-delta", id: "1", delta: textResponse });
          streamParts.push({ type: "text-end", id: "1" });
        }
        
        streamParts.push({ type: "finish", finishReason: "stop", usage: { promptTokens: 0, completionTokens: 0 } });
        
        const stream = new ReadableStream({
          start(controller) {
            streamParts.forEach(part => controller.enqueue(part));
            controller.close();
          }
        });
        
        return createUIMessageStreamResponse({ stream });
      },
    },
  },
});
