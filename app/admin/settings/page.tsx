import { SettingsForm } from "@/components/admin/settings-form";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function AdminSettingsPage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const [{ data: banner }, { data: org }] = admin
    ? await Promise.all([
        admin.from("site_settings").select("value").eq("key", "announcement").maybeSingle(),
        admin.from("site_settings").select("value").eq("key", "org").maybeSingle(),
      ])
    : [{ data: null }, { data: null }];

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          SETTINGS
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Organisation &amp; announcement</h1>
      </div>
      <SettingsForm
        initialAnnouncement={String(banner?.value?.text ?? "")}
        initialBannerActive={Boolean(banner?.value?.active)}
        initialOrgName={String(org?.value?.orgName ?? "RCIL")}
        initialContactEmail={String(org?.value?.contactEmail ?? "hello@rcil.rw")}
      />
    </div>
  );
}
