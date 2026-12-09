import { NextResponse } from "next/server";
import { logAudit, requireAdminApi } from "@/lib/supabase/admin-api";
import { postUpsertSchema } from "@/lib/validators/admin";

export async function POST(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const body = await request.json().catch(() => null);
  const parsed = postUpsertSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid post" }, { status: 400 });
  }

  const row = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    summary: parsed.data.summary,
    body: parsed.data.body,
    image_url: parsed.data.imageUrl ?? null,
    published: parsed.data.published,
    published_at: parsed.data.published ? new Date().toISOString() : null,
  };

  if (parsed.data.id) {
    const { error } = await guard.admin.from("posts").update(row).eq("id", parsed.data.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await logAudit(guard.actorId, "post.update", "posts", parsed.data.id, { title: row.title });
    return NextResponse.json({ ok: true });
  }

  const { data, error } = await guard.admin.from("posts").insert(row).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await logAudit(guard.actorId, "post.create", "posts", data.id, { title: row.title });
  return NextResponse.json({ ok: true, post: data });
}

export async function DELETE(request: Request) {
  const guard = await requireAdminApi();
  if ("error" in guard) return guard.error;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing post id" }, { status: 400 });

  await guard.admin.from("posts").delete().eq("id", id);
  await logAudit(guard.actorId, "post.delete", "posts", id);
  return NextResponse.json({ ok: true });
}
