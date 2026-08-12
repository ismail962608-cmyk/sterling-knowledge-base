import { i as __toESM } from "../_runtime.mjs";
import { i as SENSITIVE_SECTIONS, n as DEFAULT_SCOPES, s as sectionLabel, t as API_SECTIONS } from "./api-access-DAm06mot.mjs";
import { a as require_react, i as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as useAuth } from "./router-BZJde6QC.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { t as Button } from "./button-CEcCpetl.mjs";
import { t as Input } from "./input-B8Q2ztVi.mjs";
import { t as Textarea } from "./textarea-kko37XEX.mjs";
import { t as Skeleton } from "./skeleton-D9W9wFsj.mjs";
import { t as Switch } from "./switch-Cn1w-cIH.mjs";
import { D as KeyRound, R as Copy, X as BookOpen, _ as Plus, d as ShieldAlert, o as Trash2 } from "../_libs/lucide-react.mjs";
import { n as createServerFn } from "./server-BeEFVZ0G.mjs";
import { n as useServerFn, t as createSsrRpc } from "./createSsrRpc-DTroa1QN.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-BwEYpNj2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-access-BHeDb1gz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var listApiClients = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("24b00f2cf1d1224c6e4fe9d48d1da5faff683366744963fdd39c22ca5c13f178"));
var createApiClient = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	const name = input.name?.trim();
	if (!name) throw new Error("A client name is required.");
	if (name.length > 120) throw new Error("Client name is too long.");
	return {
		...input,
		name
	};
}).handler(createSsrRpc("18f939c3338e43c94c6d1e0c8b6b6ccd2b3fafb5ad5f0a453332fb3f772611ba"));
var updateApiClient = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => input).handler(createSsrRpc("480343f12bfdded5b96c643c20bc6dd794576392aad6382adfbbdc31f435d93d"));
createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => input).handler(createSsrRpc("ab4899462ce67905b0a92bf5c088c3aadbe249c32cd32dca4d2c4fbada71bf6e"));
var createApiToken = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => {
	if (!input.clientId) throw new Error("Select a client for this token.");
	if (!input.scopes?.length) throw new Error("Select at least one data section.");
	return input;
}).handler(createSsrRpc("d190c663ff61c9d1d8a7cefb97e3982fded7d66523bfd390cb64211b0198f62e"));
var revokeApiToken = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((input) => input).handler(createSsrRpc("acb899bf68d07f200ef0ef37cec2eca4e3ef1ed10e3ee210833af652a6be64a0"));
function ApiAccessPage() {
	const { isAdmin } = useAuth();
	const queryClient = useQueryClient();
	const load = useServerFn(listApiClients);
	const addClient = useServerFn(createApiClient);
	const patchClient = useServerFn(updateApiClient);
	const addToken = useServerFn(createApiToken);
	const revoke = useServerFn(revokeApiToken);
	const [name, setName] = (0, import_react.useState)("");
	const [organization, setOrganization] = (0, import_react.useState)("");
	const [contactEmail, setContactEmail] = (0, import_react.useState)("");
	const [notes, setNotes] = (0, import_react.useState)("");
	const [tokenClient, setTokenClient] = (0, import_react.useState)("");
	const [tokenName, setTokenName] = (0, import_react.useState)("");
	const [scopes, setScopes] = (0, import_react.useState)(DEFAULT_SCOPES);
	const [rateLimit, setRateLimit] = (0, import_react.useState)("60");
	const [expiryDays, setExpiryDays] = (0, import_react.useState)("365");
	const [issued, setIssued] = (0, import_react.useState)(null);
	const { data, isLoading } = useQuery({
		queryKey: ["api-access"],
		queryFn: () => load({}),
		enabled: isAdmin
	});
	const refresh = () => queryClient.invalidateQueries({ queryKey: ["api-access"] });
	const clientMutation = useMutation({
		mutationFn: () => addClient({ data: {
			name,
			organization,
			contactEmail,
			notes
		} }),
		onSuccess: () => {
			toast.success("API client created");
			setName("");
			setOrganization("");
			setContactEmail("");
			setNotes("");
			refresh();
		},
		onError: (e) => toast.error(e.message)
	});
	const tokenMutation = useMutation({
		mutationFn: () => addToken({ data: {
			clientId: tokenClient,
			name: tokenName,
			scopes,
			rateLimit: Number(rateLimit) || 60,
			expiresInDays: Number(expiryDays) || null
		} }),
		onSuccess: (res) => {
			setIssued(res.token);
			setTokenName("");
			toast.success("Token issued — copy it now, it is shown only once");
			refresh();
		},
		onError: (e) => toast.error(e.message)
	});
	const tokensByClient = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		(data?.tokens ?? []).forEach((t) => {
			map.set(t.client_id, [...map.get(t.client_id) ?? [], t]);
		});
		return map;
	}, [data]);
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border bg-card p-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mx-auto mb-3 h-8 w-8 text-muted-foreground" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Administrators only"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: "API clients and tokens can only be managed by an administrator."
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold tracking-tight",
					children: "API access"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Create partner clients, issue scoped tokens and monitor usage of the resort metadata API."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/api-docs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "mr-2 h-4 w-4" }), "API documentation"]
					})
				})]
			}),
			issued ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-primary/40 bg-primary/5 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: "New token — copy it now"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "This is the only time the full token is shown. Only its hash is stored."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
								className: "break-all rounded-md bg-background px-3 py-2 text-sm",
								children: issued
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								onClick: () => {
									navigator.clipboard.writeText(issued);
									toast.success("Token copied");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "mr-2 h-4 w-4" }), "Copy"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => setIssued(null),
								children: "Dismiss"
							})
						]
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold",
						children: "New API client"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Client name",
								value: name,
								onChange: (e) => setName(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Organisation",
								value: organization,
								onChange: (e) => setOrganization(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Contact email",
								value: contactEmail,
								onChange: (e) => setContactEmail(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								placeholder: "Notes — intended use, agreement reference",
								value: notes,
								onChange: (e) => setNotes(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => clientMutation.mutate(),
								disabled: !name.trim() || clientMutation.isPending,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 h-4 w-4" }), "Create client"]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-xl border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold",
						children: "Issue a token"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: "h-10 w-full rounded-md border bg-background px-3 text-sm",
								value: tokenClient,
								onChange: (e) => setTokenClient(e.target.value),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select a client…"
								}), (data?.clients ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c.id,
									children: c.name
								}, c.id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								placeholder: "Token label (e.g. Production)",
								value: tokenName,
								onChange: (e) => setTokenName(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 1,
									max: 600,
									value: rateLimit,
									onChange: (e) => setRateLimit(e.target.value),
									"aria-label": "Requests per minute"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: 0,
									value: expiryDays,
									onChange: (e) => setExpiryDays(e.target.value),
									"aria-label": "Expires in days (0 = never)"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Requests per minute · Expiry in days (0 = never expires)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
									children: "Data sections"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 grid gap-2 sm:grid-cols-2",
									children: API_SECTIONS.map((s) => {
										const on = scopes.includes(s.key);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex items-start gap-2 text-sm",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "checkbox",
												className: "mt-1",
												checked: on,
												onChange: () => setScopes((prev) => on ? prev.filter((x) => x !== s.key) : [...prev, s.key])
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [s.label, SENSITIVE_SECTIONS.includes(s.key) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-1 text-xs text-destructive",
												children: "sensitive"
											}) : null] })]
										}, s.key);
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => tokenMutation.mutate(),
								disabled: !tokenClient || !scopes.length || tokenMutation.isPending,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "mr-2 h-4 w-4" }), "Generate token"]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold",
					children: "Clients and tokens"
				}), isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Skeleton, { className: "h-40 w-full" }) : (data?.clients ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-xl border bg-card p-6 text-sm text-muted-foreground",
					children: "No API clients yet. Create one above to start sharing resort metadata."
				}) : (data?.clients ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border bg-card p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: c.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: [c.organization, c.contact_email].filter(Boolean).join(" · ") || "No organisation on record"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: c.allowed_resort_ids?.length ? `Restricted to ${c.allowed_resort_ids.length} resort(s)` : "Access to all published resorts"
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: c.is_active,
								onCheckedChange: async (v) => {
									await patchClient({ data: {
										id: c.id,
										isActive: v
									} });
									refresh();
								}
							}), c.is_active ? "Active" : "Disabled"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-2",
						children: [(tokensByClient.get(c.id) ?? []).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: cn("flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 text-sm", t.revoked_at && "opacity-60"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										t.name,
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("code", {
											className: "ml-1 text-xs",
											children: [t.token_prefix, "…"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: t.scopes.map(sectionLabel).join(", ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										t.rate_limit_per_minute,
										"/min ·",
										" ",
										t.expires_at ? `expires ${new Date(t.expires_at).toLocaleDateString()}` : "no expiry",
										" ",
										"·",
										" ",
										t.last_used_at ? `last used ${new Date(t.last_used_at).toLocaleString()}` : "never used"
									]
								})
							] }), t.revoked_at ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium text-destructive",
								children: "Revoked"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: async () => {
									await revoke({ data: { id: t.id } });
									toast.success("Token revoked");
									refresh();
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "mr-2 h-4 w-4" }), "Revoke"]
							})]
						}, t.id)), (tokensByClient.get(c.id) ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "No tokens issued yet."
						}) : null]
					})]
				}, c.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-xl border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold",
					children: "Recent API requests"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 overflow-x-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "text-left text-xs uppercase tracking-wide text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "Time"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "Path"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "Status"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "py-2",
									children: "Duration"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (data?.recentRequests ?? []).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: new Date(r.created_at).toLocaleString()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2 font-mono text-xs",
									children: r.path
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "py-2",
									children: r.status_code
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "py-2",
									children: [r.duration_ms, " ms"]
								})
							]
						}, r.id)) })]
					}), (data?.recentRequests ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-3 text-sm text-muted-foreground",
						children: "No API requests recorded yet."
					}) : null]
				})]
			})
		]
	});
}
//#endregion
export { ApiAccessPage as component };
