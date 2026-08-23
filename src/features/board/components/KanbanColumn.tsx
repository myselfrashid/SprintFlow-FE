"use client";

import { useDroppable } from "@dnd-kit/core";

import { seedUsers } from "@/src/constants/seedData";
import { statusLabels } from "@/src/features/issues/utils/issueDisplay";
import type { Issue, IssueStatus } from "@/src/types/issue";
import type { Project } from "@/src/types/project";

import IssueCard from "./IssueCard";

interface KanbanColumnProps {
  status: IssueStatus;
  issues: Issue[];
  projects: Project[];
}

const statusDotClassNames: Record<IssueStatus, string> = {
  BACKLOG: "bg-status-backlog",
  TODO: "bg-status-todo",
  IN_PROGRESS: "bg-status-progress",
  REVIEW: "bg-status-review",
  DONE: "bg-status-done",
};

const KanbanColumn = ({ status, issues, projects }: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <section
      ref={setNodeRef}
      className={`flex w-[290px] shrink-0 flex-col rounded-xl border bg-surface-muted/70 p-3 transition-colors ${
        isOver ? "border-primary bg-primary-light/60" : "border-border"
      }`}
    >
      <div className="flex items-center justify-between px-1 py-1">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${statusDotClassNames[status]}`} />
          <h2 className="text-sm font-semibold text-text-primary">{statusLabels[status]}</h2>
        </div>
        <span className="rounded-full bg-surface px-2 py-0.5 text-xs font-semibold text-text-muted">{issues.length}</span>
      </div>

      <div className="mt-3 space-y-2.5">
        {issues.map((issue) => (
          <IssueCard
            key={issue.id}
            issue={issue}
            project={projects.find((project) => project.id === issue.projectId)}
            assignee={seedUsers.find((user) => user.id === issue.assigneeId)}
          />
        ))}
        {!issues.length && (
          <div className="rounded-lg border border-dashed border-border-strong px-4 py-8 text-center text-xs text-text-muted">
            Drop an issue here
          </div>
        )}
      </div>
    </section>
  );
};

export default KanbanColumn;
