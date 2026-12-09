"use client";

import { useMemo, useState } from "react";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table";
import { Download, Mail, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

export interface AdminApplicationRow {
  id: string;
  type: "companion" | "university" | "research" | "student" | "data_request" | "pledge";
  applicant_email: string;
  status: "new" | "in_review" | "accepted" | "waitlisted" | "rejected";
  payload: Record<string, unknown>;
  created_at: string;
  application_notes?: Array<{
    id: string;
    body: string;
    created_at: string;
    profiles?: { full_name: string } | null;
  }>;
}

const columnHelper = createColumnHelper<AdminApplicationRow>();

export function ApplicationsTable({
  initialRows,
}: {
  initialRows: AdminApplicationRow[];
}) {
  const [rows, setRows] = useState(initialRows);
  const [globalFilter, setGlobalFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [selected, setSelected] = useState<AdminApplicationRow | null>(null);
  const [note, setNote] = useState("");
  const [sendEmail, setSendEmail] = useState(true);
  const [saving, setSaving] = useState(false);

  const filteredData = useMemo(() => {
    return rows.filter((r) => {
      if (typeFilter !== "all" && r.type !== typeFilter) return false;
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      return true;
    });
  }, [rows, typeFilter, statusFilter]);

  const columns = useMemo(
    () => [
      columnHelper.accessor("type", {
        header: "Type",
        cell: (info) => <span className="capitalize font-medium">{info.getValue()}</span>,
      }),
      columnHelper.accessor("applicant_email", {
        header: "Applicant",
        cell: (info) => {
          const p = info.row.original.payload ?? {};
          const name = String(p.fullName ?? p.contactPerson ?? p.name ?? p.institution ?? "");
          return (
            <div>
              <p className="font-medium">{name || info.getValue()}</p>
              <p className="text-xs text-[var(--color-muted)]">{info.getValue()}</p>
            </div>
          );
        },
      }),
      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => {
          const s = info.getValue();
          const variant =
            s === "accepted" ? "teal" : s === "rejected" ? "rose" : s === "new" ? "blue" : "amber";
          return <Badge variant={variant}>{s}</Badge>;
        },
      }),
      columnHelper.accessor("created_at", {
        header: "Submitted",
        cell: (info) => new Date(info.getValue()).toLocaleDateString("en-RW"),
      }),
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { globalFilter, sorting },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const updateStatus = async (status: AdminApplicationRow["status"]) => {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/applications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: selected.id,
          status,
          note: note.trim() || undefined,
          sendEmail,
        }),
      });
      if (!res.ok) throw new Error("Failed updating application.");
      setRows((prev) =>
        prev.map((r) => (r.id === selected.id ? { ...r, status } : r))
      );
      setSelected((prev) => (prev ? { ...prev, status } : null));
      setNote("");
      toast.success(`Status updated to ${status}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error updating");
    } finally {
      setSaving(false);
    }
  };

  const inviteToPortal = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const p = selected.payload ?? {};
      const fullName = String(
        p.fullName ?? p.contactPerson ?? p.name ?? selected.applicant_email
      );
      const role =
        selected.type === "companion"
          ? "companion"
          : selected.type === "university"
            ? "university"
            : selected.type === "research"
              ? "researcher"
              : selected.type === "pledge"
                ? "funder"
                : "student";

      const res = await fetch("/api/admin/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicationId: selected.id,
          email: selected.applicant_email,
          fullName,
          role,
        }),
      });
      if (!res.ok) throw new Error("Could not send portal invite.");
      setRows((prev) =>
        prev.map((r) => (r.id === selected.id ? { ...r, status: "accepted" } : r))
      );
      toast.success(`Invited ${selected.applicant_email} to portal (${role})`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Invite failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search email or payload..."
            className="w-60"
          />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="min-h-11 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm"
          >
            <option value="all">All types</option>
            <option value="student">Student</option>
            <option value="companion">Companion</option>
            <option value="university">University</option>
            <option value="research">Research</option>
            <option value="data_request">Data request</option>
            <option value="pledge">Pledge</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="min-h-11 rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-sm"
          >
            <option value="all">All statuses</option>
            <option value="new">New</option>
            <option value="in_review">In review</option>
            <option value="accepted">Accepted</option>
            <option value="waitlisted">Waitlisted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <Button asChild variant="ghost" size="sm">
          <a href="/api/admin/applications?format=csv">
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </a>
        </Button>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--color-border)] bg-[var(--color-soft)] text-xs uppercase text-[var(--color-muted)]">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => (
                  <th
                    key={h.id}
                    onClick={h.column.getToggleSortingHandler()}
                    className="cursor-pointer px-4 py-3 font-semibold"
                  >
                    {flexRender(h.column.columnDef.header, h.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-[var(--color-muted)]">
                  No matching applications.
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => setSelected(row.original)}
                  className="cursor-pointer hover:bg-[var(--color-soft)]/70"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3.5">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Sheet open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <SheetContent className="overflow-y-auto sm:max-w-lg">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle className="capitalize">{selected.type} submission</SheetTitle>
                <SheetDescription>{selected.applicant_email}</SheetDescription>
              </SheetHeader>

              <div className="mt-6 space-y-5">
                <div className="rounded-[14px] border border-[#E4E2DB] bg-white p-4 space-y-2 text-sm">
                  {Object.entries(selected.payload ?? {})
                    .filter(([k]) => k !== "website" && k !== "formType")
                    .map(([k, v]) => (
                      <div key={k}>
                        <span className="text-xs font-semibold uppercase text-[#5B6670]">{k}: </span>
                        <span className="text-[#17202A]">{String(v)}</span>
                      </div>
                    ))}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase text-[#5B6670]">
                    Internal note (optional)
                  </label>
                  <Textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add review note..."
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-[#17202A]">
                  <input
                    type="checkbox"
                    checked={sendEmail}
                    onChange={(e) => setSendEmail(e.target.checked)}
                    className="h-4 w-4 accent-[#117A73]"
                  />
                  <Mail className="h-3.5 w-3.5 text-[#117A73]" />
                  <span>Send decision email to applicant</span>
                </label>

                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="ghost" disabled={saving} onClick={() => updateStatus("in_review")}>
                    In review
                  </Button>
                  <Button size="sm" variant="primary" disabled={saving} onClick={() => updateStatus("accepted")}>
                    Accept
                  </Button>
                  <Button size="sm" variant="amber" disabled={saving} onClick={() => updateStatus("waitlisted")}>
                    Waitlist
                  </Button>
                  <Button size="sm" variant="destructive" disabled={saving} onClick={() => updateStatus("rejected")}>
                    Reject
                  </Button>
                </div>

                <div className="border-t border-[#E4E2DB] pt-4">
                  <Button className="w-full" variant="navy" disabled={saving} onClick={inviteToPortal}>
                    <UserPlus className="h-4 w-4" />
                    <span>Invite to portal (one-click)</span>
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
