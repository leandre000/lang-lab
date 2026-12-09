import { AiWorkspace, type SavedDocumentItem } from "@/components/portal/ai-workspace";
import { requireUser } from "@/lib/supabase/guards";
import { createServerSupabase } from "@/lib/supabase/server";

export default async function PortalAiPage() {
  const { profile } = await requireUser();
  const supabase = await createServerSupabase();

  let docs: SavedDocumentItem[] = [];
  let aiEnabled = true;

  if (supabase) {
    const [{ data: docsData }, { data: setting }] = await Promise.all([
      supabase
        .from("documents")
        .select("id, title, created_at")
        .eq("owner_id", profile.id)
        .order("created_at", { ascending: false })
        .limit(10),
      supabase.from("site_settings").select("value").eq("key", "ai_enabled").maybeSingle(),
    ]);

    docs = (docsData as SavedDocumentItem[] | null) ?? [];
    if (setting?.value && setting.value.enabled === false) {
      aiEnabled = false;
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          COMPANION AI
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">
          A second reader that asks better questions
        </h1>
      </div>
      <AiWorkspace initialDocs={docs} aiEnabled={aiEnabled} />
    </div>
  );
}
