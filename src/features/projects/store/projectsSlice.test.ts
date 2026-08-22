import { describe, expect, it } from "vitest";

import projectsReducer, { createProject } from "./projectsSlice";

describe("projects reducer", () => {
  it("rejects duplicate project keys regardless of case", () => {
    const initialState = projectsReducer(undefined, { type: "test/init" });
    const state = projectsReducer(
      initialState,
      createProject({
        name: "Another commerce project",
        key: "ec",
        description: "Duplicate key",
        color: "#000000",
      }),
    );

    expect(state.items).toHaveLength(initialState.items.length);
  });

  it("normalizes keys before storing a project", () => {
    const state = projectsReducer(
      undefined,
      createProject({
        name: "Platform",
        key: " new ",
        description: "A new project",
        color: "#000000",
      }),
    );

    expect(state.items.at(-1)?.key).toBe("NEW");
  });
});
