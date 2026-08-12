import { i as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { n as supabase } from "./client-C0t4q7Ar.mjs";
import { r as SECTION_KEYS, t as API_SECTIONS } from "./api-access-DAm06mot.mjs";
import { i as createUIMessageStreamResponse, o as require_jsx_runtime, r as createUIMessageStream, s as require_react } from "../_libs/@ai-sdk/react+[...].mjs";
import { S as useRouter, _ as createRootRouteWithContext, g as createFileRoute, h as lazyRouteComponent, l as Scripts, m as Outlet, p as createRouter, u as HeadContent, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { i as useQueryClient, n as useQuery, r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B5cs8VX9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-dvh1apey.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var AuthContext = (0, import_react.createContext)({
	session: null,
	user: null,
	loading: true,
	role: null,
	fullName: "",
	isAdmin: false,
	managedResortIds: []
});
function AuthProvider({ children }) {
	const [session, setSession] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const queryClient = useQueryClient();
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
			setSession(next);
			setLoading(false);
			queryClient.invalidateQueries();
		});
		supabase.auth.getSession().then(({ data }) => {
			setSession(data.session);
			setLoading(false);
		});
		return () => sub.subscription.unsubscribe();
	}, [queryClient]);
	const userId = session?.user.id ?? null;
	const { data: meta } = useQuery({
		queryKey: ["me", userId],
		enabled: !!userId,
		queryFn: async () => {
			const [roleRes, profileRes, managedRes] = await Promise.all([
				supabase.from("user_roles").select("role").eq("user_id", userId),
				supabase.from("profiles").select("full_name,email").eq("id", userId).maybeSingle(),
				supabase.from("resort_managers").select("resort_id").eq("user_id", userId)
			]);
			const roles = (roleRes.data ?? []).map((r) => r.role);
			return {
				role: roles.includes("admin") ? "admin" : roles[0] ?? "manager",
				fullName: profileRes.data?.full_name || profileRes.data?.email || "",
				managedResortIds: (managedRes.data ?? []).map((r) => r.resort_id)
			};
		}
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value: {
			session,
			user: session?.user ?? null,
			loading,
			role: meta?.role ?? null,
			fullName: meta?.fullName ?? "",
			isAdmin: meta?.role === "admin",
			managedResortIds: meta?.managedResortIds ?? []
		},
		children
	});
}
function useAuth() {
	return (0, import_react.useContext)(AuthContext);
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$15 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Sign in | Knowledge Base" },
			{
				name: "description",
				content: "Pick your role to sign in to the Sterling Holidays internal resort knowledge base."
			},
			{
				name: "robots",
				content: "noindex, nofollow"
			},
			{
				property: "og:title",
				content: "Sign in | Knowledge Base"
			},
			{
				property: "og:description",
				content: "Pick your role to sign in to the Sterling Holidays internal resort knowledge base."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "Sign in | Knowledge Base"
			},
			{
				name: "twitter:description",
				content: "Pick your role to sign in to the Sterling Holidays internal resort knowledge base."
			},
			{
				property: "og:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2466e43b25ee343c7a883b32778dea39/id-preview-f52b9148--55fc2c81-7470-4496-8d96-2b29953ce226.lovable.app-1786456935776.png"
			},
			{
				name: "twitter:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2466e43b25ee343c7a883b32778dea39/id-preview-f52b9148--55fc2c81-7470-4496-8d96-2b29953ce226.lovable.app-1786456935776.png"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$15.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-right"
		})] })
	});
}
var $$splitComponentImporter$12 = () => import("./routes-DXoktheH.mjs");
var Route$14 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Sign in | Knowledge Base" },
		{
			name: "description",
			content: "Pick your role to sign in to the Sterling Holidays internal resort knowledge base."
		},
		{
			property: "og:title",
			content: "Sign in | Knowledge Base"
		},
		{
			property: "og:description",
			content: "Pick your role to sign in to the Sterling Holidays internal resort knowledge base."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./route-CUuz1O3w.mjs");
var Route$13 = createFileRoute("/_authenticated")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./api-docs-BMTVgA-r.mjs");
var Route$12 = createFileRoute("/api-docs")({
	head: () => ({ meta: [
		{ title: "Resort Metadata API v1 — Developer Documentation" },
		{
			name: "description",
			content: "Authenticate with a bearer token and pull full or partial Sterling resort metadata: profile, rooms, dining, banquets, activities, seasonality and more."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:title",
			content: "Resort Metadata API v1 — Developer Documentation"
		},
		{
			property: "og:description",
			content: "Endpoints, scopes, rate limits, error codes and examples for the Sterling resort metadata API."
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./api-access-BSFvQo6v.mjs");
var Route$11 = createFileRoute("/_authenticated/api-access")({
	head: () => ({ meta: [
		{ title: "API access & tokens | Sterling Knowledge Base" },
		{
			name: "description",
			content: "Create partner API clients, issue scoped access tokens and monitor resort metadata API usage."
		},
		{
			property: "og:title",
			content: "API access & tokens | Sterling Knowledge Base"
		},
		{
			property: "og:description",
			content: "Issue and revoke scoped API tokens for the Sterling resort metadata API."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./approvals-Du597Nbm.mjs");
var Route$10 = createFileRoute("/_authenticated/approvals")({
	head: () => ({ meta: [
		{ title: "Approvals | Sterling Knowledge Base" },
		{
			name: "description",
			content: "Review, approve or return resort content submitted by resort managers."
		},
		{
			property: "og:title",
			content: "Approvals | Sterling Knowledge Base"
		},
		{
			property: "og:description",
			content: "Review content submitted by resort managers."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./audit-CJIkkaTY.mjs");
var Route$9 = createFileRoute("/_authenticated/audit")({
	head: () => ({ meta: [
		{ title: "Audit trail | Sterling Knowledge Base" },
		{
			name: "description",
			content: "Chronological record of who added, edited, approved or published resort content."
		},
		{
			property: "og:title",
			content: "Audit trail | Sterling Knowledge Base"
		},
		{
			property: "og:description",
			content: "Who changed what, and when, across the knowledge base."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./directory-DdwKhQyv.mjs");
var Route$8 = createFileRoute("/_authenticated/directory")({
	head: () => ({ meta: [
		{ title: "Resort directory | Sterling Knowledge Base" },
		{
			name: "description",
			content: "Browse every published Sterling Holidays resort with location, zone and approved knowledge content."
		},
		{
			property: "og:title",
			content: "Resort directory | Sterling Knowledge Base"
		},
		{
			property: "og:description",
			content: "Browse every published Sterling Holidays resort in one internal directory."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./team-DIcCFGvC.mjs");
var Route$7 = createFileRoute("/_authenticated/team")({
	head: () => ({ meta: [
		{ title: "Team & access | Sterling Knowledge Base" },
		{
			name: "description",
			content: "Assign resort managers to resorts and manage administrator access."
		},
		{
			property: "og:title",
			content: "Team & access | Sterling Knowledge Base"
		},
		{
			property: "og:description",
			content: "Assign managers to resorts and manage admin access."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
/** Pull the plain text out of the newest user message. */
function lastUserText(messages) {
	for (let i = messages.length - 1; i >= 0; i--) {
		const m = messages[i];
		if (m?.role !== "user") continue;
		return m.parts.map((p) => p.type === "text" ? p.text : "").join(" ").trim();
	}
	return "";
}
/** Map UIMessage conversation history to CoreMessage context. */
function getCoreMessages(uiMessages) {
	const coreMessages = [];
	for (const m of uiMessages) {
		if (m?.role !== "user" && m?.role !== "assistant") continue;
		const textContent = (m.parts ?? []).map((p) => p.type === "text" ? p.text : "").join(" ").trim();
		if (textContent) coreMessages.push({
			role: m.role,
			content: textContent
		});
	}
	return coreMessages;
}
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
var Route$6 = createFileRoute("/api/chat")({ server: { handlers: { POST: async ({ request }) => {
	const body = await request.json();
	if (!Array.isArray(body.messages)) return new Response("Messages are required", { status: 400 });
	const messages = body.messages;
	const query = lastUserText(messages);
	const [kb, sim] = await Promise.all([import("./kb-search.server-Dct-JlE0.mjs"), import("./mock-concierge.server-DxEJLSz2.mjs")]);
	const lovableKey = process.env.LOVABLE_API_KEY;
	const openaiKey = process.env.OPENAI_API_KEY;
	const geminiKey = process.env.GEMINI_API_KEY;
	let model = null;
	if (lovableKey) try {
		const { createLovableAiGatewayProvider } = await import("./ai-gateway.server-oNXqK0ri.mjs");
		model = createLovableAiGatewayProvider(lovableKey).chatModel("gpt-4o-mini");
	} catch (err) {
		console.error("Failed to initialize Lovable AI Gateway:", err);
	}
	else if (openaiKey) try {
		const { createOpenAICompatible } = await import("../_libs/ai-sdk__openai-compatible.mjs").then((n) => n.n);
		model = createOpenAICompatible({
			name: "openai",
			baseURL: "https://api.openai.com/v1",
			apiKey: openaiKey
		}).chatModel("gpt-4o-mini");
	} catch (err) {
		console.error("Failed to initialize OpenAI provider:", err);
	}
	else if (geminiKey) try {
		const { createOpenAICompatible } = await import("../_libs/ai-sdk__openai-compatible.mjs").then((n) => n.n);
		model = createOpenAICompatible({
			name: "gemini",
			baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
			apiKey: geminiKey
		}).chatModel("gemini-1.5-flash");
	} catch (err) {
		console.error("Failed to initialize Gemini provider:", err);
	}
	const authHeader = request.headers.get("authorization") || "";
	let userToken = "";
	if (authHeader.toLowerCase().startsWith("bearer ")) userToken = authHeader.slice(7).trim();
	let dbClient = kb.supabaseAdmin;
	if (userToken && userToken !== "undefined" && userToken !== "null") try {
		const { createClient } = await import("../_libs/supabase__supabase-js.mjs").then((n) => n.n);
		const SUPABASE_URL = process.env.SUPABASE_URL || "https://utrefkljavjyiuqollqg.supabase.co";
		const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_m25X8F3TWANXm-_sq6-WIw_bX-c2hJ7";
		const isNewSupabaseApiKey = (value) => value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
		const createSupabaseFetch = (supabaseKey) => {
			return (input, init) => {
				const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
				if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
				if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
				headers.set("apikey", supabaseKey);
				return fetch(input, {
					...init,
					headers
				});
			};
		};
		dbClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
			global: {
				fetch: createSupabaseFetch(SUPABASE_PUBLISHABLE_KEY),
				headers: { Authorization: `Bearer ${userToken}` }
			},
			auth: {
				storage: void 0,
				persistSession: false,
				autoRefreshToken: false
			}
		});
	} catch (err) {
		console.error("Failed to initialize user-authenticated Supabase client:", err);
	}
	const stream = createUIMessageStream({
		originalMessages: messages,
		execute: async ({ writer }) => {
			const index = await kb.resortIndex(dbClient);
			const plan = sim.planFor(query, index.map((r) => r.name));
			const searchId = `kb-${Date.now()}`;
			writer.write({
				type: "tool-input-available",
				toolCallId: searchId,
				toolName: "searchKnowledge",
				input: {
					query,
					resort: plan.resortHint ?? ""
				}
			});
			const found = await kb.searchKnowledge(query, plan.resortHint, dbClient);
			const named = plan.resortHint ? found.filter((h) => h.name === plan.resortHint) : [];
			const hits = named.length ? named : found;
			writer.write({
				type: "tool-output-available",
				toolCallId: searchId,
				output: { matches: hits.map((h) => ({
					resort: h.name,
					location: `${h.city}, ${h.state}`,
					link: `/resorts/${h.slug}`
				})) }
			});
			let images = [];
			if (plan.wantsImages) {
				const imgId = `img-${Date.now()}`;
				writer.write({
					type: "tool-input-available",
					toolCallId: imgId,
					toolName: "findImages",
					input: {
						subject: query,
						resort: plan.resortHint ?? ""
					}
				});
				images = await kb.findImages(query, plan.resortHint ?? hits[0]?.name, dbClient);
				writer.write({
					type: "tool-output-available",
					toolCallId: imgId,
					output: {
						subject: plan.resortHint ?? query,
						images
					}
				});
			}
			if (model) try {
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
${hits.map((hit) => `
### ${hit.name}
Location: ${hit.city}, ${hit.state} (${hit.zone} zone)
Summary: ${hit.summary}
Detailed Facts:
${hit.facts}
`).join("\n\n")}

${images.length ? `Retrieved Images:
${images.map((img) => `- Path: ${img.path}, Caption: ${img.caption}, Category: ${img.category}`).join("\n")}` : ""}`;
				const { streamText } = await import("../_libs/@ai-sdk/react+[...].mjs").then((n) => n.a);
				const result = streamText({
					model,
					system: systemPrompt,
					messages: coreMessages
				});
				const textId = `txt-${Date.now()}`;
				writer.write({
					type: "text-start",
					id: textId
				});
				for await (const chunk of result.textStream) writer.write({
					type: "text-delta",
					id: textId,
					delta: chunk
				});
				writer.write({
					type: "text-end",
					id: textId
				});
			} catch (e) {
				console.error("[api/chat] Error during LLM generation, falling back to simulator:", e);
				const text = sim.composeAnswer(plan, hits, images);
				const textId = `txt-${Date.now()}`;
				writer.write({
					type: "text-start",
					id: textId
				});
				for (const chunk of text.match(/\S+\s*/g) ?? [text]) {
					writer.write({
						type: "text-delta",
						id: textId,
						delta: chunk
					});
					await sleep(12);
				}
				writer.write({
					type: "text-end",
					id: textId
				});
			}
			else {
				const text = "_Note: Running in offline simulation mode. To enable real AI responses, configure LOVABLE_API_KEY, OPENAI_API_KEY, or GEMINI_API_KEY._\n\n" + sim.composeAnswer(plan, hits, images);
				const textId = `txt-${Date.now()}`;
				writer.write({
					type: "text-start",
					id: textId
				});
				for (const chunk of text.match(/\S+\s*/g) ?? [text]) {
					writer.write({
						type: "text-delta",
						id: textId,
						delta: chunk
					});
					await sleep(12);
				}
				writer.write({
					type: "text-end",
					id: textId
				});
			}
		},
		onError: (error) => {
			console.error("[api/chat]", error);
			return "The knowledge base could not be reached just now. Please retry.";
		}
	});
	return createUIMessageStreamResponse({ stream });
} } } });
var $$splitComponentImporter$4 = () => import("./assistant-Bb-uD4P-.mjs");
var Route$5 = createFileRoute("/_authenticated/assistant/")({
	head: () => ({ meta: [
		{ title: "Ask the knowledge base | Sterling Concierge" },
		{
			name: "description",
			content: "Chat with Sterling Concierge to find resort rooms, dining, activities, policies and photographs instantly."
		},
		{
			property: "og:title",
			content: "Ask the knowledge base | Sterling Concierge"
		},
		{
			property: "og:description",
			content: "AI answers across every Sterling resort knowledge record."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("../_threadId-aqvIKoSG.mjs");
var Route$4 = createFileRoute("/_authenticated/assistant/$threadId")({
	head: () => ({ meta: [
		{ title: "Sterling Concierge | Resort knowledge chat" },
		{
			name: "description",
			content: "Ask Sterling Concierge about any resort — rooms, dining, banquets, activities, seasonality and photographs."
		},
		{
			property: "og:title",
			content: "Sterling Concierge | Resort knowledge chat"
		},
		{
			property: "og:description",
			content: "Conversational answers drawn from the Sterling resort knowledge base."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./resorts._slug-CcW6sG-9.mjs");
var Route$3 = createFileRoute("/_authenticated/resorts/$slug")({
	head: () => ({ meta: [
		{ title: "Resort microsite | Sterling Knowledge Base" },
		{
			name: "description",
			content: "Tabbed resort microsite: overview, destination, rooms, dining, banquets, activities, nearby, seasonality, contacts, FAQs and gallery."
		},
		{
			property: "og:title",
			content: "Resort microsite | Sterling Knowledge Base"
		},
		{
			property: "og:description",
			content: "Approved Sterling resort knowledge across rooms, dining, banquets, activities and more."
		},
		{
			property: "og:type",
			content: "article"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./workspace-DbKoCiQJ.mjs");
var Route$2 = createFileRoute("/_authenticated/workspace/")({
	head: () => ({ meta: [
		{ title: "Content workspace | Sterling Knowledge Base" },
		{
			name: "description",
			content: "Create, update and submit resort knowledge content for head-office approval."
		},
		{
			property: "og:title",
			content: "Content workspace | Sterling Knowledge Base"
		},
		{
			property: "og:description",
			content: "Manage resort content and submit it for approval."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_resortId-BUm_cXx7.mjs");
var Route$1 = createFileRoute("/_authenticated/workspace/$resortId")({
	validateSearch: (search) => {
		const out = {};
		if (typeof search["section"] === "string") out.section = search["section"];
		if (typeof search["change"] === "string") out.change = search["change"];
		return out;
	},
	head: () => ({ meta: [
		{ title: "Edit resort content | Sterling Knowledge Base" },
		{
			name: "description",
			content: "Add resort sections, upload imagery and submit updates for head-office approval."
		},
		{
			property: "og:title",
			content: "Edit resort content | Sterling Knowledge Base"
		},
		{
			property: "og:description",
			content: "Add resort sections, imagery and submit updates for approval."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var CORS = {
	"access-control-allow-origin": "*",
	"access-control-allow-methods": "GET, OPTIONS",
	"access-control-allow-headers": "authorization, x-api-key, content-type",
	"access-control-max-age": "86400"
};
function json(body, status = 200, extra = {}) {
	return new Response(JSON.stringify(body, null, 2), {
		status,
		headers: {
			"content-type": "application/json; charset=utf-8",
			...CORS,
			...extra
		}
	});
}
function fail(status, error, message, extra) {
	return json({
		error,
		message,
		...extra
	}, status);
}
var Route = createFileRoute("/api/public  v1/$")({ server: { handlers: {
	OPTIONS: async () => new Response(null, {
		status: 204,
		headers: CORS
	}),
	GET: async ({ request, params }) => {
		const started = Date.now();
		const url = new URL(request.url);
		const segments = (params._splat ?? "").split("/").filter(Boolean);
		const gateway = await import("./api-gateway.server-y4uYzWgM.mjs");
		if (segments[0] === "sections" && segments.length === 1) return json({ sections: API_SECTIONS.map(({ key, label, description }) => ({
			key,
			label,
			description
		})) });
		const token = gateway.bearerFrom(request);
		const auth = await gateway.authenticate(token);
		const ip = request.headers.get("cf-connecting-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
		const userAgent = request.headers.get("user-agent") ?? "";
		const finish = async (response, ctx) => {
			try {
				await gateway.logRequest({
					ctx,
					path: url.pathname + (url.search || ""),
					method: "GET",
					status: response.status,
					durationMs: Date.now() - started,
					ip,
					userAgent
				});
			} catch (error) {
				console.error("api log failed", error);
			}
			return response;
		};
		if ("error" in auth) return finish(fail(auth.status, auth.error, auth.message), null);
		const ctx = auth;
		const rate = await gateway.checkRateLimit(ctx);
		if (!rate.allowed) return finish(json({
			error: "rate_limited",
			message: `Rate limit of ${ctx.rateLimit} requests per minute exceeded.`
		}, 429, { "retry-after": "60" }), ctx);
		const resolved = gateway.resolveSections(url.searchParams.get("include"), ctx.scopes);
		let sections;
		if (Array.isArray(resolved)) sections = resolved;
		else {
			if (resolved.invalid.length) return finish(fail(400, "invalid_section", `Unknown section(s): ${resolved.invalid.join(", ")}. Valid sections: ${SECTION_KEYS.join(", ")}.`), ctx);
			if (resolved.denied.length) return finish(fail(403, "scope_denied", `Your token is not scoped for: ${resolved.denied.join(", ")}.`, { granted_scopes: ctx.scopes }), ctx);
			sections = resolved.asked;
		}
		try {
			if (segments[0] === "resorts" && segments.length === 1) {
				const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 25, 1), 100);
				const offset = Math.max(Number(url.searchParams.get("offset")) || 0, 0);
				const result = await gateway.listResorts({
					ctx,
					sections,
					search: url.searchParams.get("search"),
					zone: url.searchParams.get("zone"),
					state: url.searchParams.get("state"),
					limit,
					offset
				});
				return finish(json({
					meta: {
						client: ctx.clientName,
						total: result.total,
						limit,
						offset,
						included_sections: sections,
						generated_at: (/* @__PURE__ */ new Date()).toISOString()
					},
					data: result.data
				}), ctx);
			}
			if (segments[0] === "resorts" && segments.length === 2) {
				const resort = await gateway.getResort({
					ctx,
					slug: decodeURIComponent(segments[1]),
					sections
				});
				if (!resort) return finish(fail(404, "not_found", "No published resort matches that slug or id for this token."), ctx);
				return finish(json({
					meta: {
						client: ctx.clientName,
						included_sections: sections,
						generated_at: (/* @__PURE__ */ new Date()).toISOString()
					},
					data: resort
				}), ctx);
			}
			if (segments[0] === "me" && segments.length === 1) return finish(json({
				client: ctx.clientName,
				granted_scopes: ctx.scopes,
				rate_limit_per_minute: ctx.rateLimit,
				resort_access: ctx.allowedResortIds.length ? "restricted" : "all_published",
				requests_last_minute: rate.used
			}), ctx);
			return finish(fail(404, "unknown_endpoint", "Valid endpoints: /api/public/v1/resorts, /api/public/v1/resorts/{slug}, /api/public/v1/sections, /api/public/v1/me."), ctx);
		} catch (error) {
			console.error("api error", error);
			return finish(fail(500, "server_error", "The request could not be completed. Please retry."), ctx);
		}
	}
} } });
var IndexRoute = Route$14.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$15
});
var AuthenticatedRouteRoute = Route$13.update({
	id: "/_authenticated",
	getParentRoute: () => Route$15
});
var ApiDocsRoute = Route$12.update({
	id: "/api-docs",
	path: "/api-docs",
	getParentRoute: () => Route$15
});
var AuthenticatedApiAccessRoute = Route$11.update({
	id: "/api-access",
	path: "/api-access",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedApprovalsRoute = Route$10.update({
	id: "/approvals",
	path: "/approvals",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAuditRoute = Route$9.update({
	id: "/audit",
	path: "/audit",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedDirectoryRoute = Route$8.update({
	id: "/directory",
	path: "/directory",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedTeamRoute = Route$7.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => AuthenticatedRouteRoute
});
var ApiChatRoute = Route$6.update({
	id: "/api/chat",
	path: "/api/chat",
	getParentRoute: () => Route$15
});
var AuthenticatedAssistantIndexRoute = Route$5.update({
	id: "/assistant/",
	path: "/assistant/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedAssistantThreadIdRoute = Route$4.update({
	id: "/assistant/$threadId",
	path: "/assistant/$threadId",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedResortsSlugRoute = Route$3.update({
	id: "/resorts/$slug",
	path: "/resorts/$slug",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedWorkspaceIndexRoute = Route$2.update({
	id: "/workspace/",
	path: "/workspace/",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedWorkspaceResortIdRoute = Route$1.update({
	id: "/workspace/$resortId",
	path: "/workspace/$resortId",
	getParentRoute: () => AuthenticatedRouteRoute
});
var ApiPublicv1SplatRoute = Route.update({
	id: "/api/public  v1/$",
	path: "/api/public  v1/$",
	getParentRoute: () => Route$15
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedApiAccessRoute,
	AuthenticatedApprovalsRoute,
	AuthenticatedAuditRoute,
	AuthenticatedDirectoryRoute,
	AuthenticatedTeamRoute,
	AuthenticatedAssistantThreadIdRoute,
	AuthenticatedResortsSlugRoute,
	AuthenticatedWorkspaceResortIdRoute,
	AuthenticatedAssistantIndexRoute,
	AuthenticatedWorkspaceIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	ApiDocsRoute,
	ApiChatRoute,
	ApiPublicv1SplatRoute
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { useAuth as a, Route$4 as i, Route$1 as n, Route$3 as r, router_exports as t };
