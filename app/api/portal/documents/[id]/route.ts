import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabase/server";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const supabase = await createServerSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 500 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: doc } = await supabase
    .from("documents")
    .select("id, owner_id, file_path")
    .eq("id", id)
    .single();

  if (!doc || doc.owner_id !== user.id) {
    return NextResponse.json({ error: "Document not found." }, { status: 404 });
  }

  if (doc.file_path) {
    await supabase.storage.from("student-documents").remove([doc.file_path]);
  }

  await supabase.from("documents").delete().eq("id", id);
  return NextResponse.json({ ok: true });
}
