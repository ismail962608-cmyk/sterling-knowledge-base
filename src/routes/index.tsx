import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { useServerFn } from "@tanstack/react-start";
import { ensureRoleAccount } from "@/lib/demo-auth.functions";
import { ROLE_ACCOUNTS, type RoleAccount } from "@/lib/roles";
import { BrandLockup } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, ShieldCheck, Images, History } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in | Knowledge Base" },
      {
        name: "description",
        content:
          "Pick your role to sign in to the Sterling Holidays internal resort knowledge base.",
      },
      { property: "og:title", content: "Sign in | Knowledge Base" },
      {
        property: "og:description",
        content: "Pick your role to sign in to the Sterling Holidays internal resort knowledge base.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { session, loading } = useAuth();
  const [busy, setBusy] = useState(false);
  const ensureAccount = useServerFn(ensureRoleAccount);
  const [roleKey, setRoleKey] = useState<string>(ROLE_ACCOUNTS[0]!.role);

  const account = ROLE_ACCOUNTS.find((a) => a.role === roleKey)!;

  useEffect(() => {
    if (!loading && session) navigate({ to: "/directory", replace: true });
  }, [loading, session, navigate]);

  async function signInAs(acc: RoleAccount) {
    try {
      await ensureAccount({ data: { role: acc.role } });
    } catch (err) {
      return err instanceof Error ? err.message : "Could not prepare the account";
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: acc.email,
      password: acc.password,
    });
    return error ? error.message : null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const message = await signInAs(account);
    setBusy(false);
    if (message) {
      toast.error(message);
      return;
    }
    navigate({ to: "/directory", replace: true });
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <section className="relative hidden overflow-hidden brand-gradient p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="relative">
          <BrandLockup invert subtitle="Holiday Differently!" />
        </div>
        <div className="relative max-w-lg">
          <h1 className="font-display text-5xl font-semibold leading-[1.05] text-white">
            One source of truth for every Sterling resort.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">
            Retire the spreadsheets. Resort teams publish rich, image-led content; the head office
            reviews, approves and publishes it to the internal directory.
          </p>
          <div className="mt-10 grid gap-4">
            {[
              { icon: Images, t: "Image-first resort pages", d: "Galleries, rooms, dining, experiences." },
              { icon: ShieldCheck, t: "Maker-checker workflow", d: "Managers submit, admins approve." },
              { icon: History, t: "Full audit trail", d: "Every edit tracked with who and when." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex items-start gap-3 rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                <div>
                  <p className="text-sm font-semibold text-white">{t}</p>
                  <p className="text-sm text-white/70">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-white/60">
          Internal use only · Sterling Holidays Resorts India Ltd.
        </p>
      </section>

      <section className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <div className="lg:hidden">
            <BrandLockup />
          </div>
          <h2 className="mt-8 font-display text-3xl font-semibold lg:mt-0">Welcome back</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose your role to continue — your credentials are set up automatically.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="role">Sign in as</Label>
              <Select value={roleKey} onValueChange={setRoleKey}>
                <SelectTrigger id="role">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {ROLE_ACCOUNTS.map((a) => (
                    <SelectItem key={a.role} value={a.role}>
                      {a.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">{account.description}</p>
            </div>

            <Button type="submit" className="w-full" disabled={busy}>
              {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Continue as {account.label}
            </Button>
          </form>
        </div>
      </section>
    </main>
  );
}
