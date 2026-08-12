import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { useAuth } from "@/lib/auth";
import { API_SECTIONS, DEFAULT_SCOPES, SENSITIVE_SECTIONS, sectionLabel } from "@/lib/api-access";
import {
  createApiClient,
  createApiToken,
  listApiClients,
  revokeApiToken,
  updateApiClient,
} from "@/lib/api-admin.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { Copy, KeyRound, Plus, ShieldAlert, Trash2, BookOpen } from "lucide-react";

export const Route = createFileRoute("/_authenticated/api-access")({
  head: () => ({
    meta: [
      { title: "API access & tokens | Sterling Knowledge Base" },
      {
        name: "description",
        content:
          "Create partner API clients, issue scoped access tokens and monitor resort metadata API usage.",
      },
      { property: "og:title", content: "API access & tokens | Sterling Knowledge Base" },
      {
        property: "og:description",
        content: "Issue and revoke scoped API tokens for the Sterling resort metadata API.",
      },
    ],
  }),
  component: ApiAccessPage,
});

type TokenRow = {
  id: string;
  client_id: string;
  name: string;
  token_prefix: string;
  scopes: string[];
  rate_limit_per_minute: number;
  expires_at: string | null;
  last_used_at: string | null;
  revoked_at: string | null;
};

