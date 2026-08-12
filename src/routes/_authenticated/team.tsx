import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/team")({
  head: () => ({
    meta: [
      { title: "Team & access | Sterling Knowledge Base" },
      {
        name: "description",
        content: "Assign resort managers to resorts and manage administrator access.",
      },
      { property: "og:title", content: "Team & access | Sterling Knowledge Base" },
      { property: "og:description", content: "Assign managers to resorts and manage admin access." },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["team"],
    queryFn: async () => {
      const [profiles, roles, resorts, assignments] = await Promise.all([
        supabase.from("profiles").select("*").order("full_name"),
        supabase.from("user_roles").select("*"),
        supabase.from("resorts").select("id,name").order("name"),
        supabase.from("resort_managers").select("*"),
      ]);
      return {
        profiles: profiles.data ?? [],
        roles: roles.data ?? [],
        resorts: resorts.data ?? [],
        assignments: assignments.data ?? [],
      };
    },
  });

  async function assign(userId: string, resortId: string) {
    if (!resortId) return;
    const { error } = await supabase
      .from("resort_managers")
      .insert({ user_id: userId, resort_id: resortId });
    if (error) toast.error(error.message);
    else {
      toast.success("Resort assigned");
      qc.invalidateQueries();
    }
  }

  async function unassign(id: string) {
    const { error } = await supabase.from("resort_managers").delete().eq("id", id);
    if (error) toast.error(error.message);
    else qc.invalidateQueries();
  }

  async function toggleAdmin(userId: string, isAdmin: boolean) {
    const { error } = isAdmin
      ? await supabase.from("user_roles").delete().eq("user_id", userId).eq("role", "admin")
      : await supabase.from("user_roles").insert({ user_id: userId, role: "admin" });
    if (error) toast.error(error.message);
    else qc.invalidateQueries();
  }

  if (isLoading) return <Skeleton className="m-6 h-96 rounded-2xl" />;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-display text-3xl font-semibold">Team &amp; access</h1>
      <p className="mt-2 text-muted-foreground">
        Give resort managers access to their properties and manage administrators.
      </p>

      <div className="mt-6 space-y-4">
        {data?.profiles.map((p) => {
          const isAdmin = (data.roles ?? []).some(
            (r) => r.user_id === p.id && r.role === "admin",
          );
          const mine = (data.assignments ?? []).filter((a) => a.user_id === p.id);
          return (
            <section key={p.id} className="rounded-2xl border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{p.full_name || p.email}</p>
                  <p className="text-sm text-muted-foreground">{p.email}</p>
                </div>
                <Button
                  size="sm"
                  variant={isAdmin ? "default" : "outline"}
                  onClick={() => void toggleAdmin(p.id, isAdmin)}
                >
                  {isAdmin ? "Administrator" : "Make administrator"}
                </Button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {mine.map((a) => {
                  const resort = data.resorts.find((r) => r.id === a.resort_id);
                  return (
                    <button
                      key={a.id}
                      onClick={() => void unassign(a.id)}
                      className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground hover:bg-destructive/10 hover:text-destructive"
                    >
                      {resort?.name ?? "Resort"} ✕
                    </button>
                  );
                })}
                <select
                  className="h-9 rounded-md border border-input bg-background px-2 text-sm"
                  value=""
                  onChange={(e) => void assign(p.id, e.target.value)}
                >
                  <option value="">Assign resort…</option>
                  {data.resorts
                    .filter((r) => !mine.some((a) => a.resort_id === r.id))
                    .map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                </select>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
