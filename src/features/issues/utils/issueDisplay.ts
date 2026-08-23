import type { IssuePriority, IssueStatus } from "@/src/types/issue";

import { normalizeUtcISOString } from "@/src/helpers/utcDate";

export const issueStatuses: IssueStatus[] = [
  "BACKLOG",
  "TODO",
  "IN_PROGRESS",
  "REVIEW",
  "DONE",
];

export const issuePriorities: IssuePriority[] = ["LOW", "MEDIUM", "HIGH", "URGENT"];

export const statusLabels: Record<IssueStatus, string> = {
  BACKLOG: "Backlog",
  TODO: "Todo",
  IN_PROGRESS: "In Progress",
  REVIEW: "Review",
  DONE: "Done",
};

export const priorityLabels: Record<IssuePriority, string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
  URGENT: "Urgent",
};

export const statusClassNames: Record<IssueStatus, string> = {
  BACKLOG: "bg-status-backlog-bg text-slate-600",
  TODO: "bg-status-todo-bg text-status-todo",
  IN_PROGRESS: "bg-status-progress-bg text-amber-700",
  REVIEW: "bg-status-review-bg text-status-review",
  DONE: "bg-status-done-bg text-green-700",
};

export const priorityClassNames: Record<IssuePriority, string> = {
  LOW: "bg-status-done-bg text-green-700",
  MEDIUM: "bg-status-progress-bg text-amber-700",
  HIGH: "bg-orange-50 text-priority-high",
  URGENT: "bg-danger-light text-priority-urgent",
};

const formatDate = (date: string | undefined, timeZone?: string) => {
  if (!date) return "Not set";

  const utcDate = normalizeUtcISOString(date);
  if (!utcDate) return "Invalid date";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    ...(timeZone ? { timeZone } : {}),
  }).format(new Date(utcDate));
};

export const formatDueDate = (date?: string) => formatDate(date, "UTC");

export const formatTimestampDate = (date?: string, timeZone?: string) =>
  formatDate(date, timeZone);
