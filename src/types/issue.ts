export type IssueStatus =
  | "BACKLOG"
  | "TODO"
  | "IN_PROGRESS"
  | "REVIEW"
  | "DONE";

export type IssuePriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

export interface Issue {
  id: string;
  issueNumber: number;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  projectId: string;
  assigneeId?: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateIssueInput = Omit<
  Issue,
  "id" | "issueNumber" | "createdAt" | "updatedAt"
>;

export type UpdateIssueChanges = Partial<
  Omit<Issue, "id" | "issueNumber" | "createdAt" | "updatedAt">
>;
