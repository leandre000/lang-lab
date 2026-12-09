import { requireUser } from "@/lib/supabase/guards";
import { createServerSupabase } from "@/lib/supabase/server";

export default async function PortalImpactPage() {
  await requireUser();
  const supabase = await createServerSupabase();

  const [{ count: cohortCount }, { count: sessionCount }, { data: members }] = supabase
    ? await Promise.all([
        supabase.from("cohorts").select("*", { count: "exact", head: true }),
        supabase.from("sessions").select("*", { count: "exact", head: true }),
        supabase
          .from("cohort_members")
          .select("id, display_name, faculty, university, quote")
          .eq("published", true)
          .limit(6),
      ])
    : [{ count: 0 }, { count: 0 }, { data: [] }];

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          PARTNER &amp; FUNDER IMPACT
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Cohort activity overview</h1>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          Read-only summary with no student personal data.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="card-surface p-6">
          <p className="text-xs font-medium uppercase text-[var(--color-muted)]">Active cohorts</p>
          <p className="font-display mt-2 text-4xl font-bold text-[#117A73]">{cohortCount ?? 0}</p>
        </div>
        <div className="card-surface p-6">
          <p className="text-xs font-medium uppercase text-[var(--color-muted)]">Sessions scheduled</p>
          <p className="font-display mt-2 text-4xl font-bold text-[#117A73]">{sessionCount ?? 0}</p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-display text-2xl font-semibold">Published cohort stories</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {(members ?? []).map((m) => (
            <div key={m.id} className="card-surface p-5">
              <p className="font-display text-lg font-semibold">{m.display_name}</p>
              <p className="text-xs text-[var(--color-muted)]">
                {m.faculty}, {m.university}
              </p>
              <p className="mt-3 text-sm leading-[1.6]">“{m.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
