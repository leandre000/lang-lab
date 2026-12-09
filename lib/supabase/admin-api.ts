import { NextResponse } from "next/server";
import { createAdminSupabase } from "./admin";
import { isAdminRole } from "./guards";
import { createServerSupabase } from "./server";

export async function requireAdminApi() {
  const supabase = await createServerSupabase();
  if (!supabase) {
    return { error: NextResponse.json({ error: "Database not configured." }, { status: 500 }) };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, role, status, full_name")
    .eq("id", user.id)
    .single();

  if (!profile || !isAdminRole(profile.role) || profile.status !== "active") {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }

  const admin = createAdminSupabase();
  if (!admin) {
    return {
      error: NextResponse.json({ error: "Service role key not configured." }, { status: 500 }),
    };
  }

  return { admin, actorId: user.id, actorName: profile.full_name };
}

export async function logAudit(
  actorId: string,
  action: string,
  entity: string,
  entityId: string,
  meta: Record<string, unknown> = {}
) {
  const admin = createAdminSupabase();
  if (!admin) return;
  await admin.from("audit_log").insert({
    actor_id: actorId,
    action,
    entity,
    entity_id: entityId,
    meta,
  });
}
