"use client";

import { PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";

import { formatDueDate, formatTimestampDate, priorityClassNames, priorityLabels, statusClassNames, statusLabels } from "@/src/features/issues/utils/issueDisplay";
import type { Issue } from "@/src/types/issue";
import type { Project } from "@/src/types/project";
import type { User } from "@/src/types/user";

interface IssueDetailsProps {
  issue: Issue;
  project?: Project;
  assignee?: User;
  onEdit: () => void;
  onDelete: () => void;
}

const IssueDetails = ({ issue, project, assignee, onEdit, onDelete }: IssueDetailsProps) => {
  const details = [
    { label: "Status", value: <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClassNames[issue.status]}`}>{statusLabels[issue.status]}</span> },
    { label: "Priority", value: <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityClassNames[issue.priority]}`}>{priorityLabels[issue.priority]}</span> },
    { label: "Project", value: project?.name ?? "Unknown project" },
    { label: "Assignee", value: assignee?.name ?? "Unassigned" },
    { label: "Due date", value: formatDueDate(issue.dueDate) },
    { label: "Created", value: formatTimestampDate(issue.createdAt) },
    { label: "Updated", value: formatTimestampDate(issue.updatedAt) },
  ];

  return (
    <div className="p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">
        {project?.key ?? "--"}-{issue.issueNumber}
      </p>
      <h3 className="mt-2 font-dm-sans text-xl font-semibold text-text-primary">{issue.title}</h3>
      <div className="mt-5 rounded-lg bg-background p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">Description</p>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-text-secondary">
          {issue.description || "No description has been added."}
        </p>
      </div>

      <dl className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {details.map((detail) => (
          <div key={detail.label}>
            <dt className="text-xs font-medium text-text-muted">{detail.label}</dt>
            <dd className="mt-1.5 text-sm font-medium text-text-secondary">{detail.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-7 flex flex-col-reverse justify-between gap-3 border-t border-border-subtle pt-5 sm:flex-row">
        <button type="button" onClick={onDelete} className="inline-flex items-center justify-center gap-2 rounded-lg border border-danger/30 px-4 py-2 text-sm font-medium text-danger hover:bg-danger-light">
          <TrashIcon size={16} /> Delete issue
        </button>
        <button type="button" onClick={onEdit} className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover">
          <PencilSimpleIcon size={16} /> Edit issue
        </button>
      </div>
    </div>
  );
};

export default IssueDetails;
