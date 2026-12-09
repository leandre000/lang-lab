"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  Activity,
  BarChart3,
  Calendar,
  FileText,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Newspaper,
  Search,
  Settings,
  Sparkles,
  Sun,
  Users,
  X,
} from "lucide-react";
import { PageTransition } from "@/components/motion/page-transition";
import { siteConfig } from "@/lib/config";
import { createClient } from "@/lib/supabase/client";
import type { UserProfile } from "@/lib/supabase/guards";
import { cn } from "@/lib/utils";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: FileText },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/cohorts", label: "Cohorts & Sessions", icon: Calendar },
  { href: "/admin/content", label: "Content (News)", icon: Newspaper },
  { href: "/admin/inbox", label: "Inbox", icon: Inbox },
  { href: "/admin/ai-usage", label: "AI Usage", icon: Sparkles },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/audit-log", label: "Audit Log", icon: Activity },
];

export function AdminShell({
  profile,
  children,
}: {
  profile: UserProfile;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [dark, setDark] = useState(false);

  // Keyboard shortcuts: `/` to open command palette, `g` then `a` -> Applications
  useEffect(() => {
    let gPressed = false;
    let gTimer: number | undefined;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
        return;
      }

      if (isInput) return;

      if (e.key === "/") {
        e.preventDefault();
        setCmdOpen(true);
        return;
      }

      if (e.key.toLowerCase() === "g") {
        gPressed = true;
        window.clearTimeout(gTimer);
        gTimer = window.setTimeout(() => {
          gPressed = false;
        }, 800);
        return;
      }

      if (gPressed && e.key.toLowerCase() === "a") {
        gPressed = false;
        router.push("/admin/applications");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(gTimer);
    };
  }, [router]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/sign-in");
    router.refresh();
  };

  return (
    <div
      data-portal-theme={dark ? "dark" : "light"}
      className="min-h-screen bg-[var(--color-paper)] text-[var(--color-navy)] flex"
    >
      {/* Desktop Navy Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#17202A] text-[#FAF9F5] lg:flex">
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-6">
          <Link href="/admin" className="flex items-center gap-2.5 font-display text-lg font-bold">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F0A63C] text-xs font-bold text-[#17202A]">
              R
            </span>
            <span>{siteConfig.orgShort} Admin</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-10 items-center gap-3 rounded-[12px] px-3.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-[#117A73] text-white"
                    : "text-[#FAF9F5]/75 hover:bg-white/8 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <Link
            href="/portal"
            className="mt-4 flex min-h-10 items-center gap-3 rounded-[12px] border border-white/15 px-3.5 text-sm text-[#FAF9F5]/80 hover:bg-white/10"
          >
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
            <span>User Portal</span>
          </Link>
        </nav>

        <div className="border-t border-white/10 p-4">
          <p className="truncate text-sm font-medium">{profile.full_name || profile.email}</p>
          <p className="font-mono-label text-[11px] uppercase text-[#F0A63C]">ADMIN</p>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-3 flex min-h-9 w-full items-center gap-2 rounded-[10px] px-2.5 text-xs text-[#FAF9F5]/75 hover:bg-white/10 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 flex w-64 flex-col bg-[#17202A] p-4 text-[#FAF9F5]">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="font-display font-bold">{siteConfig.orgShort} Admin</span>
              <button
                type="button"
                aria-label="Close sidebar"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-4 space-y-1 flex-1 overflow-y-auto">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-10 items-center gap-3 rounded-[12px] px-3 text-sm font-medium",
                      active ? "bg-[#117A73] text-white" : "text-[#FAF9F5]/80 hover:bg-white/10"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open admin menu"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="flex min-h-10 items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-paper)] px-4 text-xs text-[var(--color-muted)] hover:border-[#117A73] cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search admin...</span>
              <kbd className="rounded bg-[var(--color-soft)] px-1.5 py-0.5 font-mono-label text-[10px]">
                /
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Toggle dark mode"
              onClick={() => setDark((d) => !d)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-paper)] cursor-pointer"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <span className="hidden text-sm font-medium sm:inline">
              {profile.full_name || profile.email}
            </span>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8">
          <div className="mx-auto max-w-6xl">
            <PageTransition>{children}</PageTransition>
          </div>
        </main>
      </div>

      {/* Command Palette (cmdk) */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#17202A]/50 pt-24 px-4"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-[20px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Command label="Admin command menu">
              <Command.Input
                autoFocus
                placeholder="Jump to a section..."
                className="w-full border-b border-[var(--color-border)] bg-transparent px-4 py-3.5 text-sm outline-none"
              />
              <Command.List className="max-h-72 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-[var(--color-muted)]">
                  No results found.
                </Command.Empty>
                {ADMIN_NAV.map((item) => (
                  <Command.Item
                    key={item.href}
                    value={item.label}
                    onSelect={() => {
                      setCmdOpen(false);
                      router.push(item.href);
                    }}
                    className="flex cursor-pointer items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm aria-selected:bg-[#E3F1F0] aria-selected:text-[#0E655F]"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Command.Item>
                ))}
              </Command.List>
            </Command>
          </div>
        </div>
      )}
    </div>
  );
}
