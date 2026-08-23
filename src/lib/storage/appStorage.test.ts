import { describe, expect, it } from "vitest";

import { seedIssues, seedProjects } from "@/src/constants/seedData";

import { parsePersistedAppState } from "./appStorage";

describe("persisted app state", () => {
  it("migrates version-one date-only due dates to UTC ISO strings", () => {
    const state = parsePersistedAppState({
      version: 1,
      issues: {
        items: [{ ...seedIssues[0], dueDate: "2026-08-21" }],
      },
      projects: { items: seedProjects },
    });

    expect(state?.version).toBe(2);
    expect(state?.issues.items[0].dueDate).toBe("2026-08-21T00:00:00.000Z");
  });

  it("rejects malformed entities instead of trusting array contents", () => {
    expect(
      parsePersistedAppState({
        version: 2,
        issues: { items: [{ ...seedIssues[0], title: undefined }] },
        projects: { items: seedProjects },
      }),
    ).toBeUndefined();
  });

  it("rejects unsupported enum values", () => {
    expect(
      parsePersistedAppState({
        version: 2,
        issues: { items: [{ ...seedIssues[0], status: "CANCELLED" }] },
        projects: { items: seedProjects },
      }),
    ).toBeUndefined();
  });

  it("repairs duplicate project keys, IDs, issue IDs, and issue numbers", () => {
    const state = parsePersistedAppState({
      version: 1,
      projects: {
        items: [
          seedProjects[0],
          { ...seedProjects[1], id: seedProjects[0].id, key: seedProjects[0].key },
        ],
      },
      issues: {
        items: [
          seedIssues[0],
          {
            ...seedIssues[1],
            id: seedIssues[0].id,
            projectId: seedIssues[0].projectId,
            issueNumber: seedIssues[0].issueNumber,
          },
        ],
      },
    });

    expect(state?.projects.items.map((project) => project.id)).toEqual([
      "e-commerce-platform",
      "e-commerce-platform-2",
    ]);
    expect(state?.projects.items.map((project) => project.key)).toEqual(["EC", "EC2"]);
    expect(state?.issues.items.map((issue) => issue.id)).toEqual([
      "issue-ec-101",
      "issue-ec-101-2",
    ]);
    expect(state?.issues.items.map((issue) => issue.issueNumber)).toEqual([101, 102]);
  });
});
