"use client";

import { useState } from "react";
import { Loader2, Send, Sparkles, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { AiFlagItem } from "@/lib/ai/anthropic";

export interface SavedDocumentItem {
  id: string;
  title: string;
  created_at: string;
}

const FLAG_STYLES = {
  FLAGS: "border-[#F5D799] bg-[#FEF6E6] text-[#8C5200]",
  CHALLENGES: "border-[#BDD6EE] bg-[#EDF4FB] text-[#1B4E80]",
  "GROUNDS IT IN DATA": "border-[#A8D5D1] bg-[#E3F1F0] text-[#0E655F]",
} as const;

export function AiWorkspace({
  initialDocs,
  aiEnabled,
}: {
  initialDocs: SavedDocumentItem[];
  aiEnabled: boolean;
}) {
  const [docs, setDocs] = useState<SavedDocumentItem[]>(initialDocs);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [consentConfirmed, setConsentConfirmed] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const [activeReview, setActiveReview] = useState<{
    reviewId: string;
    title: string;
    text: string;
    flags: AiFlagItem[];
  } | null>(null);

  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const [challengeInput, setChallengeInput] = useState("");
  const [streaming, setStreaming] = useState(false);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentConfirmed) {
      toast.error("Please confirm the AI processing consent notice.");
      return;
    }
    setAnalyzing(true);
    try {
      const formData = new FormData();
      formData.set("title", title || "Draft section");
      formData.set("text", text);
      formData.set("consentConfirmed", String(consentConfirmed));
      if (file) formData.set("file", file);

      const res = await fetch("/api/portal/ai/analyze", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        documentId?: string;
        reviewId?: string;
        title?: string;
        text?: string;
        flags?: AiFlagItem[];
      } | null;

      if (!res.ok || !data?.ok || !data.reviewId) {
        toast.error(data?.error ?? "Could not analyze document.");
        return;
      }

      setActiveReview({
        reviewId: data.reviewId,
        title: data.title ?? title,
        text: data.text ?? text,
        flags: data.flags ?? [],
      });
      setMessages([]);
      if (data.documentId) {
        setDocs((prev) => [
          {
            id: data.documentId!,
            title: data.title ?? title,
            created_at: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
      toast.success("Argument flags ready.");
    } catch {
      toast.error("Network error during analysis.");
    } finally {
      setAnalyzing(false);
    }
  };

  const sendChallenge = async (
    msg: string,
    mode: "challenge" | "example" | "stronger" = "challenge"
  ) => {
    if (!activeReview || !msg.trim() || streaming) return;
    setStreaming(true);
    setMessages((prev) => [...prev, { role: "user", content: msg }, { role: "assistant", content: "" }]);
    if (mode === "challenge") setChallengeInput("");

    try {
      const res = await fetch("/api/portal/ai/challenge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reviewId: activeReview.reviewId,
          mode,
          message: msg,
        }),
      });

      if (!res.ok || !res.body) {
        toast.error("Could not get AI response.");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: acc };
          return updated;
        });
      }
    } catch {
      toast.error("Streaming interrupted.");
    } finally {
      setStreaming(false);
    }
  };

  const handleDeleteDoc = async (id: string) => {
    const res = await fetch(`/api/portal/documents/${id}`, { method: "DELETE" });
    if (res.ok) {
      setDocs((prev) => prev.filter((d) => d.id !== id));
      toast.success("Document deleted.");
    } else {
      toast.error("Could not delete document.");
    }
  };

  if (!aiEnabled) {
    return (
      <div className="card-surface p-8 text-center">
        <h2 className="font-display text-2xl font-semibold">AI Platform Temporarily Paused</h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          RCIL administrators have temporarily paused the AI workspace. Your companions are still available during scheduled sessions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Upload / Paste Form */}
      <form onSubmit={handleAnalyze} className="card-surface space-y-4 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-semibold">Flag my argument</h2>
            <p className="text-sm text-[var(--color-muted)]">
              Upload a PDF/DOCX (max 10 MB) or paste a section. The AI challenges your reasoning without writing for you.
            </p>
          </div>
          <Badge variant="teal">Private &amp; Encrypted</Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium">Section title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Chapter 2 — Monitoring & Project Outcomes"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Upload PDF, DOCX, or TXT</label>
            <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-[14px] border border-dashed border-[var(--color-border)] bg-[var(--color-paper)] px-4 text-sm text-[var(--color-muted)] hover:border-[#117A73]">
              <Upload className="h-4 w-4 text-[#117A73]" />
              <span className="truncate">{file ? file.name : "Choose file (optional)"}</span>
              <input
                type="file"
                accept=".pdf,.docx,.txt,.md"
                className="sr-only"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Or paste your section text</label>
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste a paragraph or section of your thesis or research paper..."
            className="min-h-[140px]"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-paper)] p-3.5 text-xs leading-[1.55]">
          <input
            type="checkbox"
            checked={consentConfirmed}
            onChange={(e) => setConsentConfirmed(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#117A73]"
          />
          <span>
            I understand that my uploaded or pasted text is processed by RCIL’s AI provider solely to flag and challenge my argument. I can delete my documents at any time.
          </span>
        </label>

        <Button type="submit" disabled={analyzing}>
          {analyzing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Analyzing argument...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              <span>Flag my argument</span>
            </>
          )}
        </Button>
      </form>

      {/* Active Review Output */}
      {activeReview && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card-surface p-6 lg:col-span-5">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[#117A73]">
              YOUR SECTION
            </p>
            <h3 className="font-display mt-1 text-xl font-semibold">{activeReview.title}</h3>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-[1.7] text-[var(--color-muted)] max-h-[420px] overflow-y-auto">
              {activeReview.text}
            </p>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {activeReview.flags.map((flag, i) => (
              <div
                key={i}
                className={`rounded-[18px] border p-5 ${FLAG_STYLES[flag.type] ?? FLAG_STYLES.CHALLENGES}`}
              >
                <p className="font-mono-label text-[11px] font-bold uppercase tracking-[0.12em]">
                  {flag.type}
                </p>
                <h4 className="font-display mt-1 text-lg font-semibold text-[#17202A]">
                  {flag.title}
                </h4>
                {flag.passage && (
                  <p className="mt-2 rounded-[10px] bg-white/70 px-3 py-2 text-xs italic text-[#17202A]">
                    “{flag.passage}”
                  </p>
                )}
                <p className="mt-2.5 text-sm leading-[1.6] text-[#17202A]">{flag.feedback}</p>
                {flag.whereToCheck && (
                  <p className="mt-2 text-xs font-medium text-[#0E655F]">
                    Where to check: {flag.whereToCheck}
                  </p>
                )}
              </div>
            ))}

            {/* Challenge Back Chat */}
            <div className="card-surface p-6">
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#117A73]">
                YOUR TURN, CHALLENGE IT BACK
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={streaming}
                  onClick={() => sendChallenge("Show me an example", "example")}
                >
                  Show me an example
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  disabled={streaming}
                  onClick={() => sendChallenge("How could this section be stronger?", "stronger")}
                >
                  How could this section be stronger?
                </Button>
              </div>

              {messages.length > 0 && (
                <div className="mt-4 space-y-3 max-h-72 overflow-y-auto">
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className={`rounded-[14px] p-3.5 text-sm leading-[1.6] ${
                        m.role === "user"
                          ? "ml-6 bg-[#E3F1F0] text-[#0E655F]"
                          : "mr-6 border border-[var(--color-border)] bg-[var(--color-paper)]"
                      }`}
                    >
                      {m.content || "..."}
                    </div>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendChallenge(challengeInput, "challenge");
                }}
                className="mt-4 flex gap-2"
              >
                <Input
                  value={challengeInput}
                  onChange={(e) => setChallengeInput(e.target.value)}
                  placeholder="Defend your claim with your data, or revise it. The AI answers back."
                />
                <Button type="submit" disabled={streaming || !challengeInput.trim()}>
                  <Send className="h-4 w-4" />
                  <span className="sr-only sm:not-sr-only">Challenge back</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Saved Documents */}
      {docs.length > 0 && (
        <div className="card-surface p-6">
          <h3 className="font-display text-lg font-semibold">Your saved sections</h3>
          <ul className="mt-3 divide-y divide-[var(--color-border)]">
            {docs.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-medium">{doc.title}</p>
                  <p className="text-xs text-[var(--color-muted)]">
                    {new Date(doc.created_at).toLocaleDateString()}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Delete ${doc.title}`}
                  onClick={() => handleDeleteDoc(doc.id)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[#FDF0F2] hover:text-[#9B1E35] cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
