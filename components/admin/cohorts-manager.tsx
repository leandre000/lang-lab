"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CohortsManager({
  cohorts,
  members,
}: {
  cohorts: Array<{ id: string; name: string; university: string; faculty: string }>;
  members: Array<{
    id: string;
    display_name: string;
    faculty: string;
    university: string;
    quote: string;
    published: boolean;
  }>;
}) {
  const [cohortList, setCohortList] = useState(cohorts);
  const [memberList, setMemberList] = useState(members);

  const [cName, setCName] = useState("");
  const [cUni, setCUni] = useState("");
  const [mName, setMName] = useState("");
  const [mFaculty, setMFaculty] = useState("");
  const [mUni, setMUni] = useState("");
  const [mQuote, setMQuote] = useState("");

  const createCohort = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/cohorts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "cohort", name: cName, university: cUni }),
    });
    const data = await res.json();
    if (!res.ok) return toast.error(data.error ?? "Failed");
    setCohortList((p) => [data.cohort, ...p]);
    setCName("");
    setCUni("");
    toast.success("Cohort created.");
  };

  const addMember = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/cohorts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "member",
        cohortId: cohortList[0]?.id ?? null,
        displayName: mName,
        faculty: mFaculty,
        university: mUni,
        quote: mQuote,
        published: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) return toast.error(data.error ?? "Failed");
    setMemberList((p) => [data.member, ...p]);
    setMName("");
    setMFaculty("");
    setMUni("");
    setMQuote("");
    toast.success("Ambassador added.");
  };

  return (
    <div className="space-y-8">
      <form onSubmit={createCohort} className="card-surface p-6 space-y-4">
        <h2 className="font-display text-xl font-semibold">Create cohort</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Input placeholder="Cohort name" value={cName} onChange={(e) => setCName(e.target.value)} required />
          <Input placeholder="University" value={cUni} onChange={(e) => setCUni(e.target.value)} required />
          <Button type="submit">Create cohort</Button>
        </div>
      </form>

      <form onSubmit={addMember} className="card-surface p-6 space-y-4">
        <h2 className="font-display text-xl font-semibold">Add Ambassador to Ripple (Public)</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input placeholder="Student name" value={mName} onChange={(e) => setMName(e.target.value)} required />
          <Input placeholder="Faculty" value={mFaculty} onChange={(e) => setMFaculty(e.target.value)} required />
          <Input placeholder="University" value={mUni} onChange={(e) => setMUni(e.target.value)} required />
          <Input placeholder="One line about their research" value={mQuote} onChange={(e) => setMQuote(e.target.value)} required />
        </div>
        <Button type="submit" variant="amber">Publish Ambassador</Button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {memberList.map((m) => (
          <div key={m.id} className="card-surface p-5 flex items-start justify-between gap-3">
            <div>
              <p className="font-display font-semibold">{m.display_name}</p>
              <p className="text-xs text-[var(--color-muted)]">{m.faculty}, {m.university}</p>
              <p className="mt-2 text-sm">“{m.quote}”</p>
            </div>
            <Badge variant={m.published ? "teal" : "default"}>
              {m.published ? "Published" : "Draft"}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
