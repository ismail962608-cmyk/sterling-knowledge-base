import { createFileRoute } from "@tanstack/react-router";

import { API_SECTIONS, SECTION_KEYS } from "@/lib/api-access";
import type { TokenContext } from "@/lib/api-gateway.server";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "authorization, x-api-key, content-type",
  "access-control-max-age": "86400",
};

function json(body: unknown, status = 200, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...CORS, ...extra },
  });
}

function fail(status: number, error: string, message: string, extra?: Record<string, unknown>) {
  return json({ error, message, ...extra }, status);
}

export const Route = createFileRoute("/api/public  v1/$")({
  server: {
    handlers: {
      OPTIONS: async () => new Response(null, { status: 204, headers: CORS }),
      GET: async ({ request, params }) => {
        const started = Date.now();
        const url = new URL(request.url);
        const segments = (params._splat ?? "").split("/").filter(Boolean);
        const gateway = await import("@/lib/api-gateway.server");

        // Public, unauthenticated discovery endpoint.
        if (segments[0] === "sections" && segments.length === 1) {
          return json({
            sections: API_SECTIONS.map(({ key, label, description }) => ({
              key,
              label,
              description,
            })),
          });
        }

        const token = gateway.bearerFrom(request);
        const auth = await gateway.authenticate(token);
        const ip =
          request.headers.get("cf-connecting-ip") ??
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          "";
        const userAgent = request.headers.get("user-agent") ?? "";

        const finish = async (response: Response, ctx: TokenContext | null) => {
          try {
            await gateway.logRequest({
              ctx,
              path: url.pathname + (url.search || ""),
              method: "GET",
              status: response.status,
              durationMs: Date.now() - started,
              ip,
              userAgent,
            });
          } catch (error) {
            console.error("api log failed", error);
          }
          return response;
        };

        if ("error" in auth) {
          return finish(fail(auth.status, auth.error, auth.message), null);
        }
        const ctx = auth;

        const rate = await gateway.checkRateLimit(ctx);
        if (!rate.allowed) {
          return finish(
            json(
              {
                error: "rate_limited",
                message: `Rate limit of ${ctx.rateLimit} requests per minute exceeded.`,
              },
              429,
              { "retry-after": "60" },
            ),
            ctx,
          );
        }

        const resolved = gateway.resolveSections(url.searchParams.get("include"), ctx.scopes);
        let sections: string[];
        if (Array.isArray(resolved)) {
          sections = resolved;
        } else {
          if (resolved.invalid.length) {
            return finish(
              fail(
                400,
                "invalid_section",
                `Unknown section(s): ${resolved.invalid.join(", ")}. Valid sections: ${SECTION_KEYS.join(", ")}.`,
              ),
              ctx,
            );
          }
          if (resolved.denied.length) {
            return finish(
              fail(
                403,
                "scope_denied",
                `Your token is not scoped for: ${resolved.denied.join(", ")}.`,
                { granted_scopes: ctx.scopes },
              ),
              ctx,
            );
          }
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
              offset,
            });
            return finish(
              json({
                meta: {
                  client: ctx.clientName,
                  total: result.total,
                  limit,
                  offset,
                  included_sections: sections,
                  generated_at: new Date().toISOString(),
                },
                data: result.data,
              }),
              ctx,
            );
          }

          if (segments[0] === "resorts" && segments.length === 2) {
            const resort = await gateway.getResort({
              ctx,
              slug: decodeURIComponent(segments[1] as string),
              sections,
            });
            if (!resort) {
              return finish(
                fail(404, "not_found", "No published resort matches that slug or id for this token."),
                ctx,
              );
            }
            return finish(
              json({
                meta: {
                  client: ctx.clientName,
                  included_sections: sections,
                  generated_at: new Date().toISOString(),
                },
                data: resort,
              }),
              ctx,
            );
          }

          if (segments[0] === "me" && segments.length === 1) {
            return finish(
              json({
                client: ctx.clientName,
                granted_scopes: ctx.scopes,
                rate_limit_per_minute: ctx.rateLimit,
                resort_access: ctx.allowedResortIds.length ? "restricted" : "all_published",
                requests_last_minute: rate.used,
              }),
              ctx,
            );
          }

          return finish(
            fail(
              404,
              "unknown_endpoint",
              "Valid endpoints: /api/public/v1/resorts, /api/public/v1/resorts/{slug}, /api/public/v1/sections, /api/public/v1/me.",
            ),
            ctx,
          );
        } catch (error) {
          console.error("api error", error);
          return finish(
            fail(500, "server_error", "The request could not be completed. Please retry."),
            ctx,
          );
        }
      },
    },
  },
});