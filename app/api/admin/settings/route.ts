import { NextResponse } from "next/server";
import { logAudit, requireAdminApi } from "@/lib/supabase/admin-api";
import { siteSettingsUpdateSchema } from "@/lib/validators/admin";

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const body = await request.json().catch(() => null);
  const parsed = siteSettingsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid settings" }, { status: 400 });
  }

  const d = parsed.data;
  if (d.aiEnabled !== undefined) {
    await guard.admin
      .from("site_settings")
      .upsert({ key: "ai_enabled", value: { enabled: d.aiEnabled }, updated_at: new Date().toISOString() });
  }
  if (d.announcementActive !== undefined || d.announcementText !== undefined) {
    await guard.admin.from("site_settings").upsert({
      key: "announcement",
      value: {
        active: Boolean(d.announcementActive),
        text: d.announcementText ?? "",
      },
      updated_at: new Date().toISOString(),
    });
  }
  if (d.orgName || d.contactEmail || d.teamInboxEmail) {
    await guard.admin.from("site_settings").upsert({
      key: "org",
      value: {
        orgName: d.orgName ?? "RCIL",
        contactEmail: d.contactEmail ?? "hello@rcil.rw",
        teamInboxEmail: d.teamInboxEmail ?? "team@rcil.rw",
      },
      updated_at: new Date().toISOString(),
    });
  }

  await logAudit(guard.actorId, "settings.update", "site_settings", "global", d);
  return NextResponse.json({ ok: true });
}
