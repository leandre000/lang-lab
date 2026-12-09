import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function AdminAuditLogPage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const { data: logs } = admin
    ? await admin
        .from("audit_log")
        .select("id, action, entity, entity_id, meta, created_at")
        .order("created_at", { ascending: false })
        .limit(100)
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          AUDIT LOG
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Admin activity trail</h1>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--color-border)] bg-[var(--color-soft)] text-xs uppercase text-[var(--color-muted)]">
            <tr>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">Entity</th>
              <th className="px-4 py-3">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {(logs ?? []).length === 0 ? (
              <tr>
                <td colSpan={3} className="px-4 py-8 text-center text-[var(--color-muted)]">
                  No audit events recorded yet.
                </td>
              </tr>
            ) : (
              (logs ?? []).map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-3 font-mono-label text-xs font-semibold">{log.action}</td>
                  <td className="px-4 py-3 text-xs text-[var(--color-muted)]">
                    {log.entity} ({log.entity_id})
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--color-muted)]">
                    {new Date(log.created_at).toLocaleString("en-RW")}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
