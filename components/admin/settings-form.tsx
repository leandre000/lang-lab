"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export function AiKillSwitch({ initialEnabled }: { initialEnabled: boolean }) {
  const [enabled, setEnabled] = useState(initialEnabled);

  const toggle = async (next: boolean) => {
    setEnabled(next);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ aiEnabled: next }),
    });
    if (res.ok) {
      toast.success(next ? "AI Platform enabled." : "AI Platform paused (kill switch active).");
    } else {
      toast.error("Could not update AI setting.");
    }
  };

  return (
    <div className="card-surface flex items-center justify-between gap-4 p-6">
      <div>
        <h2 className="font-display text-lg font-semibold">Companion AI Kill Switch</h2>
        <p className="text-sm text-[var(--color-muted)]">
          Immediately disable or enable AI analysis and chat across the student portal.
        </p>
      </div>
      <Switch checked={enabled} onCheckedChange={toggle} />
    </div>
  );
}

export function SettingsForm({
  initialAnnouncement,
  initialBannerActive,
  initialOrgName,
  initialContactEmail,
}: {
  initialAnnouncement: string;
  initialBannerActive: boolean;
  initialOrgName: string;
  initialContactEmail: string;
}) {
  const [announcementText, setAnnouncementText] = useState(initialAnnouncement);
  const [announcementActive, setAnnouncementActive] = useState(initialBannerActive);
  const [orgName, setOrgName] = useState(initialOrgName);
  const [contactEmail, setContactEmail] = useState(initialContactEmail);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        announcementText,
        announcementActive,
        orgName,
        contactEmail,
      }),
    });
    if (res.ok) toast.success("Settings saved.");
    else toast.error("Failed to save settings.");
  };

  return (
    <form onSubmit={save} className="card-surface space-y-5 p-6 max-w-2xl">
      <div>
        <label className="mb-1.5 block text-sm font-medium">Organisation short name</label>
        <Input value={orgName} onChange={(e) => setOrgName(e.target.value)} />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Contact email</label>
        <Input type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Announcement banner text</label>
        <Input
          value={announcementText}
          onChange={(e) => setAnnouncementText(e.target.value)}
          placeholder="e.g. Applications for Cohort 2 close Friday."
        />
      </div>
      <label className="flex items-center gap-3 text-sm">
        <Switch checked={announcementActive} onCheckedChange={setAnnouncementActive} />
        <span>Show announcement banner across public site &amp; portal</span>
      </label>
      <Button type="submit">Save settings</Button>
    </form>
  );
}
