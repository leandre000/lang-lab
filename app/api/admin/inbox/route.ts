import { NextResponse } from "next/server";
import { logAudit, requireAdminApi } from "@/lib/supabase/admin-api";

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const body = (await request.json().catch(() => null)) as {
    id?: string;
    status?: "new" | "read" | "actioned";
  } | null;

  if (!body?.id || !body?.status) {
    return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
  }

  const { error } = await guard.admin
    .from("feedback")
    .update({ status: body.status })
    .eq("id", body.id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await logAudit(guard.actorId, "feedback.update", "feedback", body.id, { status: body.status });
  return NextResponse.json({ ok: true });
}
