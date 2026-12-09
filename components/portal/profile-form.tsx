"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import type { UserProfile } from "@/lib/supabase/guards";

export function ProfileForm({ profile }: { profile: UserProfile }) {
  const router = useRouter();
  const [fullName, setFullName] = useState(profile.full_name);
  const [phone, setPhone] = useState(profile.phone);
  const [university, setUniversity] = useState(profile.university);
  const [faculty, setFaculty] = useState(profile.faculty);
  const [year, setYear] = useState(profile.year);
  const [notifyEmail, setNotifyEmail] = useState(profile.notify_email);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: fullName,
          phone,
          university,
          faculty,
          year,
          notify_email: notifyEmail,
        })
        .eq("id", profile.id);
      if (error) throw error;
      toast.success("Profile updated.");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="card-surface space-y-5 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Full name</label>
          <Input value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Phone / WhatsApp</label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">University</label>
          <Input value={university} onChange={(e) => setUniversity(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Faculty / Department</label>
          <Input value={faculty} onChange={(e) => setFaculty(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Year of study</label>
          <Input value={year} onChange={(e) => setYear(e.target.value)} />
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={notifyEmail}
          onChange={(e) => setNotifyEmail(e.target.checked)}
          className="h-4 w-4 accent-[#117A73]"
        />
        <span>Receive 24-hour session reminders and updates by email</span>
      </label>

      <Button type="submit" disabled={saving}>
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save changes"}
      </Button>
    </form>
  );
}
