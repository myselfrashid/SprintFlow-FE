"use client";

import { useDraggable } from "@dnd-kit/core";
import { FlagIcon } from "@phosphor-icons/react";

import { priorityClassNames, priorityLabels } from "@/src/features/issues/utils/issueDisplay";
import type { Issue } from "@/src/types/issue";
import type { Project } from "@/src/types/project";
import type { User } from "@/src/types/user";

interface IssueCardContentProps {
  issue: Issue;
  project?: Project;
  assignee?: User;
  isDragging?: boolean;
}

export const IssueCardContent = ({ issue, project, assignee, isDragging = false }: IssueCardContentProps) => (
  <article className={`rounded-lg border border-border bg-surface p-3.5 shadow-sm ${isDragging ? "rotate-2 border-primary-muted shadow-lg" : "hover:border-border-strong"}`}>
    <div className="flex items-center justify-between gap-3">
      <span className="text-[11px] font-semibold text-text-muted">{project?.key ?? "--"}-{issue.issueNumber}</span>
      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${priorityClassNames[issue.priority]}`}>
        <FlagIcon size={10} weight="fill" />{priorityLabels[issue.priority]}
      </span>
    </div>
    <h3 className="mt-2 text-sm font-medium leading-5 text-text-primary">{issue.title}</h3>
    <div className="mt-3 flex items-center justify-between gap-3">
      <span className="truncate text-xs text-text-muted">{project?.name ?? "Unknown project"}</span>
      {assignee ? (
        <span title={assignee.name} className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-avatar-purple text-[9px] font-semibold text-white">{assignee.initials}</span>
      ) : (
        <span className="h-6 w-6 shrink-0 rounded-full border border-dashed border-border-strong" title="Unassigned" />
      )}
    </div>
  </article>
);

const IssueCard = (props: IssueCardContentProps) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: props.issue.id });
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`touch-none cursor-grab outline-none focus-visible:ring-2 focus-visible:ring-primary ${isDragging ? "z-10 opacity-30" : ""}`}
    >
      <IssueCardContent {...props} />
    </div>
  );
};

export default IssueCard;
