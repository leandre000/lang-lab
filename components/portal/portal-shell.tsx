"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Calendar,
  FileText,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  Shield,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { PageTransition } from "@/components/motion/page-transition";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/config";
import { createClient } from "@/lib/supabase/client";
import type { UserProfile } from "@/lib/supabase/guards";
import { cn } from "@/lib/utils";

export function PortalShell({
  profile,
  children,
}: {
  profile: UserProfile;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const navItems = [
    { href: "/portal", label: "Dashboard", icon: Home },
    { href: "/portal/ai", label: "AI Platform", icon: Sparkles },
    { href: "/portal/sessions", label: "Sessions", icon: Calendar },
    { href: "/portal/applications", label: "Applications", icon: FileText },
    { href: "/portal/profile", label: "My Profile", icon: User },
    { href: "/portal/feedback", label: "Feedback", icon: MessageSquare },
    ...(profile.role === "funder" || profile.role === "university" || profile.role === "researcher" || profile.role === "admin"
      ? [{ href: "/portal/impact", label: "Impact", icon: BarChart3 }]
      : []),
  ];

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
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[#17202A] text-[#FAF9F5] lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-6">
          <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#117A73] text-xs text-white">
              R
            </span>
            <span>{siteConfig.orgShort} Portal</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Portal navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-[12px] px-3.5 text-sm font-medium transition-colors",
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

          {profile.role === "admin" && (
            <Link
              href="/admin"
              className="mt-4 flex min-h-11 items-center gap-3 rounded-[12px] border border-[#F0A63C]/40 bg-[#F0A63C]/10 px-3.5 text-sm font-medium text-[#F0A63C] hover:bg-[#F0A63C]/20"
            >
              <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Admin Portal</span>
            </Link>
          )}
        </nav>

        <div className="border-t border-white/10 p-4">
          <p className="truncate text-sm font-medium">{profile.full_name || profile.email}</p>
          <p className="font-mono-label text-[11px] uppercase text-[#5ED1C7]">{profile.role}</p>
          <button
            type="button"
            onClick={handleSignOut}
            className="mt-3 flex min-h-10 w-full items-center gap-2 rounded-[10px] px-2.5 text-xs text-[#FAF9F5]/75 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 flex w-64 flex-col bg-[#17202A] p-4 text-[#FAF9F5]">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="font-display font-bold">{siteConfig.orgShort} Portal</span>
              <button
                type="button"
                aria-label="Close sidebar"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-4 space-y-1 flex-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-11 items-center gap-3 rounded-[12px] px-3 text-sm font-medium",
                      active ? "bg-[#117A73] text-white" : "text-[#FAF9F5]/80 hover:bg-white/10"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={handleSignOut}
              className="flex min-h-11 items-center gap-2 rounded-[10px] px-3 text-sm text-[#FAF9F5]/80 hover:bg-white/10"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign out</span>
            </button>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <Badge variant="teal" className="capitalize">
              {profile.role}
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Toggle portal dark mode"
              onClick={() => setDark((d) => !d)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-paper)] text-[var(--color-navy)] cursor-pointer"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              href="/portal/profile"
              className="hidden text-sm font-medium text-[var(--color-navy)] hover:text-[#117A73] sm:inline-block"
            >
              {profile.full_name || profile.email}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8">
          <div className="mx-auto max-w-5xl">
            <PageTransition>{children}</PageTransition>
          </div>
        </main>
      </div>
    </div>
  );
}
