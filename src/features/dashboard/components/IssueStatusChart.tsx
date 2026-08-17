"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { selectIssueStatusDistribution } from "@/src/features/issues/store/selectors";
import { useAppSelector } from "@/src/store/hooks";
import type { IssueStatus } from "@/src/types/issue";

const statusConfig: Record<IssueStatus, { label: string; color: string }> = {
  BACKLOG: { label: "Backlog", color: "#94a3b8" },
  TODO: { label: "Todo", color: "#3b82f6" },
  IN_PROGRESS: { label: "In Progress", color: "#f59e0b" },
  REVIEW: { label: "Review", color: "#a855f7" },
  DONE: { label: "Done", color: "#22c55e" },
};

const IssueStatusChart = () => {
  const distribution = useAppSelector(selectIssueStatusDistribution);
  const data = distribution.map(({ status, count }) => ({
    name: statusConfig[status].label,
    value: count,
    color: statusConfig[status].color,
  }));
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div>
        <h2 className="font-dm-sans text-base font-semibold text-text-primary">
          Issue status
        </h2>
        <p className="mt-1 text-sm text-text-subtle">Current work distribution</p>
      </div>

      <div className="mt-4 grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_9rem]">
        <div className="relative h-56 min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={82}
                paddingAngle={3}
                stroke="none"
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  boxShadow: "0 4px 12px rgb(15 23 42 / 0.08)",
                  fontSize: "13px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-dm-sans text-2xl font-semibold text-text-primary">{total}</span>
            <span className="text-xs text-text-muted">issues</span>
          </div>
        </div>

        <ul className="space-y-3">
          {data.map((item) => (
            <li key={item.name} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex min-w-0 items-center gap-2 text-text-secondary">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate">{item.name}</span>
              </span>
              <span className="font-medium text-text-primary">{item.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default IssueStatusChart;
