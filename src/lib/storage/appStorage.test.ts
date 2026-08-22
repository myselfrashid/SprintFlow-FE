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
});
