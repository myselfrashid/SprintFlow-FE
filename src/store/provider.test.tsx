import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it } from "vitest";

import { seedIssues, seedProjects } from "@/src/constants/seedData";
import { useAppSelector } from "@/src/store/hooks";

import StoreProvider from "./provider";

const IssueCount = () => {
  const issueCount = useAppSelector((state) => state.issues.items.length);
  return <p>Stored issues: {issueCount}</p>;
};

describe("StoreProvider hydration", () => {
  beforeEach(() => window.localStorage.clear());

  it("renders a neutral loading state during server rendering", () => {
    const html = renderToString(
      <StoreProvider>
        <IssueCount />
      </StoreProvider>,
    );

    expect(html).toContain("Loading saved workspace");
    expect(html).not.toContain("Stored issues");
  });

  it("restores persisted state before showing application content", async () => {
    window.localStorage.setItem(
      "sprintflow-state",
      JSON.stringify({
        version: 2,
        issues: { items: [seedIssues[0]] },
        projects: { items: seedProjects },
      }),
    );

    render(
      <StoreProvider>
        <IssueCount />
      </StoreProvider>,
    );

    expect(await screen.findByText("Stored issues: 1")).toBeInTheDocument();
    expect(screen.queryByText(`Stored issues: ${seedIssues.length}`)).not.toBeInTheDocument();
  });

  it("writes migrated version-one state back to localStorage", async () => {
    window.localStorage.setItem(
      "sprintflow-state",
      JSON.stringify({
        version: 1,
        issues: { items: [{ ...seedIssues[0], dueDate: "2026-08-21" }] },
        projects: { items: seedProjects },
      }),
    );

    render(
      <StoreProvider>
        <IssueCount />
      </StoreProvider>,
    );

    expect(await screen.findByText("Stored issues: 1")).toBeInTheDocument();

    const persistedState = JSON.parse(
      window.localStorage.getItem("sprintflow-state") ?? "{}",
    ) as { version?: number; issues?: { items?: Array<{ dueDate?: string }> } };

    expect(persistedState.version).toBe(2);
    expect(persistedState.issues?.items?.[0].dueDate).toBe(
      "2026-08-21T00:00:00.000Z",
    );
  });
});
