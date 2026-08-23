"use client";

import { seedUsers } from "@/src/constants/seedData";
import { formatTimestampDate, priorityClassNames, priorityLabels, statusClassNames, statusLabels } from "@/src/features/issues/utils/issueDisplay";
import type { Issue } from "@/src/types/issue";
import type { Project } from "@/src/types/project";

interface IssueTableProps {
  issues: Issue[];
  projects: Project[];
  onSelect: (issueId: string) => void;
}

const IssueTable = ({ issues, projects, onSelect }: IssueTableProps) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[970px] text-left text-sm">
      <thead className="border-b border-border bg-surface-muted text-xs uppercase tracking-wide text-text-muted">
        <tr>
          <th className="px-5 py-3 font-semibold">Issue ID</th>
          <th className="px-4 py-3 font-semibold">Title</th>
          <th className="px-4 py-3 font-semibold">Status</th>
          <th className="px-4 py-3 font-semibold">Priority</th>
          <th className="px-4 py-3 font-semibold">Project</th>
          <th className="px-4 py-3 font-semibold">Assignee</th>
          <th className="px-5 py-3 font-semibold">Updated</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border-subtle">
        {issues.map((issue) => {
          const project = projects.find((item) => item.id === issue.projectId);
          const assignee = seedUsers.find((user) => user.id === issue.assigneeId);

          return (
            <tr key={issue.id} className="transition-colors hover:bg-surface-hover">
              <td className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold text-text-muted">
                {project?.key ?? "--"}-{issue.issueNumber}
              </td>
              <td className="max-w-xs px-4 py-3.5">
                <button type="button" onClick={() => onSelect(issue.id)} className="block max-w-full truncate text-left font-medium text-text-primary hover:text-primary">
                  {issue.title}
                </button>
              </td>
              <td className="whitespace-nowrap px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClassNames[issue.status]}`}>{statusLabels[issue.status]}</span></td>
              <td className="whitespace-nowrap px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityClassNames[issue.priority]}`}>{priorityLabels[issue.priority]}</span></td>
              <td className="whitespace-nowrap px-4 py-3.5 text-text-secondary">{project?.name ?? "Unknown project"}</td>
              <td className="whitespace-nowrap px-4 py-3.5">
                {assignee ? (
                  <span className="flex items-center gap-2 text-text-secondary"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-avatar-purple text-[10px] font-semibold text-white">{assignee.initials}</span>{assignee.name}</span>
                ) : <span className="text-text-muted">Unassigned</span>}
              </td>
              <td className="whitespace-nowrap px-5 py-3.5 text-text-subtle">{formatTimestampDate(issue.updatedAt)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default IssueTable;
