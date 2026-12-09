import { NewsEditor, type AdminPostRow } from "@/components/admin/news-editor";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { requireAdmin } from "@/lib/supabase/guards";

export default async function AdminContentPage() {
  await requireAdmin();
  const admin = createAdminSupabase();

  const { data } = admin
    ? await admin
        .from("posts")
        .select("id, title, slug, summary, body, published")
        .order("created_at", { ascending: false })
    : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          CONTENT
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">News &amp; stories</h1>
      </div>
      <NewsEditor initialPosts={(data as AdminPostRow[] | null) ?? []} />
    </div>
  );
}
