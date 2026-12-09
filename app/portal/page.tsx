import Link from "next/link";
import { ArrowRight, Calendar, FileText, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/supabase/guards";
import { createServerSupabase } from "@/lib/supabase/server";

export default async function PortalDashboardPage() {
  const { profile } = await requireUser();
  const supabase = await createServerSupabase();

  const [{ data: apps }, { data: sessions }, { data: announcement }] = await Promise.all([
    supabase
      ? supabase
          .from("applications")
          .select("id, type, status, created_at")
          .eq("applicant_id", profile.id)
          .order("created_at", { ascending: false })
          .limit(3)
      : Promise.resolve({ data: [] }),
    supabase
      ? supabase
          .from("sessions")
          .select("id, starts_at, mode, location_or_link")
          .gte("starts_at", new Date().toISOString())
          .order("starts_at", { ascending: true })
          .limit(1)
      : Promise.resolve({ data: [] }),
    supabase
      ? supabase.from("site_settings").select("value").eq("key", "announcement").maybeSingle()
      : Promise.resolve({ data: null }),
  ]);

  const nextSession = sessions?.[0];
  const latestApp = apps?.[0];

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          WELCOME BACK
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
          Hello, {profile.full_name || profile.email}
        </h1>
      </div>

      {announcement?.value?.active && announcement.value.text && (
        <div className="rounded-[18px] border border-[#A8D5D1] bg-[#E3F1F0] p-4 text-sm text-[#0E655F]">
          <strong>RCIL Announcement:</strong> {String(announcement.value.text)}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {/* Application status timeline */}
        <div className="card-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Application status</h2>
            <FileText className="h-4 w-4 text-[#117A73]" />
          </div>
          {latestApp ? (
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm capitalize text-[var(--color-muted)]">{latestApp.type}</span>
                <Badge variant={latestApp.status === "accepted" ? "teal" : "amber"}>
                  {latestApp.status}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-xs text-[var(--color-muted)]">
                <span className="font-semibold text-[#117A73]">New</span>
                <span>→</span>
                <span className={latestApp.status !== "new" ? "font-semibold text-[#117A73]" : ""}>
                  In review
                </span>
                <span>→</span>
                <span
                  className={
                    latestApp.status === "accepted" ||
                    latestApp.status === "waitlisted" ||
                    latestApp.status === "rejected"
                      ? "font-semibold text-[#117A73]"
                      : ""
                  }
                >
                  Decision
                </span>
              </div>
              <Link
                href="/portal/applications"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#117A73] hover:underline"
              >
                <span>View applications</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              No applications linked to your account yet.
            </p>
          )}
        </div>

        {/* Next session card */}
        <div className="card-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold">Next session</h2>
            <Calendar className="h-4 w-4 text-[#117A73]" />
          </div>
          {nextSession ? (
            <div className="mt-4 space-y-2 text-sm">
              <p className="font-medium">
                {new Date(nextSession.starts_at).toLocaleString("en-RW", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
              <p className="text-[var(--color-muted)]">
                Mode: {nextSession.mode === "remote" ? "Remote" : "In person"} —{" "}
                {nextSession.location_or_link}
              </p>
              <Link
                href="/portal/sessions"
                className="inline-flex items-center gap-1 pt-2 font-medium text-[#117A73] hover:underline"
              >
                <span>All sessions</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              No upcoming sessions scheduled yet.
            </p>
          )}
        </div>
      </div>

      {/* Quick action */}
      <div className="card-surface flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-semibold">Companion AI Platform</h2>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            Upload a paper section to flag unsupported claims and challenge your reasoning.
          </p>
        </div>
        <Button asChild variant="amber">
          <Link href="/portal/ai">
            <Sparkles className="h-4 w-4" />
            <span>Open AI Platform</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
