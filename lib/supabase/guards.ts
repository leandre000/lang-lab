import { redirect } from "next/navigation";
import { createServerSupabase } from "./server";

export type UserRole = "student" | "companion" | "university" | "researcher" | "funder" | "admin";

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: UserRole;
  university: string;
  faculty: string;
  year: string;
  status: "active" | "suspended";
  notify_email: boolean;
}

export function isAdminRole(role: string | null | undefined): boolean {
  return role === "admin";
}

export function isCompanionOrAdmin(role: string | null | undefined): boolean {
  return role === "companion" || role === "admin";
}

export async function getCurrentUserAndProfile(): Promise<{
  user: { id: string; email: string } | null;
  profile: UserProfile | null;
}> {
  const supabase = await createServerSupabase();
  if (!supabase) return { user: null, profile: null };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { user: null, profile: null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, email, phone, role, university, faculty, year, status, notify_email")
    .eq("id", user.id)
    .single();

  return {
    user: { id: user.id, email: user.email ?? "" },
    profile: (profile as UserProfile | null) ?? null,
  };
}

export async function requireUser() {
  const { user, profile } = await getCurrentUserAndProfile();
  if (!user || !profile || profile.status === "suspended") {
    redirect("/sign-in");
  }
  return { user, profile };
}

export async function requireAdmin() {
  const { user, profile } = await requireUser();
  if (!isAdminRole(profile.role)) {
    redirect("/portal");
  }
  return { user, profile };
}
