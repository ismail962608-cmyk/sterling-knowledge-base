import { createServerFn } from "@tanstack/react-start";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type AdminContext = { supabase: any; userId: string };

async function assertAdmin(context: AdminContext) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error || !data) throw new Error("Only administrators can manage API access.");
}

export const listApiClients = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context as AdminContext);
    const { supabase } = context as AdminContext;

    const [clients, tokens, usage] = await Promise.all([
      supabase.from("api_clients").select("*").order("created_at", { ascending: false }),
      supabase
        .from("api_tokens")
        .select(
          "id, client_id, name, token_prefix, scopes, rate_limit_per_minute, expires_at, last_used_at, revoked_at, created_at",
        )
        .order("created_at", { ascending: false }),
      supabase
        .from("api_request_log")
        .select("id, client_id, token_id, path, method, status_code, duration_ms, created_at")
        .order("created_at", { ascending: false })
        .limit(100),
    ]);

    if (clients.error) throw new Error(clients.error.message);

    return {
      clients: clients.data ?? [],
      tokens: tokens.data ?? [],
      recentRequests: usage.data ?? [],
    };
  });

export const createApiClient = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: {
    name: string;
    organization?: string;
    contactEmail?: string;
    notes?: string;
    allowedResortIds?: string[];
  }) => {
    const name = input.name?.trim();
    if (!name) throw new Error("A client name is required.");
    if (name.length > 120) throw new Error("Client name is too long.");
    return { ...input, name };
  })
  .handler(async ({ data, context }) => {
    await assertAdmin(context as AdminContext);
    const { supabase, userId } = context as AdminContext;
    const { data: row, error } = await supabase
      .from("api_clients")
      .insert({
        name: data.name,
        organization: data.organization?.trim() ?? "",
        contact_email: data.contactEmail?.trim() ?? "",
        notes: data.notes?.trim() ?? "",
        allowed_resort_ids: data.allowedResortIds ?? [],
        created_by: userId,
      })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return row;
  });

export const updateApiClient = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: {
    id: string;
    isActive?: boolean;
    allowedResortIds?: string[];
    notes?: string;
  }) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context as AdminContext);
    const { supabase } = context as AdminContext;
    const patch: Record<string, unknown> = {};
    if (typeof data.isActive === "boolean") patch["is_active"] = data.isActive;
    if (data.allowedResortIds) patch["allowed_resort_ids"] = data.allowedResortIds;
    if (typeof data.notes === "string") patch["notes"] = data.notes;
    const { error } = await supabase.from("api_clients").update(patch).eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteApiClient = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context as AdminContext);
    const { supabase } = context as AdminContext;
    const { error } = await supabase.from("api_clients").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const createApiToken = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: {
    clientId: string;
    name?: string;
    scopes: string[];
    rateLimit?: number;
    expiresInDays?: number | null;
  }) => {
    if (!input.clientId) throw new Error("Select a client for this token.");
    if (!input.scopes?.length) throw new Error("Select at least one data section.");
    return input;
  })
  .handler(async ({ data, context }) => {
    await assertAdmin(context as AdminContext);
    const { supabase, userId } = context as AdminContext;
    const { SECTION_KEYS } = await import("@/lib/api-access");
    const { generateToken } = await import("@/lib/api-gateway.server");

    const scopes = data.scopes.filter((s) => SECTION_KEYS.includes(s));
    if (!scopes.length) throw new Error("No valid data sections were selected.");

    const { token, hash, prefix } = generateToken();
    const expiresAt =
      data.expiresInDays && data.expiresInDays > 0
        ? new Date(Date.now() + data.expiresInDays * 86_400_000).toISOString()
        : null;

    const { data: row, error } = await supabase
      .from("api_tokens")
      .insert({
        client_id: data.clientId,
        name: data.name?.trim() || "Production token",
        token_hash: hash,
        token_prefix: prefix,
        scopes,
        rate_limit_per_minute: Math.min(Math.max(data.rateLimit ?? 60, 1), 600),
        expires_at: expiresAt,
        created_by: userId,
      })
      .select("id, token_prefix, scopes, expires_at, rate_limit_per_minute")
      .single();
    if (error) throw new Error(error.message);

    // The plain token is returned exactly once and never stored.
    return { token, record: row };
  });

export const revokeApiToken = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => input)
  .handler(async ({ data, context }) => {
    await assertAdmin(context as AdminContext);
    const { supabase } = context as AdminContext;
    const { error } = await supabase
      .from("api_tokens")
      .update({ revoked_at: new Date().toISOString() })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });