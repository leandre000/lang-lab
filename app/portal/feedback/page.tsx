"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function PortalFeedbackPage() {
  const [fromRole, setFromRole] = useState("student");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch("/api/forms/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "feedback", fromRole, message, website: "" }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        toast.error(json?.error ?? "Could not send feedback.");
        return;
      }
      setMessage("");
      toast.success("Thank you — your feedback was sent to the RCIL team.");
    } catch {
      toast.error("Network error.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.14em] text-[#117A73]">
          FEEDBACK
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold">Tell us what we should do better</h1>
      </div>

      <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8 max-w-2xl">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Your role</label>
          <select
            value={fromRole}
            onChange={(e) => setFromRole(e.target.value)}
            className="flex min-h-11 w-full rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm"
          >
            <option value="student">Student</option>
            <option value="professor">Professor</option>
            <option value="funder">Funder</option>
            <option value="partner">Partner</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Message</label>
          <Textarea
            required
            minLength={8}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your thoughts with the RCIL team..."
          />
        </div>
        <Button type="submit" disabled={sending}>
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send feedback"}
        </Button>
      </form>
    </div>
  );
}
