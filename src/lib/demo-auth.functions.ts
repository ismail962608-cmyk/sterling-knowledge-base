import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { ROLE_ACCOUNTS } from "@/lib/roles";

/**
 * Ensures the fixed demo account for a role exists (confirmed, with profile + role row).
 * Credentials are server-side constants — the client only sends the role key.
 */
export const ensureRoleAccount = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ role: z.enum(["admin", "manager", "marketing"]) }).parse(data),
  )
  .handler(async ({ data }) => {
    const account = ROLE_ACCOUNTS.find((a) => a.role === data.role);
    if (!account) throw new Error("Unknown role");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    try {
      const { data: list } = await supabaseAdmin.auth.admin.listUsers({ perPage: 200 });
      let user = list?.users.find((u) => u.email === account.email) ?? null;

      if (!user) {
        const created = await supabaseAdmin.auth.admin.createUser({
          email: account.email,
          password: account.password,
          email_confirm: true,
          user_metadata: { full_name: account.fullName, role: account.role },
        });
        if (created.error) throw new Error(created.error.message);
        user = created.data.user;
      } else {
        await supabaseAdmin.auth.admin.updateUserById(user.id, {
          password: account.password,
          email_confirm: true,
        });
      }

      if (!user) throw new Error("Could not prepare the account");

      const profileRes = await supabaseAdmin
        .from("profiles")
        .upsert({ id: user.id, full_name: account.fullName, email: account.email });
      if (profileRes.error) throw new Error(profileRes.error.message);

      const { data: roles } = await supabaseAdmin
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id);
      if (!(roles ?? []).some((r) => r.role === account.role)) {
        const roleRes = await supabaseAdmin
          .from("user_roles")
          .insert({ user_id: user.id, role: account.role });
        if (roleRes.error) throw new Error(roleRes.error.message);
      }
    } catch (e: any) {
      if (e?.message?.includes("valid Bearer token") || e?.message?.includes("not found")) {
        console.warn("[Demo Auth] Service role key is missing. Skipping admin auto-provisioning.");
        // Try regular signup as fallback
        const { supabase } = await import("@/integrations/supabase/client");
        await supabase.auth.signUp({
          email: account.email,
          password: account.password,
          options: { data: { full_name: account.fullName, role: account.role } }
        });
      } else {
        throw e;
      }
    }

    return { email: account.email, password: account.password };
  });
