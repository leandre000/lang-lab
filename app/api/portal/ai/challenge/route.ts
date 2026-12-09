import { getAnthropicClient, getAnthropicModel } from "@/lib/ai/anthropic";
import { RCIL_AI_SYSTEM_PROMPT } from "@/lib/ai/system-prompt";
import { checkRateLimit } from "@/lib/email/rate-limit";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";
import { aiChallengeSchema } from "@/lib/validators/portal";

export async function POST(request: Request) {
  const supabase = await createServerSupabase();
  if (!supabase) {
    return new Response(JSON.stringify({ error: "Database not configured." }), { status: 500 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const admin = createAdminSupabase();
  if (admin) {
    const { data: setting } = await admin
      .from("site_settings")
      .select("value")
      .eq("key", "ai_enabled")
      .maybeSingle();
    if (setting?.value && setting.value.enabled === false) {
      return new Response(
        JSON.stringify({ error: "The Companion AI platform is temporarily paused." }),
        { status: 503 }
      );
    }
  }

  const rate = await checkRateLimit(`ai-chat:${user.id}`, 60, 24 * 60 * 60 * 1000);
  if (!rate.allowed) {
    return new Response(JSON.stringify({ error: "Daily AI chat limit reached." }), { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = aiChallengeSchema.safeParse(body);
  if (!parsed.success) {
    return new Response(
      JSON.stringify({ error: parsed.error.issues[0]?.message ?? "Invalid message." }),
      { status: 400 }
    );
  }

  const { data: review } = await supabase
    .from("ai_reviews")
    .select("id, owner_id, documents(title, text_extract)")
    .eq("id", parsed.data.reviewId)
    .single();

  if (!review || review.owner_id !== user.id) {
    return new Response(JSON.stringify({ error: "Review not found." }), { status: 404 });
  }

  const { data: history } = await supabase
    .from("ai_messages")
    .select("role, content")
    .eq("review_id", review.id)
    .order("created_at", { ascending: true })
    .limit(12);

  await supabase.from("ai_messages").insert({
    review_id: review.id,
    role: "user",
    content: parsed.data.message,
  });

  const modeInstruction =
    parsed.data.mode === "example"
      ? "The student clicked 'Show me an example'. Give an illustrative example on a completely DIFFERENT topic (e.g. urban water supply or primary school attendance) showing Claim -> Evidence -> Reasoning, never touching or rewriting their paper."
      : parsed.data.mode === "stronger"
        ? "The student clicked 'How could this section be stronger?'. Explain structurally what step is missing between their claim, evidence, and reasoning without writing sentences they could paste."
        : "Respond directly to the student's defense or revision with a sharp, constructive follow-up question.";

  const doc = Array.isArray(review.documents) ? review.documents[0] : review.documents;
  const docContext = doc
    ? `Paper title: ${doc.title}\nExcerpt:\n${String(doc.text_extract ?? "").slice(0, 6000)}`
    : "";

  const anthropic = getAnthropicClient();
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let fullReply = "";
      let tokensUsed = 0;

      try {
        if (!anthropic) {
          fullReply =
            parsed.data.mode === "example"
              ? "Consider an unrelated topic—say, rural clinic wait times: Claim: 'Digital intake logs reduce patient wait times.' Evidence: 'Across 4 clinics, median wait fell from 42 to 26 minutes after rollout.' Reasoning: 'Because triage nurses no longer re-enter paper forms manually, bottlenecks at reception shrink.' Now look at your own section: where is your explicit bridge between data and claim?"
              : "You are moving in the right direction, but test the causal link once more: what alternative explanation could produce the same numbers in your data? State how you rule it out in your own words.";

          for (const chunk of fullReply.split(/(?<=\s)/)) {
            controller.enqueue(encoder.encode(chunk));
            await new Promise((r) => setTimeout(r, 12));
          }
        } else {
          const messages = [
            ...(history ?? []).map((m) => ({
              role: m.role as "user" | "assistant",
              content: m.content,
            })),
            {
              role: "user" as const,
              content: `${docContext}\n\nInstruction: ${modeInstruction}\n\nStudent message: ${parsed.data.message}`,
            },
          ];

          const anthropicStream = anthropic.messages.stream({
            model: getAnthropicModel(),
            max_tokens: 700,
            system: RCIL_AI_SYSTEM_PROMPT,
            messages,
          });

          for await (const event of anthropicStream) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
              fullReply += event.delta.text;
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }

          const finalMsg = await anthropicStream.finalMessage();
          tokensUsed = (finalMsg.usage?.input_tokens ?? 0) + (finalMsg.usage?.output_tokens ?? 0);
        }

        await supabase.from("ai_messages").insert({
          review_id: review.id,
          role: "assistant",
          content: fullReply,
          tokens_used: tokensUsed,
        });
      } catch (err) {
        console.error("[portal/ai/challenge] Stream error:", err instanceof Error ? err.message : "err");
        controller.enqueue(
          encoder.encode("I ran into a temporary error. Please try your challenge again.")
        );
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
