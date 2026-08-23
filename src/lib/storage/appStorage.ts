import type { IssuesState } from "@/src/features/issues/store/issuesSlice";
import type { ProjectsState } from "@/src/features/projects/store/projectsSlice";
import { normalizeProjectKey } from "@/src/features/projects/utils/projectValidation";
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

  const key = isString(value.key) ? normalizeProjectKey(value.key) : "";
  const createdAt = isString(value.createdAt)
    ? normalizeUtcISOString(value.createdAt)
    : undefined;

  if (
    !isString(value.id) ||
    !value.id.trim() ||
    !isString(value.name) ||
    !key ||
    !isString(value.description) ||
    !isString(value.color) ||
    !createdAt
  ) {
    return undefined;
  }

  return {
    id: value.id,
    name: value.name,
    key,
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
    !value.id.trim() ||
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

const createUniqueId = (id: string, usedIds: Set<string>) => {
  if (!usedIds.has(id)) {
    usedIds.add(id);
    return id;
  }

  let index = 2;
  let candidate = `${id}-${index}`;

  while (usedIds.has(candidate)) {
    index += 1;
    candidate = `${id}-${index}`;
  }

  usedIds.add(candidate);
  return candidate;
};

const createUniqueProjectKey = (key: string, usedKeys: Set<string>) => {
  if (!usedKeys.has(key)) {
    usedKeys.add(key);
    return key;
  }

  let index = 2;
  let candidate = key;

  while (usedKeys.has(candidate)) {
    const suffix = String(index);
    candidate = `${key.slice(0, Math.max(0, 5 - suffix.length))}${suffix}`;
    index += 1;
  }

  usedKeys.add(candidate);
  return candidate;
};

const repairProjectIdentities = (projects: Project[]) => {
  const usedIds = new Set<string>();
  const usedKeys = new Set<string>();

  return projects.map((project) => ({
    ...project,
    id: createUniqueId(project.id, usedIds),
    key: createUniqueProjectKey(project.key, usedKeys),
  }));
};

const repairIssueIdentities = (issues: Issue[]) => {
  const usedIds = new Set<string>();
  const usedNumbersByProject = new Map<string, Set<number>>();
  const highestNumberByProject = new Map<string, number>();

  issues.forEach((issue) => {
    highestNumberByProject.set(
      issue.projectId,
      Math.max(highestNumberByProject.get(issue.projectId) ?? 100, issue.issueNumber),
    );
  });

  return issues.map((issue) => {
    const usedNumbers = usedNumbersByProject.get(issue.projectId) ?? new Set<number>();
    let issueNumber = issue.issueNumber;

    if (usedNumbers.has(issueNumber)) {
      issueNumber = (highestNumberByProject.get(issue.projectId) ?? 100) + 1;
      while (usedNumbers.has(issueNumber)) issueNumber += 1;
      highestNumberByProject.set(issue.projectId, issueNumber);
    }

    usedNumbers.add(issueNumber);
    usedNumbersByProject.set(issue.projectId, usedNumbers);

    return {
      ...issue,
      id: createUniqueId(issue.id, usedIds),
      issueNumber,
    };
  });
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
    issues: { items: repairIssueIdentities(issues as Issue[]) },
    projects: { items: repairProjectIdentities(projects as Project[]) },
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
