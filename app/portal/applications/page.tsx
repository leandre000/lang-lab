import { Badge } from "@/components/ui/badge";
import { requireUser } from "@/lib/supabase/guards";
import { createServerSupabase } from "@/lib/supabase/server";

export default async function PortalApplicationsPage() {
  const { profile } = await requireUser();
  const supabase = await createServerSupabase();

  const { data: apps } = supabase
    ? await supabase
        .from("applications")
        .select("id, type, status, created_at, payload")
        .eq("applicant_id", profile.id)
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          APPLICATIONS
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Your submissions</h1>
      </div>

      {!apps || apps.length === 0 ? (
        <div className="card-surface p-8 text-sm text-[var(--color-muted)]">
          No applications found for {profile.email}.
        </div>
      ) : (
        <div className="space-y-4">
          {apps.map((app) => (
            <div key={app.id} className="card-surface p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-semibold capitalize">{app.type}</h2>
                  <p className="text-xs text-[var(--color-muted)]">
                    Submitted {new Date(app.created_at).toLocaleDateString("en-RW")}
                  </p>
                </div>
                <Badge
                  variant={
                    app.status === "accepted"
                      ? "teal"
                      : app.status === "rejected"
                        ? "rose"
                        : "amber"
                  }
                >
                  {app.status}
                </Badge>
              </div>
              {app.status === "accepted" && (
                <div className="mt-4 rounded-[14px] border border-[#A8D5D1] bg-[#E3F1F0] p-4 text-sm text-[#0E655F]">
                  <strong>Next steps:</strong> Check your upcoming Sessions tab and try the Companion AI workspace to prepare your first argument thread.
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