function ApiAccessPage() {
  const { isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const load = useServerFn(listApiClients);
  const addClient = useServerFn(createApiClient);
  const patchClient = useServerFn(updateApiClient);
  const addToken = useServerFn(createApiToken);
  const revoke = useServerFn(revokeApiToken);

  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [notes, setNotes] = useState("");

  const [tokenClient, setTokenClient] = useState("");
  const [tokenName, setTokenName] = useState("");
  const [scopes, setScopes] = useState<string[]>(DEFAULT_SCOPES);
  const [rateLimit, setRateLimit] = useState("60");
  const [expiryDays, setExpiryDays] = useState("365");
  const [issued, setIssued] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["api-access"],
    queryFn: () => load({}),
    enabled: isAdmin,
  });

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["api-access"] });

  const clientMutation = useMutation({
    mutationFn: () => addClient({ data: { name, organization, contactEmail, notes } }),
    onSuccess: () => {
      toast.success("API client created");
      setName("");
      setOrganization("");
      setContactEmail("");
      setNotes("");
      refresh();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const tokenMutation = useMutation({
    mutationFn: () =>
      addToken({
        data: {
          clientId: tokenClient,
          name: tokenName,
          scopes,
          rateLimit: Number(rateLimit) || 60,
          expiresInDays: Number(expiryDays) || null,
        },
      }),
    onSuccess: (res) => {
      setIssued(res.token);
      setTokenName("");
      toast.success("Token issued — copy it now, it is shown only once");
      refresh();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const tokensByClient = useMemo(() => {
    const map = new Map<string, TokenRow[]>();
    ((data?.tokens ?? []) as TokenRow[]).forEach((t) => {
      map.set(t.client_id, [...(map.get(t.client_id) ?? []), t]);
    });
    return map;
  }, [data]);

  if (!isAdmin) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center">
        <ShieldAlert className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
        <h1 className="text-lg font-semibold">Administrators only</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          API clients and tokens can only be managed by an administrator.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">API access</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Create partner clients, issue scoped tokens and monitor usage of the resort metadata API.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link to="/api-docs">
            <BookOpen className="mr-2 h-4 w-4" />
            API documentation
          </Link>
        </Button>
      </header>

      {issued ? (
        <div className="rounded-xl border border-primary/40 bg-primary/5 p-5">
          <p className="text-sm font-semibold">New token — copy it now</p>
          <p className="mt-1 text-xs text-muted-foreground">
            This is the only time the full token is shown. Only its hash is stored.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <code className="break-all rounded-md bg-background px-3 py-2 text-sm">{issued}</code>
            <Button
              size="sm"
              onClick={() => {
                void navigator.clipboard.writeText(issued);
                toast.success("Token copied");
              }}
            >
              <Copy className="mr-2 h-4 w-4" />
              Copy
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setIssued(null)}>
              Dismiss
            </Button>
          </div>
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-base font-semibold">New API client</h2>
          <div className="mt-4 space-y-3">
            <Input placeholder="Client name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input
              placeholder="Organisation"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
            />
            <Input
              placeholder="Contact email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
            />
            <Textarea
              placeholder="Notes — intended use, agreement reference"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            <Button
              onClick={() => clientMutation.mutate()}
              disabled={!name.trim() || clientMutation.isPending}
            >
              <Plus className="mr-2 h-4 w-4" />
              Create client
            </Button>
          </div>
        </section>

        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-base font-semibold">Issue a token</h2>
          <div className="mt-4 space-y-3">
            <select
              className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              value={tokenClient}
              onChange={(e) => setTokenClient(e.target.value)}
            >
              <option value="">Select a client…</option>
              {(data?.clients ?? []).map((c: { id: string; name: string }) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <Input
              placeholder="Token label (e.g. Production)"
              value={tokenName}
              onChange={(e) => setTokenName(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                min={1}
                max={600}
                value={rateLimit}
                onChange={(e) => setRateLimit(e.target.value)}
                aria-label="Requests per minute"
              />
              <Input
                type="number"
                min={0}
                value={expiryDays}
                onChange={(e) => setExpiryDays(e.target.value)}
                aria-label="Expires in days (0 = never)"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Requests per minute · Expiry in days (0 = never expires)
            </p>

            <div className="rounded-lg border p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Data sections
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {API_SECTIONS.map((s) => {
                  const on = scopes.includes(s.key);
                  return (
                    <label key={s.key} className="flex items-start gap-2 text-sm">
                      <input
                        type="checkbox"
                        className="mt-1"
                        checked={on}
                        onChange={() =>
                          setScopes((prev) =>
                            on ? prev.filter((x) => x !== s.key) : [...prev, s.key],
                          )
                        }
                      />
                      <span>
                        {s.label}
                        {SENSITIVE_SECTIONS.includes(s.key) ? (
                          <span className="ml-1 text-xs text-destructive">sensitive</span>
                        ) : null}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <Button
              onClick={() => tokenMutation.mutate()}
              disabled={!tokenClient || !scopes.length || tokenMutation.isPending}
            >
              <KeyRound className="mr-2 h-4 w-4" />
              Generate token
            </Button>
          </div>
        </section>
      </div>

      <section className="space-y-4">
        <h2 className="text-base font-semibold">Clients and tokens</h2>
        {isLoading ? (
          <Skeleton className="h-40 w-full" />
        ) : (data?.clients ?? []).length === 0 ? (
          <p className="rounded-xl border bg-card p-6 text-sm text-muted-foreground">
            No API clients yet. Create one above to start sharing resort metadata.
          </p>
        ) : (
          (data?.clients ?? []).map(
            (c: {
              id: string;
              name: string;
              organization: string;
              contact_email: string;
              is_active: boolean;
              allowed_resort_ids: string[];
            }) => (
              <div key={c.id} className="rounded-xl border bg-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {[c.organization, c.contact_email].filter(Boolean).join(" · ") ||
                        "No organisation on record"}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {c.allowed_resort_ids?.length
                        ? `Restricted to ${c.allowed_resort_ids.length} resort(s)`
                        : "Access to all published resorts"}
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-sm">
                    <Switch
                      checked={c.is_active}
                      onCheckedChange={async (v) => {
                        await patchClient({ data: { id: c.id, isActive: v } });
                        refresh();
                      }}
                    />
                    {c.is_active ? "Active" : "Disabled"}
                  </label>
                </div>

                <div className="mt-4 space-y-2">
                  {(tokensByClient.get(c.id) ?? []).map((t) => (
                    <div
                      key={t.id}
                      className={cn(
                        "flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3 text-sm",
                        t.revoked_at && "opacity-60",
                      )}
                    >
                      <div>
                        <p className="font-medium">
                          {t.name} <code className="ml-1 text-xs">{t.token_prefix}…</code>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t.scopes.map(sectionLabel).join(", ")}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t.rate_limit_per_minute}/min ·{" "}
                          {t.expires_at
                            ? `expires ${new Date(t.expires_at).toLocaleDateString()}`
                            : "no expiry"}{" "}
                          ·{" "}
                          {t.last_used_at
                            ? `last used ${new Date(t.last_used_at).toLocaleString()}`
                            : "never used"}
                        </p>
                      </div>
                      {t.revoked_at ? (
                        <span className="text-xs font-medium text-destructive">Revoked</span>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={async () => {
                            await revoke({ data: { id: t.id } });
                            toast.success("Token revoked");
                            refresh();
                          }}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Revoke
                        </Button>
                      )}
                    </div>
                  ))}
                  {(tokensByClient.get(c.id) ?? []).length === 0 ? (
                    <p className="text-sm text-muted-foreground">No tokens issued yet.</p>
                  ) : null}
                </div>
              </div>
            ),
          )
        )}
      </section>

      <section className="rounded-xl border bg-card p-5">
        <h2 className="text-base font-semibold">Recent API requests</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="py-2">Time</th>
                <th className="py-2">Path</th>
                <th className="py-2">Status</th>
                <th className="py-2">Duration</th>
              </tr>
            </thead>
            <tbody>
              {(data?.recentRequests ?? []).map(
                (r: {
                  id: string;
                  path: string;
                  status_code: number;
                  duration_ms: number;
                  created_at: string;
                }) => (
                  <tr key={r.id} className="border-t">
                    <td className="py-2">{new Date(r.created_at).toLocaleString()}</td>
                    <td className="py-2 font-mono text-xs">{r.path}</td>
                    <td className="py-2">{r.status_code}</td>
                    <td className="py-2">{r.duration_ms} ms</td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
          {(data?.recentRequests ?? []).length === 0 ? (
            <p className="py-3 text-sm text-muted-foreground">No API requests recorded yet.</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}