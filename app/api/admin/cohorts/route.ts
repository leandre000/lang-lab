import { NextResponse } from "next/server";
import { logAudit, requireAdminApi } from "@/lib/supabase/admin-api";
import { cohortMemberUpsertSchema, sessionCreateSchema } from "@/lib/validators/admin";

export async function POST(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const kind = body?.kind;

  if (kind === "cohort") {
    const name = String(body?.name ?? "").trim();
    const university = String(body?.university ?? "").trim();
    const faculty = String(body?.faculty ?? "").trim();
    if (!name || !university) {
      return NextResponse.json({ error: "Name and university are required." }, { status: 400 });
    }
    const { data, error } = await guard.admin
      .from("cohorts")
      .insert({ name, university, faculty, status: "active" })
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await logAudit(guard.actorId, "cohort.create", "cohorts", data.id, { name });
    return NextResponse.json({ ok: true, cohort: data });
  }

  if (kind === "session") {
    const parsed = sessionCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid session" }, { status: 400 });
    }
    const { data, error } = await guard.admin
      .from("sessions")
      .insert({
        cohort_id: parsed.data.cohortId,
        companion_id: parsed.data.companionId ?? null,
        starts_at: parsed.data.startsAt,
        mode: parsed.data.mode,
        location_or_link: parsed.data.locationOrLink,
        notes: parsed.data.notes,
      })
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await logAudit(guard.actorId, "session.create", "sessions", data.id);
    return NextResponse.json({ ok: true, session: data });
  }

  if (kind === "member") {
    const parsed = cohortMemberUpsertSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid member" }, { status: 400 });
    }
    const row = {
      cohort_id: parsed.data.cohortId ?? null,
      display_name: parsed.data.displayName,
      faculty: parsed.data.faculty,
      university: parsed.data.university,
      quote: parsed.data.quote,
      published: parsed.data.published,
    };

    if (parsed.data.id) {
      await guard.admin.from("cohort_members").update(row).eq("id", parsed.data.id);
      await logAudit(guard.actorId, "cohort_member.update", "cohort_members", parsed.data.id);
      return NextResponse.json({ ok: true });
    }

    const { data, error } = await guard.admin.from("cohort_members").insert(row).select().single();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await logAudit(guard.actorId, "cohort_member.create", "cohort_members", data.id);
    return NextResponse.json({ ok: true, member: data });
  }

  return NextResponse.json({ error: "Unknown action kind." }, { status: 400 });
}
