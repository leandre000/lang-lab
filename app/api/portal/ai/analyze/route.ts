import { NextResponse } from "next/server";
import { getAnthropicClient, getAnthropicModel, type AiFlagItem } from "@/lib/ai/anthropic";
import { extractDocumentText } from "@/lib/ai/extract-text";
import { RCIL_ANALYZE_JSON_PROMPT } from "@/lib/ai/system-prompt";
import { checkRateLimit } from "@/lib/email/rate-limit";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { aiAnalyzeSchema } from "@/lib/validators/portal";

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Database not configured." }, { status: 500 });
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Please sign in to use the AI platform." }, { status: 401 });
    }

    const admin = createAdminSupabase();
    if (admin) {
      const { data: setting } = await admin
        .from("site_settings")
        .select("value")
        .eq("key", "ai_enabled")
        .maybeSingle();
      if (setting?.value && setting.value.enabled === false) {
        return NextResponse.json(
          { error: "The Companion AI platform is temporarily paused by RCIL administrators." },
          { status: 503 }
        );
      }
    }

    const rate = await checkRateLimit(`ai-daily:${user.id}`, 25, 24 * 60 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Daily AI review limit reached. Please continue tomorrow or meet your companion." },
        { status: 429 }
      );
    }

    const contentType = request.headers.get("content-type") ?? "";
    let title = "";
    let text = "";
    let consentConfirmed = false;
    let uploadedFilePath: string | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");
      const rawTitle = String(formData.get("title") ?? "").trim();
      const rawText = String(formData.get("text") ?? "").trim();
      consentConfirmed = formData.get("consentConfirmed") === "true";

      if (file instanceof File && file.size > 0) {
        const extracted = await extractDocumentText(file);
        title = rawTitle || extracted.title;
        text = extracted.text;

        const safeName = `${user.id}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
        const { error: uploadErr } = await supabase.storage
          .from("student-documents")
          .upload(safeName, file, { upsert: false });
        if (!uploadErr) {
          uploadedFilePath = safeName;
        }
      } else {
        title = rawTitle || "Pasted section";
        text = rawText;
      }
    } else {
      const json = (await request.json().catch(() => null)) as Record<string, unknown> | null;
      title = String(json?.title ?? "");
      text = String(json?.text ?? "");
      consentConfirmed = Boolean(json?.consentConfirmed);
    }

    const parsed = aiAnalyzeSchema.safeParse({ title, text, consentConfirmed });
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input." },
        { status: 400 }
      );
    }

    const { data: doc, error: docErr } = await supabase
      .from("documents")
      .insert({
        owner_id: user.id,
        file_path: uploadedFilePath,
        title: parsed.data.title,
        text_extract: parsed.data.text,
      })
      .select("id")
      .single();

    if (docErr || !doc) {
      return NextResponse.json({ error: "Could not save document." }, { status: 500 });
    }

    const anthropic = getAnthropicClient();
    let flags: AiFlagItem[] = [];
    let tokensUsed = 0;

    if (!anthropic) {
      // Deterministic demo fallback when ANTHROPIC_API_KEY is not configured yet
      flags = [
        {
          type: "FLAGS",
          passage: parsed.data.text.slice(0, 140),
          title: "Causal link needs explicit evidence",
          feedback:
            "Your opening claim asserts a relationship, but the mechanism connecting your claim to the outcome is implied rather than shown. Which specific observation in your dataset demonstrates this link?",
          whereToCheck: "Check your primary dataset or methodology table directly.",
        },
        {
          type: "CHALLENGES",
          passage: parsed.data.text.slice(0, 120),
          title: "Defend your scope and definitions",
          feedback:
            "If an examiner asks how you defined your key outcome variable, what alternative definition from published studies would challenge your framing?",
        },
        {
          type: "GROUNDS IT IN DATA",
          passage: parsed.data.text.slice(0, 120),
          title: "Cross-check against secondary reports",
          feedback:
            "Compare your primary figures against national or district baseline reports before concluding. I can't verify external sources automatically; check your primary reference directly.",
          whereToCheck: "Check your cited source and national statistical abstract.",
        },
      ];
    } else {
      const response = await anthropic.messages.create({
        model: getAnthropicModel(),
        max_tokens: 1400,
        system: RCIL_ANALYZE_JSON_PROMPT,
        messages: [
          {
            role: "user",
            content: `Paper title: ${parsed.data.title}\n\nStudent text:\n${parsed.data.text}`,
          },
        ],
      });

      tokensUsed = (response.usage?.input_tokens ?? 0) + (response.usage?.output_tokens ?? 0);
      const rawOutput = response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n");

      const jsonMatch = rawOutput.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          const parsedFlags = JSON.parse(jsonMatch[0]) as { flags?: AiFlagItem[] };
          if (Array.isArray(parsedFlags.flags)) {
            flags = parsedFlags.flags;
          }
        } catch {
          flags = [
            {
              type: "CHALLENGES",
              passage: parsed.data.text.slice(0, 140),
              title: "Argument structure review",
              feedback: rawOutput.slice(0, 600),
            },
          ];
        }
      }
    }

    const { data: review, error: revErr } = await supabase
      .from("ai_reviews")
      .insert({
        document_id: doc.id,
        owner_id: user.id,
        flags,
        tokens_used: tokensUsed,
      })
      .select("id, flags, created_at")
      .single();

    if (revErr || !review) {
      return NextResponse.json({ error: "Could not save AI review." }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      documentId: doc.id,
      reviewId: review.id,
      title: parsed.data.title,
      text: parsed.data.text,
      flags: review.flags,
    });
  } catch (err) {
    console.error("[portal/ai/analyze] Error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to analyze document." },
      { status: 500 }
    );
  }
}
