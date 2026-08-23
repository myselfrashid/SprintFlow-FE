import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "@/src/store/store";

export const selectProjects = (state: RootState) => state.projects.items;

export const selectProjectById = (state: RootState, projectId: string) =>
  state.projects.items.find((project) => project.id === projectId);

export const selectProjectsWithProgress = createSelector(
  [selectProjects, (state: RootState) => state.issues.items],
  (projects, issues) =>
    projects.map((project) => {
      const projectIssues = issues.filter((issue) => issue.projectId === project.id);
      const completedIssues = projectIssues.filter((issue) => issue.status === "DONE").length;
      const progress = projectIssues.length
        ? Math.round((completedIssues / projectIssues.length) * 100)
        : 0;

      return {
        ...project,
        issueCount: projectIssues.length,
        completedIssues,
        progress,
      };
    }),
);
