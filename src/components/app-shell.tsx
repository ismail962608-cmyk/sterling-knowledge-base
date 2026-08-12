import { useState } from "react";
import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { ROLE_LABEL } from "@/lib/roles";
import { BrandLockup } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  LayoutGrid,
  FolderPen,
  CheckCircle2,
  ScrollText,
  Users,
  LogOut,
  Menu,
  X,
  KeyRound,
  BookOpen,
  Sparkle,
} from "lucide-react";

type NavItem = { to: string; label: string; icon: typeof LayoutGrid; adminOnly?: boolean };

const NAV: NavItem[] = [
  { to: "/assistant", label: "Ask the KB", icon: Sparkle },
  { to: "/directory", label: "Resort directory", icon: LayoutGrid },
  { to: "/workspace", label: "Content workspace", icon: FolderPen },
  { to: "/approvals", label: "Approvals", icon: CheckCircle2, adminOnly: true },
  { to: "/audit", label: "Audit trail", icon: ScrollText, adminOnly: true },
  { to: "/team", label: "Team & access", icon: Users, adminOnly: true },
  { to: "/api-access", label: "API access", icon: KeyRound, adminOnly: true },
  { to: "/api-docs", label: "API documentation", icon: BookOpen },
];

export function AppShell() {
  const { fullName, isAdmin, user, role } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/", replace: true });
  }

  const items = NAV.filter((i) => !i.adminOnly || isAdmin);
  const initials = (fullName || user?.email || "?").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen">
      <aside
        className={cn(
          "z-40 flex flex-col justify-between bg-sidebar px-5 py-6 text-sidebar-foreground overflow-y-auto",
          "lg:fixed lg:inset-y-0 lg:left-0 lg:w-[268px]",
          "max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:w-[268px] max-lg:transition-transform",
          open ? "max-lg:translate-x-0" : "max-lg:-translate-x-full",
        )}
      >
        <div>
          <div className="flex items-center justify-between">
            <Link to="/directory" onClick={() => setOpen(false)}>
              <BrandLockup invert />
            </Link>
            <button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-10 space-y-1">
            {items.map(({ to, label, icon: Icon }) => {
              const active = pathname === to || pathname.startsWith(`${to}/`);
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto pt-8 flex flex-col gap-4">
          <div className="flex items-center gap-3 px-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full brand-gradient text-xs font-semibold text-white shrink-0">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{fullName || user?.email}</p>
              <p className="text-[11px] uppercase tracking-widest text-sidebar-foreground/60">
                {role ? ROLE_LABEL[role] : "Team member"}
              </p>
            </div>
          </div>

          <button
            onClick={signOut}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground w-full text-left"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            Sign out
          </button>
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-brand-ink/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex min-w-0 flex-col lg:pl-[268px]">
        <header className="flex items-center gap-3 border-b bg-card/70 px-4 py-3 backdrop-blur lg:hidden">
          <button onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
          <BrandLockup />
        </header>
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
