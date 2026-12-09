import { SessionList, type PortalSessionItem } from "@/components/portal/session-attendance";
import { isCompanionOrAdmin, requireUser } from "@/lib/supabase/guards";
import { createServerSupabase } from "@/lib/supabase/server";

export default async function PortalSessionsPage() {
  const { profile } = await requireUser();
  const supabase = await createServerSupabase();

  const { data } = supabase
    ? await supabase
        .from("sessions")
        .select("id, starts_at, mode, location_or_link, notes")
        .order("starts_at", { ascending: true })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          SESSIONS
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Twice-weekly companionship</h1>
      </div>
      <SessionList
        sessions={(data as PortalSessionItem[] | null) ?? []}
        canEditNotes={isCompanionOrAdmin(profile.role)}
      />
    </div>
  );
}
