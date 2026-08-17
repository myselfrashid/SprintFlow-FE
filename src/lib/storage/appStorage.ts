import type { IssuesState } from "@/src/features/issues/store/issuesSlice";
import type { ProjectsState } from "@/src/features/projects/store/projectsSlice";

const STORAGE_KEY = "sprintflow-state";
const STORAGE_VERSION = 1;

export interface PersistedAppState {
  version: number;
  issues: IssuesState;
  projects: ProjectsState;
}

const isPersistedAppState = (value: unknown): value is PersistedAppState => {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<PersistedAppState>;

  return (
    candidate.version === STORAGE_VERSION &&
    Array.isArray(candidate.issues?.items) &&
    Array.isArray(candidate.projects?.items)
  );
};

export const loadAppState = (): PersistedAppState | undefined => {
  if (typeof window === "undefined") return undefined;

  try {
    const serializedState = window.localStorage.getItem(STORAGE_KEY);
    if (!serializedState) return undefined;

    const state: unknown = JSON.parse(serializedState);
    return isPersistedAppState(state) ? state : undefined;
  } catch {
    return undefined;
  }
};

export const saveAppState = (state: Omit<PersistedAppState, "version">) => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...state, version: STORAGE_VERSION }),
    );
  } catch {
    // Persistence should never prevent the local application from working.
  }
};
