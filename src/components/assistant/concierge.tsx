import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { toast } from "sonner";
import conciergeMark from "@/assets/concierge-mark.png";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import {
  Tool,
  ToolContent,
  ToolHeader,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";
import { ImageResults, type ImageResult } from "@/components/assistant/image-results";
import { Button } from "@/components/ui/button";
import {
  deleteThread,
  emptyThread,
  loadThreads,
  newThreadId,
  titleFor,
  upsertThread,
  type AssistantThread,
} from "@/lib/assistant-threads";
import { cn } from "@/lib/utils";
import { BookOpen, Images, MessageSquarePlus, Search, Trash2, Utensils, X } from "lucide-react";

const SUGGESTIONS = [
  { icon: Images, text: "Show me the dining room images of Sterling Corbett" },
  { icon: Utensils, text: "Which resorts have a multi-cuisine restaurant open for breakfast?" },
  { icon: BookOpen, text: "Summarise the room categories and occupancy at Sterling Munnar" },
  {
    icon: Search,
    text: "Best months to visit our Himalayan resorts, with what guests should pack",
  },
];

export function ThreadRail({
  threads,
  activeId,
  onNew,
  onDelete,
}: {
  threads: AssistantThread[];
  activeId: string;
  onNew: () => void;
  onDelete: (id: string) => void;
}) {
  return (
    <aside className="hidden w-[264px] shrink-0 flex-col border-r bg-muted/30 lg:flex">
      <div className="p-4">
        <Button className="w-full justify-start" onClick={onNew}>
          <MessageSquarePlus className="mr-2 h-4 w-4" /> New conversation
        </Button>
      </div>
      <p className="px-5 pb-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        Recent
      </p>
      <div className="flex-1 space-y-1 overflow-y-auto px-2 pb-4">
        {threads.length === 0 && (
          <p className="px-3 py-2 text-sm text-muted-foreground">No conversations yet.</p>
        )}
        {threads.map((t) => (
          <div
            key={t.id}
            className={cn(
              "group flex items-center gap-1 rounded-lg pr-1 transition-colors",
              t.id === activeId ? "bg-card shadow-sm" : "hover:bg-card/70",
            )}
          >
            <Link
              to="/assistant/$threadId"
              params={{ threadId: t.id }}
              className="min-w-0 flex-1 px-3 py-2.5 text-left"
            >
              <span className="block truncate text-sm font-medium">{t.title}</span>
              <span className="text-[11px] text-muted-foreground">
                {new Date(t.updatedAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                })}
              </span>
            </Link>
            <button
              type="button"
              aria-label="Delete conversation"
              onClick={() => onDelete(t.id)}
              className="rounded-md p-1.5 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}

export function ChatWindow({
  threadId,
  initialMessages,
  onPersist,
  onQuit,
}: {
  threadId: string;
  initialMessages: UIMessage[];
  onPersist: (messages: UIMessage[]) => void;
  onQuit?: () => void;
}) {
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);
  const navigate = useNavigate();
  const { messages, sendMessage, status, stop } = useChat({
    id: threadId,
    messages: initialMessages,
    transport,
    onError: (error) =>
      toast.error(error.message || "The assistant could not answer just now. Please retry."),
  });
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const busy = status === "submitted" || status === "streaming";

  const focusInput = useCallback(() => textareaRef.current?.focus(), []);
  useEffect(() => {
    focusInput();
  }, [threadId, focusInput]);
  useEffect(() => {
    if (status === "ready") focusInput();
  }, [status, focusInput]);

  useEffect(() => {
    if (messages.length) onPersist(messages);
  }, [messages, status, onPersist]);

  const send = useCallback(
    (text: string) => {
      const value = text.trim();
      if (!value || busy) return;
      setInput("");
      void sendMessage({ text: value });
      focusInput();
    },
    [busy, sendMessage, focusInput],
  );

  return (
    <div className="relative flex min-w-0 flex-1 flex-col">
      <div className="absolute right-4 top-4 z-20">
        <Button
          variant="ghost"
          size="icon"
          onClick={onQuit}
          className="h-8 w-8 rounded-full border bg-background/80 shadow-sm backdrop-blur-sm hover:bg-muted"
          aria-label="Quit chat"
          title="Quit chat"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </Button>
      </div>
      <Conversation className="flex-1">
        <ConversationContent className="mx-auto w-full max-w-3xl gap-6 px-4 py-8">
          {messages.length === 0 ? (
            <div className="py-10 text-center">
              <img
                src={conciergeMark}
                alt="Sterling Concierge"
                width={512}
                height={512}
                className="mx-auto h-20 w-20"
              />
              <h1 className="mt-4 font-display text-3xl font-semibold">
                Ask the <span className="brand-text-gradient">knowledge base</span>
              </h1>
              <p className="mx-auto mt-2 max-w-lg text-muted-foreground">
                Rooms, dining, banquets, activities, connectivity, seasonality, policies and
                photographs — for every Sterling resort, answered in seconds.
              </p>
              <div className="mt-8 grid gap-3 text-left sm:grid-cols-2">
                {SUGGESTIONS.map(({ icon: Icon, text }) => (
                  <button
                    key={text}
                    type="button"
                    onClick={() => send(text)}
                    className="flex items-start gap-3 rounded-xl border bg-card p-4 text-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <Message key={message.id} from={message.role}>
                <MessageContent>
                  {message.parts.map((part, i) => {
                    if (part.type === "text") {
                      return message.role === "assistant" ? (
                        <MessageResponse key={i}>{part.text}</MessageResponse>
                      ) : (
                        <p key={i} className="whitespace-pre-wrap">
                          {part.text}
                        </p>
                      );
                    }

                    if (part.type === "tool-findImages") {
                      const output =
                        part.state === "output-available"
                          ? (part.output as { subject?: string; images?: ImageResult[] })
                          : undefined;
                      return (
                        <div key={i}>
                          <Tool defaultOpen={false}>
                            <ToolHeader type="tool-Media library search" state={part.state} />
                            <ToolContent>
                              <ToolInput input={part.input} />
                              <ToolOutput
                                output={`${output?.images?.length ?? 0} photo(s) matched`}
                                errorText={
                                  part.state === "output-error" ? part.errorText : undefined
                                }
                              />
                            </ToolContent>
                          </Tool>
                          {output?.images?.length ? (
                            <ImageResults subject={output.subject ?? ""} images={output.images} />
                          ) : null}
                        </div>
                      );
                    }

                    if (part.type === "tool-searchKnowledge") {
                      return (
                        <Tool key={i} defaultOpen={false}>
                          <ToolHeader type="tool-Knowledge base lookup" state={part.state} />
                          <ToolContent>
                            <ToolInput input={part.input} />
                            <ToolOutput
                              output={
                                part.state === "output-available"
                                  ? `${
                                      (part.output as { matches?: unknown[] }).matches?.length ?? 0
                                    } resort record(s) reviewed`
                                  : undefined
                              }
                              errorText={part.state === "output-error" ? part.errorText : undefined}
                            />
                          </ToolContent>
                        </Tool>
                      );
                    }

                    return null;
                  })}
                </MessageContent>
              </Message>
            ))
          )}

          {status === "submitted" && (
            <Message from="assistant">
              <MessageContent>
                <Shimmer>Searching the knowledge base…</Shimmer>
              </MessageContent>
            </Message>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t bg-card/60 px-4 py-4 backdrop-blur">
        <div className="mx-auto w-full max-w-3xl">
          <PromptInput
            onSubmit={(message, event) => {
              event.preventDefault();
              send(message.text || input);
            }}
          >
            <PromptInputTextarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything — “show me the dining room photos of Sterling Corbett”"
            />
            <PromptInputFooter className="justify-end">
              <PromptInputSubmit status={status} disabled={!input.trim() && !busy} onStop={stop} />
            </PromptInputFooter>
          </PromptInput>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            Answers come from approved Sterling knowledge-base records. Verify tariffs before
            quoting.
          </p>
        </div>
      </div>
    </div>
  );
}

export function useThreadStore(activeId: string) {
  const navigate = useNavigate();
  const [threads, setThreads] = useState<AssistantThread[]>(() => loadThreads());

  const persist = useCallback(
    (messages: UIMessage[]) => {
      setThreads((prev) => {
        const existing = prev.find((t) => t.id === activeId);
        const thread: AssistantThread = {
          id: activeId,
          title: titleFor(messages, existing?.title ?? "New conversation"),
          updatedAt: new Date().toISOString(),
          messages,
        };
        return upsertThread(thread);
      });
    },
    [activeId],
  );

  const startNew = useCallback(() => {
    const thread = emptyThread(newThreadId());
    setThreads(upsertThread(thread));
    void navigate({ to: "/assistant/$threadId", params: { threadId: thread.id } });
  }, [navigate]);

  const remove = useCallback(
    (id: string) => {
      const next = deleteThread(id);
      setThreads(next);
      if (id === activeId) {
        const first = next[0];
        if (first) void navigate({ to: "/assistant/$threadId", params: { threadId: first.id } });
        else void navigate({ to: "/assistant" });
      }
    },
    [activeId, navigate],
  );

  return { threads, persist, startNew, remove };
}
