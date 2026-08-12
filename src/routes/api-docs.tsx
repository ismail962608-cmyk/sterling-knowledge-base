import { createFileRoute, Link } from "@tanstack/react-router";
import { X } from "lucide-react";

import { API_SECTIONS, DEFAULT_SCOPES, SENSITIVE_SECTIONS } from "@/lib/api-access";

export const Route = createFileRoute("/api-docs")({
  head: () => ({
    meta: [
      { title: "Resort Metadata API v1 — Developer Documentation" },
      {
        name: "description",
        content:
          "Authenticate with a bearer token and pull full or partial Sterling resort metadata: profile, rooms, dining, banquets, activities, seasonality and more.",
      },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Resort Metadata API v1 — Developer Documentation" },
      {
        property: "og:description",
        content:
          "Endpoints, scopes, rate limits, error codes and examples for the Sterling resort metadata API.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ApiDocsPage,
});

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-3 overflow-x-auto rounded-lg border bg-muted/40 p-4 text-xs leading-relaxed">
      <code>{children}</code>
    </pre>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t pt-8">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function ApiDocsPage() {
  const nav = [
    ["overview", "Overview"],
    ["auth", "Authentication"],
    ["endpoints", "Endpoints"],
    ["sections", "Data sections & scopes"],
    ["partial", "Full vs partial payloads"],
    ["examples", "Examples"],
    ["errors", "Errors"],
    ["limits", "Rate limits & security"],
  ] as const;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 relative">
      <div className="absolute right-6 top-6 z-50">
        <Link
          to="/"
          className="flex h-10 w-10 items-center justify-center rounded-full border bg-background/80 shadow-sm backdrop-blur transition-colors hover:bg-muted"
        >
          <X className="h-5 w-5" />
          <span className="sr-only">Exit</span>
        </Link>
      </div>
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Version 1</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Resort Metadata API</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          A read-only HTTPS/JSON API for approved partners to consume Sterling resort metadata —
          either the complete record or only the sections your token is scoped to.
        </p>
      </header>

      <nav className="mt-8 flex flex-wrap gap-2 text-sm">
        {nav.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="rounded-full border px-3 py-1 hover:bg-muted">
            {label}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-10">
        <Section id="overview" title="Overview">
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Base URL: <code>https://&lt;your-domain&gt;/api/public/v1</code>
            </li>
            <li>Only GET requests. All responses are JSON, UTF-8.</li>
            <li>Only published, active resorts are exposed. Guest reviews are approved-only.</li>
            <li>CORS is open, but tokens must never be embedded in browser code.</li>
          </ul>
        </Section>

        <Section id="auth" title="Authentication">
          <p>
            Every request (except <code>/sections</code>) needs a bearer token issued to your client
            by a Sterling administrator. Tokens start with <code>sth_live_</code> and are shown only
            once at creation; only a hash is stored, so a lost token must be re-issued.
          </p>
          <Code>{`curl -H "Authorization: Bearer sth_live_xxxxxxxx" \\
  "https://<your-domain>/api/public/v1/resorts"

# x-api-key is also accepted
curl -H "x-api-key: sth_live_xxxxxxxx" \\
  "https://<your-domain>/api/public/v1/me"`}</Code>
          <p>
            A token can be revoked, expired, restricted to specific resorts, and scoped to specific
            data sections. Verify your effective access with <code>GET /me</code>.
          </p>
        </Section>

        <Section id="endpoints" title="Endpoints">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wide">
                <tr>
                  <th className="py-2">Endpoint</th>
                  <th className="py-2">Auth</th>
                  <th className="py-2">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="py-2 font-mono text-xs">GET /resorts</td>
                  <td className="py-2">Token</td>
                  <td className="py-2">
                    Paginated resort list. Query: <code>search</code>, <code>zone</code>,{" "}
                    <code>state</code>, <code>include</code>, <code>limit</code> (1–100, default 25),{" "}
                    <code>offset</code>.
                  </td>
                </tr>
                <tr className="border-t">
                  <td className="py-2 font-mono text-xs">GET /resorts/&#123;slug&#125;</td>
                  <td className="py-2">Token</td>
                  <td className="py-2">
                    One resort by slug or id, with all sections your token allows unless{" "}
                    <code>include</code> narrows it.
                  </td>
                </tr>
                <tr className="border-t">
                  <td className="py-2 font-mono text-xs">GET /sections</td>
                  <td className="py-2">None</td>
                  <td className="py-2">Catalogue of section keys and what each contains.</td>
                </tr>
                <tr className="border-t">
                  <td className="py-2 font-mono text-xs">GET /me</td>
                  <td className="py-2">Token</td>
                  <td className="py-2">
                    Your client name, granted scopes, rate limit and resort access.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="sections" title="Data sections & scopes">
          <p>
            Core resort fields (name, slug, zone, state, city, address, summary, tags, hero image)
            are always returned. Everything else is a scoped section:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wide">
                <tr>
                  <th className="py-2">Key</th>
                  <th className="py-2">Contains</th>
                </tr>
              </thead>
              <tbody>
                {API_SECTIONS.map((s) => (
                  <tr key={s.key} className="border-t align-top">
                    <td className="py-2 font-mono text-xs">
                      {s.key}
                      {SENSITIVE_SECTIONS.includes(s.key) ? (
                        <span className="ml-1 text-[10px] uppercase text-destructive">
                          restricted
                        </span>
                      ) : null}
                    </td>
                    <td className="py-2">
                      <span className="font-medium text-foreground">{s.label}</span> —{" "}
                      {s.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Standard partner tokens are issued with:{" "}
            <code>{DEFAULT_SCOPES.join(", ")}</code>. Restricted sections are granted only on
            request.
          </p>
        </Section>

        <Section id="partial" title="Full vs partial payloads">
          <p>
            Omit <code>include</code> to receive every section your token allows (full metadata).
            Pass a comma-separated list to receive only those sections — smaller, faster responses.
          </p>
          <Code>{`# Full record
GET /api/public/v1/resorts/sterling-munnar

# Only rooms and dining
GET /api/public/v1/resorts/sterling-munnar?include=rooms,dining

# Core fields only (no sections)
GET /api/public/v1/resorts/sterling-munnar?include=none`}</Code>
          <p>
            Requesting a section outside your scope returns <code>403 scope_denied</code> rather than
            silently dropping data, so integrations fail loudly.
          </p>
        </Section>

        <Section id="examples" title="Examples">
          <p>List resorts in a zone with room data:</p>
          <Code>{`curl -H "Authorization: Bearer $STERLING_API_TOKEN" \\
  "https://<your-domain>/api/public/v1/resorts?zone=South&include=rooms&limit=10"`}</Code>
          <p>Sample response:</p>
          <Code>{`{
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
}`}</Code>
          <p>Node.js:</p>
          <Code>{`const res = await fetch(
  "https://<your-domain>/api/public/v1/resorts/sterling-munnar?include=profile,rooms",
  { headers: { Authorization: \`Bearer \${process.env.STERLING_API_TOKEN}\` } },
);
if (!res.ok) throw new Error((await res.json()).message);
const { data } = await res.json();`}</Code>
          <p>Python:</p>
          <Code>{`import os, requests
r = requests.get(
    "https://<your-domain>/api/public/v1/resorts",
    headers={"Authorization": f"Bearer {os.environ['STERLING_API_TOKEN']}"},
    params={"include": "profile,seasonality", "limit": 50},
    timeout=30,
)
r.raise_for_status()
resorts = r.json()["data"]`}</Code>
        </Section>

        <Section id="errors" title="Errors">
          <p>
            Errors use standard HTTP status codes with a stable <code>error</code> code and a
            human-readable <code>message</code>.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase tracking-wide">
                <tr>
                  <th className="py-2">Status</th>
                  <th className="py-2">Code</th>
                  <th className="py-2">Meaning</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["400", "invalid_section", "An include value is not a known section key."],
                  ["401", "unauthorized", "Missing, malformed, revoked or expired token."],
                  ["403", "scope_denied", "Token is not scoped for a requested section."],
                  ["404", "not_found", "No published resort matches that slug or id."],
                  ["404", "unknown_endpoint", "The path is not part of v1."],
                  ["429", "rate_limited", "Per-minute request limit exceeded. Retry after 60s."],
                  ["500", "server_error", "Unexpected failure. Retry with backoff."],
                ].map(([status, code, meaning]) => (
                  <tr key={code as string} className="border-t">
                    <td className="py-2">{status}</td>
                    <td className="py-2 font-mono text-xs">{code}</td>
                    <td className="py-2">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="limits" title="Rate limits & security">
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Each token carries its own per-minute limit (60 by default). Exceeding it returns{" "}
              <code>429</code> with a <code>Retry-After: 60</code> header.
            </li>
            <li>Every request is logged with path, status, duration and caller IP for auditing.</li>
            <li>
              Tokens are stored only as SHA-256 hashes. Keep them server-side, in environment
              variables or a secret manager — never in browsers or mobile apps.
            </li>
            <li>Cache responses for at least 15 minutes; metadata changes infrequently.</li>
            <li>Report a suspected leak immediately so the token can be revoked and re-issued.</li>
          </ul>
          <p>
            Need access or a wider scope? Contact your Sterling account manager with your intended
            use case and the sections you require.
          </p>
        </Section>
      </div>
    </div>
  );
}