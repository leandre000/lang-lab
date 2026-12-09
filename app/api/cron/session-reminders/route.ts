import { NextResponse } from "next/server";
import { SessionReminderEmail } from "@/components/emails/session-reminder";
import { sendBrandedEmail } from "@/lib/email/send";
import { createAdminSupabase } from "@/lib/supabase/admin";

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createAdminSupabase();
  if (!admin) {
    return NextResponse.json({ ok: true, sent: 0 });
  }

  const now = new Date();
  const in24h = new Date(now.getTime() + 25 * 60 * 60 * 1000);

  const { data: sessions } = await admin
    .from("sessions")
    .select("id, cohort_id, starts_at, mode, location_or_link, cohorts(name)")
    .eq("reminder_sent", false)
    .gte("starts_at", now.toISOString())
    .lte("starts_at", in24h.toISOString());

  let sentCount = 0;

  for (const session of sessions ?? []) {
    const cohortObj = Array.isArray(session.cohorts) ? session.cohorts[0] : session.cohorts;
    const cohortName = cohortObj?.name ?? "RCIL Cohort";

    const { data: members } = await admin
      .from("cohort_members")
      .select("display_name, profiles(email, notify_email)")
      .eq("cohort_id", session.cohort_id);

    for (const member of members ?? []) {
      const profile = Array.isArray(member.profiles) ? member.profiles[0] : member.profiles;
      if (profile?.email && profile.notify_email !== false) {
        const res = await sendBrandedEmail({
          to: profile.email,
          subject: `Reminder: ${cohortName} session tomorrow`,
          react: SessionReminderEmail({
            fullName: member.display_name,
            cohortName,
            startsAt: new Date(session.starts_at).toLocaleString("en-RW"),
            mode: session.mode,
            locationOrLink: session.location_or_link,
          }),
          isExternalRecipient: true,
        });
        if (res.ok) sentCount += 1;
      }
    }

    await admin.from("sessions").update({ reminder_sent: true }).eq("id", session.id);
  }

  return NextResponse.json({ ok: true, sent: sentCount });
}
