import { UsersTable, type AdminUserRow } from "@/components/admin/users-table";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function AdminUsersPage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const { data } = admin
    ? await admin
        .from("profiles")
        .select("id, full_name, email, role, status, university")
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          USERS &amp; ROLES
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Manage portal accounts</h1>
      </div>
      <UsersTable initialUsers={(data as AdminUserRow[] | null) ?? []} />
    </div>
  );
}
