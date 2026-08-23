import { createSelector } from "@reduxjs/toolkit";

import { CURRENT_USER_ID } from "@/src/constants/seedData";
import type { RootState } from "@/src/store/store";
import type { IssueStatus } from "@/src/types/issue";

const STATUS_ORDER: IssueStatus[] = [
  "BACKLOG",
  "TODO",
  "IN_PROGRESS",
  "REVIEW",
  "DONE",
];

export const selectIssues = (state: RootState) => state.issues.items;

export const selectIssueById = (state: RootState, issueId: string) =>
  state.issues.items.find((issue) => issue.id === issueId);

export const selectIssuesByProjectId = (state: RootState, projectId: string) =>
  state.issues.items.filter((issue) => issue.projectId === projectId);

export const selectIssueSummary = createSelector([selectIssues], (issues) => ({
  total: issues.length,
  inProgress: issues.filter((issue) => issue.status === "IN_PROGRESS").length,
  highPriority: issues.filter(
    (issue) => issue.priority === "HIGH" || issue.priority === "URGENT",
  ).length,
  completed: issues.filter((issue) => issue.status === "DONE").length,
}));

export const selectIssueStatusDistribution = createSelector([selectIssues], (issues) =>
  STATUS_ORDER.map((status) => ({
    status,
    count: issues.filter((issue) => issue.status === status).length,
  })),
);

export const selectMyFocusIssues = createSelector([selectIssues], (issues) =>
  issues
    .filter(
      (issue) =>
        (issue.assigneeId === CURRENT_USER_ID && issue.status === "IN_PROGRESS") ||
        issue.priority === "URGENT",
    )
    .sort((first, second) => second.updatedAt.localeCompare(first.updatedAt))
    .slice(0, 5),
);
