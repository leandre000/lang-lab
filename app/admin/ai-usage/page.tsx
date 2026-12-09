import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";
import { AiKillSwitch } from "@/components/admin/settings-form";

export default async function AdminAiUsagePage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const [{ data: reviews }, { data: setting }] = admin
    ? await Promise.all([
        admin.from("ai_reviews").select("id, tokens_used, created_at").order("created_at", { ascending: false }).limit(100),
        admin.from("site_settings").select("value").eq("key", "ai_enabled").maybeSingle(),
      ])
    : [{ data: [] }, { data: null }];

  const totalTokens = (reviews ?? []).reduce((sum, r) => sum + (r.tokens_used ?? 0), 0);
  const aiEnabled = setting?.value?.enabled !== false;

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          AI PLATFORM USAGE
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Usage &amp; safety controls</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card-surface p-6">
          <p className="text-xs uppercase text-[var(--color-muted)]">Total reviews logged</p>
          <p className="font-display mt-2 text-3xl font-bold text-[#117A73]">{(reviews ?? []).length}</p>
        </div>
        <div className="card-surface p-6">
          <p className="text-xs uppercase text-[var(--color-muted)]">Total tokens used</p>
          <p className="font-display mt-2 text-3xl font-bold text-[#117A73]">{totalTokens.toLocaleString()}</p>
        </div>
      </div>

      <AiKillSwitch initialEnabled={aiEnabled} />
    </div>
  );
}
