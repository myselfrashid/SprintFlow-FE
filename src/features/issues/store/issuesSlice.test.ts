import { describe, expect, it } from "vitest";

import issuesReducer, { createIssue, updateIssue } from "./issuesSlice";

describe("issues reducer", () => {
  it("allocates the next issue number when an issue moves projects", () => {
    const state = issuesReducer(
      undefined,
      updateIssue({ id: "issue-ec-101", changes: { projectId: "recruitment-platform" } }),
    );
    const movedIssue = state.items.find((issue) => issue.id === "issue-ec-101");

    expect(movedIssue).toMatchObject({
      projectId: "recruitment-platform",
      issueNumber: 206,
    });
  });

  it("keeps the issue number when the project does not change", () => {
    const state = issuesReducer(
      undefined,
      updateIssue({ id: "issue-ec-101", changes: { title: "Updated title" } }),
    );

    expect(state.items.find((issue) => issue.id === "issue-ec-101")?.issueNumber).toBe(101);
  });

  it("normalizes issue due dates at the store boundary", () => {
    const state = issuesReducer(
      undefined,
      createIssue({
        title: "UTC due date",
        description: "",
        status: "TODO",
        priority: "MEDIUM",
        projectId: "e-commerce-platform",
        dueDate: "2026-09-15",
      }),
    );

    expect(state.items.at(-1)?.dueDate).toBe("2026-09-15T00:00:00.000Z");
  });
});
