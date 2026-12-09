"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export interface AdminUserRow {
  id: string;
  full_name: string;
  email: string;
  role: string;
  status: string;
  university: string;
}

export function UsersTable({ initialUsers }: { initialUsers: AdminUserRow[] }) {
  const [users, setUsers] = useState(initialUsers);

  const updateUser = async (userId: string, updates: { role?: string; status?: string }) => {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...updates }),
    });
    if (!res.ok) {
      toast.error("Could not update user.");
      return;
    }
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...updates } : u)));
    toast.success("User updated.");
  };

  return (
    <div className="card-surface overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-[var(--color-border)] bg-[var(--color-soft)] text-xs uppercase text-[var(--color-muted)]">
          <tr>
            <th className="px-4 py-3">User</th>
            <th className="px-4 py-3">University</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {users.map((u) => (
            <tr key={u.id}>
              <td className="px-4 py-3">
                <p className="font-medium">{u.full_name || "—"}</p>
                <p className="text-xs text-[var(--color-muted)]">{u.email}</p>
              </td>
              <td className="px-4 py-3 text-[var(--color-muted)]">{u.university || "—"}</td>
              <td className="px-4 py-3">
                <select
                  value={u.role}
                  onChange={(e) => updateUser(u.id, { role: e.target.value })}
                  className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs"
                >
                  <option value="student">student</option>
                  <option value="companion">companion</option>
                  <option value="university">university</option>
                  <option value="researcher">researcher</option>
                  <option value="funder">funder</option>
                  <option value="admin">admin</option>
                </select>
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  onClick={() =>
                    updateUser(u.id, { status: u.status === "active" ? "suspended" : "active" })
                  }
                  className="cursor-pointer"
                >
                  <Badge variant={u.status === "active" ? "teal" : "rose"}>{u.status}</Badge>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
