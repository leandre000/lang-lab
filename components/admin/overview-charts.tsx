"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function OverviewCharts({
  byType,
  byStatus,
}: {
  byType: Array<{ name: string; count: number }>;
  byStatus: Array<{ name: string; count: number }>;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card-surface p-6">
        <h2 className="font-display text-lg font-semibold">Applications by type</h2>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byType}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E4E2DB" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#5B6670" }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#5B6670" }} />
              <Tooltip />
              <Bar dataKey="count" fill="#117A73" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card-surface p-6">
        <h2 className="font-display text-lg font-semibold">Applications by status</h2>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byStatus}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E4E2DB" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#5B6670" }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#5B6670" }} />
              <Tooltip />
              <Bar dataKey="count" fill="#F0A63C" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
