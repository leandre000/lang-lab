import { ApplicationsTable, type AdminApplicationRow } from "@/components/admin/applications-table";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function AdminApplicationsPage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const { data } = admin
    ? await admin
        .from("applications")
        .select("id, type, applicant_email, status, payload, created_at")
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          APPLICATIONS
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Review &amp; invite</h1>
      </div>
      <ApplicationsTable initialRows={(data as AdminApplicationRow[] | null) ?? []} />
    </div>
  );
}
