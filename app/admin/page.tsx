import { OverviewCharts } from "@/components/admin/overview-charts";
import { CountUp } from "@/components/motion/count-up";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function AdminOverviewPage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const [{ data: apps }, { count: studentCount }, { count: companionCount }, { count: sessionCount }] =
    admin
      ? await Promise.all([
          admin.from("applications").select("id, type, status, created_at").order("created_at", { ascending: false }),
          admin.from("profiles").select("*", { count: "exact", head: true }).eq("role", "student"),
          admin.from("profiles").select("*", { count: "exact", head: true }).eq("role", "companion"),
          admin.from("sessions").select("*", { count: "exact", head: true }),
        ])
      : [{ data: [] }, { count: 0 }, { count: 0 }, { count: 0 }];

  const appRows = apps ?? [];
  const newApps = appRows.filter((a) => a.status === "new").length;
  const inReview = appRows.filter((a) => a.status === "in_review").length;
  const accepted = appRows.filter((a) => a.status === "accepted").length;
  const pledges = appRows.filter((a) => a.type === "pledge").length;

  const typeCounts: Record<string, number> = {};
  const statusCounts: Record<string, number> = {};
  for (const a of appRows) {
    typeCounts[a.type] = (typeCounts[a.type] ?? 0) + 1;
    statusCounts[a.status] = (statusCounts[a.status] ?? 0) + 1;
  }

  const byType = Object.entries(typeCounts).map(([name, count]) => ({ name, count }));
  const byStatus = Object.entries(statusCounts).map(([name, count]) => ({ name, count }));

  const kpis = [
    { label: "New applications", value: newApps },
    { label: "In review", value: inReview },
    { label: "Accepted", value: accepted },
    { label: "Active students", value: studentCount ?? 0 },
    { label: "Companions", value: companionCount ?? 0 },
    { label: "Sessions", value: sessionCount ?? 0 },
    { label: "Pledges received", value: pledges },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          ADMIN OVERVIEW
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">RCIL Operations</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="card-surface p-5">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--color-muted)]">
              {k.label}
            </p>
            <p className="font-display mt-2 text-3xl font-bold text-[#117A73]">
              <CountUp value={k.value} />
            </p>
          </div>
        ))}
      </div>

      <OverviewCharts byType={byType} byStatus={byStatus} />
    </div>
  );
}
