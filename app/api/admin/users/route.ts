import { NextResponse } from "next/server";
import { logAudit, requireAdminApi } from "@/lib/supabase/admin-api";
import { userRoleUpdateSchema } from "@/lib/validators/admin";

export async function PATCH(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const body = await request.json().catch(() => null);
  const parsed = userRoleUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid request" }, { status: 400 });
  }

  const { userId, role, status } = parsed.data;
  const updates: Record<string, unknown> = {};
  if (role) updates.role = role;
  if (status) updates.status = status;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }

  const { error } = await guard.admin.from("profiles").update(updates).eq("id", userId);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAudit(guard.actorId, "user.update", "profiles", userId, updates);
  return NextResponse.json({ ok: true });
}
