import { i as SENSITIVE_SECTIONS, n as DEFAULT_SCOPES, t as API_SECTIONS } from "./api-access-DAm06mot.mjs";
import { i as require_jsx_runtime } from "../_libs/@ai-sdk/react+[...].mjs";
import { v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-docs-BMTVgA-r.js
var import_jsx_runtime = require_jsx_runtime();
function Code({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
		className: "mt-3 overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs leading-relaxed",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children })
	});
}
function Section({ id, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: "scroll-mt-24 border-t pt-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-xl font-semibold tracking-tight",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground",
			children
		})]
	});
}
function ApiDocsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-6 py-12 relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-6 top-6 z-50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex h-10 w-10 items-center justify-center rounded-full border bg-background/80 shadow-sm backdrop-blur transition-colors hover:bg-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "Exit"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-semibold uppercase tracking-[0.2em] text-primary",
					children: "Version 1"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-3xl font-semibold tracking-tight",
					children: "Resort Metadata API"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 max-w-2xl text-sm text-muted-foreground",
					children: "A read-only HTTPS/JSON API for approved partners to consume Sterling resort metadata — either the complete record or only the sections your token is scoped to."
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "mt-8 flex flex-wrap gap-2 text-sm",
				children: [
					["overview", "Overview"],
					["auth", "Authentication"],
					["endpoints", "Endpoints"],
					["sections", "Data sections & scopes"],
					["partial", "Full vs partial payloads"],
					["examples", "Examples"],
					["errors", "Errors"],
					["limits", "Rate limits & security"]
				].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `#${id}`,
					className: "rounded-full border px-3 py-1 hover:bg-muted",
					children: label
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 space-y-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						id: "overview",
						title: "Overview",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "list-disc space-y-1 pl-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Base URL: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "https://<your-domain>/api/public/v1" })] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Only GET requests. All responses are JSON, UTF-8." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Only published, active resorts are exposed. Guest reviews are approved-only." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "CORS is open, but tokens must never be embedded in browser code." })
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						id: "auth",
						title: "Authentication",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Every request (except ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "/sections" }),
								") needs a bearer token issued to your client by a Sterling administrator. Tokens start with ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "sth_live_" }),
								" and are shown only once at creation; only a hash is stored, so a lost token must be re-issued."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: `curl -H "Authorization: Bearer sth_live_xxxxxxxx" \\
  "https://<your-domain>/api/public/v1/resorts"

# x-api-key is also accepted
curl -H "x-api-key: sth_live_xxxxxxxx" \\
  "https://<your-domain>/api/public/v1/me"` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"A token can be revoked, expired, restricted to specific resorts, and scoped to specific data sections. Verify your effective access with ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "GET /me" }),
								"."
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
						id: "endpoints",
						title: "Endpoints",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "text-left text-xs uppercase tracking-wide",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2",
											children: "Endpoint"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2",
											children: "Auth"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2",
											children: "Description"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 font-mono text-xs",
												children: "GET /resorts"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "Token"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2",
												children: [
													"Paginated resort list. Query: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "search" }),
													", ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "zone" }),
													",",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "state" }),
													", ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "include" }),
													", ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "limit" }),
													" (1–100, default 25),",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "offset" }),
													"."
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 font-mono text-xs",
												children: "GET /resorts/{slug}"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "Token"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "py-2",
												children: [
													"One resort by slug or id, with all sections your token allows unless",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "include" }),
													" narrows it."
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 font-mono text-xs",
												children: "GET /sections"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "None"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "Catalogue of section keys and what each contains."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2 font-mono text-xs",
												children: "GET /me"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "Token"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "py-2",
												children: "Your client name, granted scopes, rate limit and resort access."
											})
										]
									})
								] })]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						id: "sections",
						title: "Data sections & scopes",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Core resort fields (name, slug, zone, state, city, address, summary, tags, hero image) are always returned. Everything else is a scoped section:" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-x-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
									className: "w-full text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
										className: "text-left text-xs uppercase tracking-wide",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2",
											children: "Key"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2",
											children: "Contains"
										})] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: API_SECTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "border-t align-top",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2 font-mono text-xs",
											children: [s.key, SENSITIVE_SECTIONS.includes(s.key) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "ml-1 text-[10px] uppercase text-destructive",
												children: "restricted"
											}) : null]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "py-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium text-foreground",
													children: s.label
												}),
												" —",
												" ",
												s.description
											]
										})]
									}, s.key)) })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Standard partner tokens are issued with:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: DEFAULT_SCOPES.join(", ") }),
								". Restricted sections are granted only on request."
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						id: "partial",
						title: "Full vs partial payloads",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Omit ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "include" }),
								" to receive every section your token allows (full metadata). Pass a comma-separated list to receive only those sections — smaller, faster responses."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: `# Full record
GET /api/public/v1/resorts/sterling-munnar

# Only rooms and dining
GET /api/public/v1/resorts/sterling-munnar?include=rooms,dining

# Core fields only (no sections)
GET /api/public/v1/resorts/sterling-munnar?include=none` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Requesting a section outside your scope returns ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "403 scope_denied" }),
								" rather than silently dropping data, so integrations fail loudly."
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						id: "examples",
						title: "Examples",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "List resorts in a zone with room data:" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: `curl -H "Authorization: Bearer $STERLING_API_TOKEN" \\
  "https://<your-domain>/api/public/v1/resorts?zone=South&include=rooms&limit=10"` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sample response:" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: `{
  "meta": {
    "client": "Acme Travel",
    "total": 4,
    "limit": 10,
    "offset": 0,
    "included_sections": ["rooms"],
    "generated_at": "2026-01-01T10:00:00.000Z"
  },
  "data": [
    {
      "slug": "sterling-munnar",
      "name": "Sterling Munnar",
      "zone": "South",
      "state": "Kerala",
      "city": "Munnar",
      "summary": "…",
      "tags": ["Hill station", "Family"],
      "rooms": [
        { "name": "Premium Room", "inventory": 42, "max_occupancy": "2 Adults + 1 Child" }
      ]
    }
  ]
}` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Node.js:" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: `const res = await fetch(
  "https://<your-domain>/api/public/v1/resorts/sterling-munnar?include=profile,rooms",
  { headers: { Authorization: \`Bearer \${process.env.STERLING_API_TOKEN}\` } },
);
if (!res.ok) throw new Error((await res.json()).message);
const { data } = await res.json();` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Python:" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: `import os, requests
r = requests.get(
    "https://<your-domain>/api/public/v1/resorts",
    headers={"Authorization": f"Bearer {os.environ['STERLING_API_TOKEN']}"},
    params={"include": "profile,seasonality", "limit": 50},
    timeout=30,
)
r.raise_for_status()
resorts = r.json()["data"]` })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						id: "errors",
						title: "Errors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Errors use standard HTTP status codes with a stable ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "error" }),
							" code and a human-readable ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "message" }),
							"."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "text-left text-xs uppercase tracking-wide",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2",
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2",
											children: "Code"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2",
											children: "Meaning"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [
									[
										"400",
										"invalid_section",
										"An include value is not a known section key."
									],
									[
										"401",
										"unauthorized",
										"Missing, malformed, revoked or expired token."
									],
									[
										"403",
										"scope_denied",
										"Token is not scoped for a requested section."
									],
									[
										"404",
										"not_found",
										"No published resort matches that slug or id."
									],
									[
										"404",
										"unknown_endpoint",
										"The path is not part of v1."
									],
									[
										"429",
										"rate_limited",
										"Per-minute request limit exceeded. Retry after 60s."
									],
									[
										"500",
										"server_error",
										"Unexpected failure. Retry with backoff."
									]
								].map(([status, code, meaning]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2",
											children: status
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2 font-mono text-xs",
											children: code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2",
											children: meaning
										})
									]
								}, code)) })]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						id: "limits",
						title: "Rate limits & security",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "list-disc space-y-1 pl-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Each token carries its own per-minute limit (60 by default). Exceeding it returns",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "429" }),
									" with a ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "Retry-After: 60" }),
									" header."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Every request is logged with path, status, duration and caller IP for auditing." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tokens are stored only as SHA-256 hashes. Keep them server-side, in environment variables or a secret manager — never in browsers or mobile apps." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Cache responses for at least 15 minutes; metadata changes infrequently." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Report a suspected leak immediately so the token can be revoked and re-issued." })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Need access or a wider scope? Contact your Sterling account manager with your intended use case and the sections you require." })]
					})
				]
			})
		]
	});
}
//#endregion
export { ApiDocsPage as component };
