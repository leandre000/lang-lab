import { Badge } from "@/components/ui/badge";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function AdminInboxPage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const [{ data: feedback }, { data: requests }] = admin
    ? await Promise.all([
        admin.from("feedback").select("*").order("created_at", { ascending: false }),
        admin
          .from("applications")
          .select("*")
          .in("type", ["data_request", "pledge"])
          .order("created_at", { ascending: false }),
      ])
    : [{ data: [] }, { data: [] }];

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          INBOX
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Feedback, pledges &amp; data requests</h1>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Feedback</h2>
        {(feedback ?? []).length === 0 ? (
          <p className="text-sm text-[var(--color-muted)]">No feedback yet.</p>
        ) : (
          (feedback ?? []).map((f) => (
            <div key={f.id} className="card-surface p-5">
              <div className="flex items-center justify-between">
                <Badge variant="teal">{f.from_role}</Badge>
                <span className="text-xs text-[var(--color-muted)]">
                  {new Date(f.created_at).toLocaleDateString("en-RW")}
                </span>
              </div>
              <p className="mt-3 text-sm leading-[1.6]">{f.message}</p>
              {f.email && <p className="mt-2 text-xs text-[var(--color-muted)]">From: {f.email}</p>}
            </div>
          ))
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold">Pledges &amp; data requests</h2>
        {(requests ?? []).map((r) => (
          <div key={r.id} className="card-surface p-5">
            <div className="flex items-center justify-between">
              <Badge variant="amber">{r.type}</Badge>
              <span className="text-xs text-[var(--color-muted)]">{r.applicant_email}</span>
            </div>
            <pre className="mt-3 overflow-x-auto text-xs text-[var(--color-muted)]">
              {JSON.stringify(r.payload, null, 2)}
            </pre>
          </div>
        ))}
      </section>
    </div>
  );
}
