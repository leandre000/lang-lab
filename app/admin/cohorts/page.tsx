import { CohortsManager } from "@/components/admin/cohorts-manager";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function AdminCohortsPage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const [{ data: cohorts }, { data: members }] = admin
    ? await Promise.all([
        admin.from("cohorts").select("id, name, university, faculty").order("created_at", { ascending: false }),
        admin
          .from("cohort_members")
          .select("id, display_name, faculty, university, quote, published")
          .order("created_at", { ascending: false }),
      ])
    : [{ data: [] }, { data: [] }];

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          COHORTS &amp; RIPPLE
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Cohorts &amp; Ambassadors</h1>
      </div>
      <CohortsManager cohorts={cohorts ?? []} members={members ?? []} />
    </div>
  );
}
