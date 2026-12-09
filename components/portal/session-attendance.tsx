"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createClient } from "@/lib/supabase/client";

export interface PortalSessionItem {
  id: string;
  starts_at: string;
  mode: string;
  location_or_link: string;
  notes: string;
}

export function SessionList({
  sessions,
  canEditNotes,
}: {
  sessions: PortalSessionItem[];
  canEditNotes: boolean;
}) {
  const [notesMap, setNotesMap] = useState<Record<string, string>>(
    Object.fromEntries(sessions.map((s) => [s.id, s.notes ?? ""]))
  );
  const [savingId, setSavingId] = useState<string | null>(null);

  const saveNotes = async (sessionId: string) => {
    setSavingId(sessionId);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("sessions")
        .update({ notes: notesMap[sessionId] ?? "" })
        .eq("id", sessionId);
      if (error) throw error;
      toast.success("Session notes saved.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save notes.");
    } finally {
      setSavingId(null);
    }
  };

  if (sessions.length === 0) {
    return (
      <div className="card-surface p-8 text-sm text-[var(--color-muted)]">
        No sessions scheduled yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sessions.map((s) => (
        <div key={s.id} className="card-surface p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-semibold">
              {new Date(s.starts_at).toLocaleString("en-RW", {
                dateStyle: "full",
                timeStyle: "short",
              })}
            </h2>
            <Badge variant={s.mode === "remote" ? "blue" : "teal"}>
              {s.mode === "remote" ? "Remote" : "In person"}
            </Badge>
          </div>
          <p className="text-sm text-[var(--color-muted)]">
            Location / Link: <span className="font-medium text-[var(--color-navy)]">{s.location_or_link}</span>
          </p>

          {canEditNotes ? (
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-medium uppercase text-[var(--color-muted)]">
                Companion session notes
              </label>
              <Textarea
                value={notesMap[s.id] ?? ""}
                onChange={(e) => setNotesMap((prev) => ({ ...prev, [s.id]: e.target.value }))}
              />
              <Button
                size="sm"
                disabled={savingId === s.id}
                onClick={() => saveNotes(s.id)}
              >
                {savingId === s.id ? "Saving..." : "Save notes"}
              </Button>
            </div>
          ) : (
            s.notes && (
              <p className="rounded-[12px] bg-[var(--color-paper)] p-3 text-sm text-[var(--color-muted)]">
                {s.notes}
              </p>
            )
          )}
        </div>
      ))}
    </div>
  );
}
