import type { IssuesState } from "@/src/features/issues/store/issuesSlice";
import type { ProjectsState } from "@/src/features/projects/store/projectsSlice";
import { dateInputToUtcISOString, normalizeUtcISOString } from "@/src/helpers/utcDate";
import type { Issue, IssuePriority, IssueStatus } from "@/src/types/issue";
import type { Project } from "@/src/types/project";

const STORAGE_KEY = "sprintflow-state";
const STORAGE_VERSION = 2;
const ISSUE_STATUSES = new Set<IssueStatus>([
  "BACKLOG",
  "TODO",
  "IN_PROGRESS",
  "REVIEW",
  "DONE",
]);
const ISSUE_PRIORITIES = new Set<IssuePriority>(["LOW", "MEDIUM", "HIGH", "URGENT"]);

export interface PersistedAppState {
  version: number;
  issues: IssuesState;
  projects: ProjectsState;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === "object";

const isString = (value: unknown): value is string => typeof value === "string";

const parseProject = (value: unknown): Project | undefined => {
  if (!isRecord(value)) return undefined;

  const createdAt = isString(value.createdAt)
    ? normalizeUtcISOString(value.createdAt)
    : undefined;

  if (
    !isString(value.id) ||
    !isString(value.name) ||
    !isString(value.key) ||
    !isString(value.description) ||
    !isString(value.color) ||
    !createdAt
  ) {
    return undefined;
  }

  return {
    id: value.id,
    name: value.name,
    key: value.key,
    description: value.description,
    color: value.color,
    createdAt,
  };
};

const parseIssue = (value: unknown): Issue | undefined => {
  if (!isRecord(value)) return undefined;

  const createdAt = isString(value.createdAt)
    ? normalizeUtcISOString(value.createdAt)
    : undefined;
  const updatedAt = isString(value.updatedAt)
    ? normalizeUtcISOString(value.updatedAt)
    : undefined;
  const dueDate = isString(value.dueDate)
    ? dateInputToUtcISOString(value.dueDate) ?? normalizeUtcISOString(value.dueDate)
    : undefined;

  if (
    !isString(value.id) ||
    !Number.isInteger(value.issueNumber) ||
    Number(value.issueNumber) < 1 ||
    !isString(value.title) ||
    !isString(value.description) ||
    !isString(value.status) ||
    !ISSUE_STATUSES.has(value.status as IssueStatus) ||
    !isString(value.priority) ||
    !ISSUE_PRIORITIES.has(value.priority as IssuePriority) ||
    !isString(value.projectId) ||
    (value.assigneeId !== undefined && !isString(value.assigneeId)) ||
    (value.dueDate !== undefined && !dueDate) ||
    !createdAt ||
    !updatedAt
  ) {
    return undefined;
  }

  return {
    id: value.id,
    issueNumber: value.issueNumber as number,
    title: value.title,
    description: value.description,
    status: value.status as IssueStatus,
    priority: value.priority as IssuePriority,
    projectId: value.projectId,
    assigneeId: value.assigneeId as string | undefined,
    dueDate,
    createdAt,
    updatedAt,
  };
};

export const parsePersistedAppState = (value: unknown): PersistedAppState | undefined => {
  if (!isRecord(value) || (value.version !== 1 && value.version !== STORAGE_VERSION)) {
    return undefined;
  }

  if (!isRecord(value.issues) || !Array.isArray(value.issues.items)) return undefined;
  if (!isRecord(value.projects) || !Array.isArray(value.projects.items)) return undefined;

  const issues = value.issues.items.map(parseIssue);
  const projects = value.projects.items.map(parseProject);

  if (issues.some((issue) => !issue) || projects.some((project) => !project)) {
    return undefined;
  }

  return {
    version: STORAGE_VERSION,
    issues: { items: issues as Issue[] },
    projects: { items: projects as Project[] },
  };
};

export const loadAppState = (): PersistedAppState | undefined => {
  if (typeof window === "undefined") return undefined;

  try {
    const serializedState = window.localStorage.getItem(STORAGE_KEY);
    if (!serializedState) return undefined;

    return parsePersistedAppState(JSON.parse(serializedState) as unknown);
  } catch {
    return undefined;
  }
};

export const saveAppState = (state: Omit<PersistedAppState, "version">) => {
  if (typeof window === "undefined") return;

  try {
    const persistedState = parsePersistedAppState({ ...state, version: STORAGE_VERSION });
    if (!persistedState) return;

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persistedState));
  } catch {
    // Persistence should never prevent the local application from working.
  }
};
