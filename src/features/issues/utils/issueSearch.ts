export interface SearchShortcut {
  label: string;
  ariaKeyShortcuts: string;
}

export const ISSUE_SEARCH_INPUT_ID = "issue-search";
export const ISSUE_FILTER_PARAMS = {
  search: "issues",
  status: "status",
  priority: "priority",
  project: "project",
  assignee: "assignee",
} as const;
export const DEFAULT_SEARCH_SHORTCUT: SearchShortcut = {
  label: "Ctrl + K",
  ariaKeyShortcuts: "Control+K",
};

const ISSUE_FILTERS_CHANGE_EVENT = "sprintflow:issue-filters-change";
const ALL_FILTERS_VALUE = "ALL";

export const getSearchShortcut = (platform = ""): SearchShortcut =>
  /Mac|iPhone|iPad|iPod/i.test(platform)
    ? { label: "⌘ K", ariaKeyShortcuts: "Meta+K" }
    : DEFAULT_SEARCH_SHORTCUT;

export const getBrowserPlatform = () => {
  if (typeof navigator === "undefined") return "";

  const navigatorWithUserAgentData = navigator as Navigator & {
    userAgentData?: { platform?: string };
  };

  return navigatorWithUserAgentData.userAgentData?.platform ?? navigator.platform;
};

const getIssueFilterSnapshot = (param: string, fallback = "") => {
  if (typeof window === "undefined") return "";

  return new URLSearchParams(window.location.search).get(param) ?? fallback;
};

export const getIssueSearchSnapshot = () =>
  getIssueFilterSnapshot(ISSUE_FILTER_PARAMS.search);
export const getIssueStatusSnapshot = () =>
  getIssueFilterSnapshot(ISSUE_FILTER_PARAMS.status, ALL_FILTERS_VALUE);
export const getIssuePrioritySnapshot = () =>
  getIssueFilterSnapshot(ISSUE_FILTER_PARAMS.priority, ALL_FILTERS_VALUE);
export const getIssueProjectSnapshot = () =>
  getIssueFilterSnapshot(ISSUE_FILTER_PARAMS.project, ALL_FILTERS_VALUE);
export const getIssueAssigneeSnapshot = () =>
  getIssueFilterSnapshot(ISSUE_FILTER_PARAMS.assignee, ALL_FILTERS_VALUE);

export const getServerIssueSearchSnapshot = () => "";
export const getServerIssueFilterSnapshot = () => ALL_FILTERS_VALUE;

export const subscribeToIssueFilters = (onStoreChange: () => void) => {
  window.addEventListener("popstate", onStoreChange);
  window.addEventListener(ISSUE_FILTERS_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener("popstate", onStoreChange);
    window.removeEventListener(ISSUE_FILTERS_CHANGE_EVENT, onStoreChange);
  };
};

const replaceIssueFilterParams = (updateParams: (params: URLSearchParams) => void) => {
  const url = new URL(window.location.href);
  updateParams(url.searchParams);
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(ISSUE_FILTERS_CHANGE_EVENT));
};

export const setIssueFilter = (
  filter: keyof typeof ISSUE_FILTER_PARAMS,
  value: string,
) => {
  replaceIssueFilterParams((params) => {
    const param = ISSUE_FILTER_PARAMS[filter];

    if (!value || value === ALL_FILTERS_VALUE) {
      params.delete(param);
    } else {
      params.set(param, value);
    }
  });
};

export const setIssueSearchQuery = (query: string) =>
  setIssueFilter("search", query);

export const clearIssueFilters = () => {
  replaceIssueFilterParams((params) => {
    Object.values(ISSUE_FILTER_PARAMS).forEach((param) => params.delete(param));
  });
};
