import { useEffect, useState, createContext, useContext, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

import { type AppRole } from "@/lib/roles";

export type { AppRole };

type AuthValue = {
  session: Session | null;
  user: User | null;
  loading: boolean;
  role: AppRole | null;
  fullName: string;
  isAdmin: boolean;
  managedResortIds: string[];
};

const AuthContext = createContext<AuthValue>({
  session: null,
  user: null,
  loading: true,
  role: null,
  fullName: "",
  isAdmin: false,
  managedResortIds: [],
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const queryClient = useQueryClient();

  useEffect(() => {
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
        supabase.from("user_roles").select("role").eq("user_id", userId!),
        supabase.from("profiles").select("full_name,email").eq("id", userId!).maybeSingle(),
        supabase.from("resort_managers").select("resort_id").eq("user_id", userId!),
      ]);
      const roles = (roleRes.data ?? []).map((r) => r.role);
      return {
        role: (roles.includes("admin") ? "admin" : roles[0] ?? "manager") as AppRole,
        fullName: profileRes.data?.full_name || profileRes.data?.email || "",
        managedResortIds: (managedRes.data ?? []).map((r) => r.resort_id),
      };
    },
  });

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        loading,
        role: meta?.role ?? null,
        fullName: meta?.fullName ?? "",
        isAdmin: meta?.role === "admin",
        managedResortIds: meta?.managedResortIds ?? [],
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export async function signOutEverywhere() {
  await supabase.auth.signOut();
}
