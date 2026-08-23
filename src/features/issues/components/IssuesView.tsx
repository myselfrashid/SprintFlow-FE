"use client";

import { FunnelIcon, MagnifyingGlassIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";

import Modal from "@/src/components/ui/Modal";
import Toast from "@/src/components/ui/Toast";
import { seedUsers } from "@/src/constants/seedData";
import { createIssue, deleteIssue, updateIssue } from "@/src/features/issues/store/issuesSlice";
import { selectIssues } from "@/src/features/issues/store/selectors";
import { issuePriorities, issueStatuses, priorityLabels, statusLabels } from "@/src/features/issues/utils/issueDisplay";
import {
  clearIssueFilters,
  DEFAULT_SEARCH_SHORTCUT,
  getBrowserPlatform,
  getIssueAssigneeSnapshot,
  getIssuePrioritySnapshot,
  getIssueProjectSnapshot,
  getIssueSearchSnapshot,
  getSearchShortcut,
  getIssueStatusSnapshot,
  getServerIssueFilterSnapshot,
  getServerIssueSearchSnapshot,
  ISSUE_SEARCH_INPUT_ID,
  setIssueFilter,
  setIssueSearchQuery,
  subscribeToIssueFilters,
} from "@/src/features/issues/utils/issueSearch";
import { selectProjects } from "@/src/features/projects/store/selectors";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import type { CreateIssueInput, IssuePriority, IssueStatus } from "@/src/types/issue";

import IssueDetails from "./IssueDetails";
import IssueForm from "./IssueForm";
import IssueTable from "./IssueTable";

type FilterValue<T extends string> = T | "ALL";

const IssuesView = () => {
  const dispatch = useAppDispatch();
  const issues = useAppSelector(selectIssues);
  const projects = useAppSelector(selectProjects);
  const query = useSyncExternalStore(
    subscribeToIssueFilters,
    getIssueSearchSnapshot,
    getServerIssueSearchSnapshot,
  );
  const statusParam = useSyncExternalStore(
    subscribeToIssueFilters,
    getIssueStatusSnapshot,
    getServerIssueFilterSnapshot,
  );
  const priorityParam = useSyncExternalStore(
    subscribeToIssueFilters,
    getIssuePrioritySnapshot,
    getServerIssueFilterSnapshot,
  );
  const projectParam = useSyncExternalStore(
    subscribeToIssueFilters,
    getIssueProjectSnapshot,
    getServerIssueFilterSnapshot,
  );
  const assigneeParam = useSyncExternalStore(
    subscribeToIssueFilters,
    getIssueAssigneeSnapshot,
    getServerIssueFilterSnapshot,
  );
  const [searchShortcut, setSearchShortcut] = useState(DEFAULT_SEARCH_SHORTCUT);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [editingIssueId, setEditingIssueId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [toast, setToast] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const closeToast = useCallback(() => setToast(""), []);

  const status: FilterValue<IssueStatus> = issueStatuses.includes(
    statusParam as IssueStatus,
  )
    ? (statusParam as IssueStatus)
    : "ALL";
  const priority: FilterValue<IssuePriority> = issuePriorities.includes(
    priorityParam as IssuePriority,
  )
    ? (priorityParam as IssuePriority)
    : "ALL";
  const projectId = projects.some((project) => project.id === projectParam)
    ? projectParam
    : "ALL";
  const assigneeId = seedUsers.some((user) => user.id === assigneeParam)
    ? assigneeParam
    : "ALL";

  useEffect(() => {
    const platformTimer = window.setTimeout(() => {
      setSearchShortcut(getSearchShortcut(getBrowserPlatform()));
    }, 0);

    return () => window.clearTimeout(platformTimer);
  }, []);

  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      if (
        event.repeat ||
        (!event.ctrlKey && !event.metaKey) ||
        event.key.toLowerCase() !== "k"
      ) {
        return;
      }

      event.preventDefault();
      searchInputRef.current?.focus();
      searchInputRef.current?.select();
    };

    window.addEventListener("keydown", handleSearchShortcut);
    return () => window.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  const filteredIssues = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return issues.filter((issue) =>
      (!normalizedQuery || issue.title.toLowerCase().includes(normalizedQuery)) &&
      (status === "ALL" || issue.status === status) &&
      (priority === "ALL" || issue.priority === priority) &&
      (projectId === "ALL" || issue.projectId === projectId) &&
      (assigneeId === "ALL" || issue.assigneeId === assigneeId)
    );
  }, [assigneeId, issues, priority, projectId, query, status]);

  const selectedIssue = issues.find((issue) => issue.id === selectedIssueId);
  const editingIssue = issues.find((issue) => issue.id === editingIssueId);
  const hasFilters = Boolean(query || status !== "ALL" || priority !== "ALL" || projectId !== "ALL" || assigneeId !== "ALL");
  const selectClassName = "rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-secondary outline-none focus:border-primary";

  const clearFilters = () => {
    clearIssueFilters();
  };

  const handleFormSubmit = (values: CreateIssueInput) => {
    if (editingIssue) {
      dispatch(updateIssue({ id: editingIssue.id, changes: values }));
      setEditingIssueId(null);
      setToast("Issue updated successfully.");
    } else {
      dispatch(createIssue(values));
      setIsCreating(false);
      setToast("Issue created successfully.");
    }
  };

  const handleDelete = (issueId: string) => {
    if (!window.confirm("Delete this issue? This action cannot be undone.")) return;
    dispatch(deleteIssue(issueId));
    setSelectedIssueId(null);
    setToast("Issue deleted.");
  };

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm font-medium text-primary">Workspace</p><h1 className="mt-1 font-dm-sans text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">Issues</h1><p className="mt-1 text-sm text-text-subtle">Search, filter, and manage work across every project.</p></div>
        <button type="button" onClick={() => setIsCreating(true)} disabled={!projects.length} className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"><PlusIcon size={17} weight="bold" />New issue</button>
      </div>

      <section className="mt-6 overflow-hidden rounded-xl border border-border bg-surface">
        <div className="border-b border-border p-4 sm:p-5">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
            <label className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-light">
              <MagnifyingGlassIcon size={17} className="shrink-0 text-text-muted" />
              <input ref={searchInputRef} id={ISSUE_SEARCH_INPUT_ID} aria-label="Search issues by title" aria-keyshortcuts={searchShortcut.ariaKeyShortcuts} title={`Search issues (${searchShortcut.label})`} value={query} onChange={(event) => setIssueSearchQuery(event.target.value)} placeholder="Search issue titles..." className="min-w-0 flex-1 bg-transparent text-sm text-text-primary outline-none placeholder:text-text-muted" />
              <kbd aria-hidden="true" className="hidden rounded border border-border bg-surface-muted px-1.5 py-0.5 text-[10px] text-text-subtle sm:inline-block">{searchShortcut.label}</kbd>
              {query && <button type="button" onClick={() => setIssueSearchQuery("")} aria-label="Clear search"><XIcon size={15} className="text-text-muted" /></button>}
            </label>
            <div className="flex flex-wrap gap-2">
              <span className="hidden items-center text-text-muted sm:flex"><FunnelIcon size={17} /></span>
              <select aria-label="Filter by status" value={status} onChange={(event) => setIssueFilter("status", event.target.value)} className={selectClassName}><option value="ALL">All statuses</option>{issueStatuses.map((item) => <option key={item} value={item}>{statusLabels[item]}</option>)}</select>
              <select aria-label="Filter by priority" value={priority} onChange={(event) => setIssueFilter("priority", event.target.value)} className={selectClassName}><option value="ALL">All priorities</option>{issuePriorities.map((item) => <option key={item} value={item}>{priorityLabels[item]}</option>)}</select>
              <select aria-label="Filter by project" value={projectId} onChange={(event) => setIssueFilter("project", event.target.value)} className={selectClassName}><option value="ALL">All projects</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select>
              <select aria-label="Filter by assignee" value={assigneeId} onChange={(event) => setIssueFilter("assignee", event.target.value)} className={selectClassName}><option value="ALL">All assignees</option>{seedUsers.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}</select>
              {hasFilters && <button type="button" onClick={clearFilters} className="rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-primary-light">Clear</button>}
            </div>
          </div>
          <p className="mt-3 text-xs text-text-muted">Showing {filteredIssues.length} of {issues.length} issues</p>
        </div>

        {filteredIssues.length ? <IssueTable issues={filteredIssues} projects={projects} onSelect={setSelectedIssueId} /> : (
          <div className="px-6 py-16 text-center"><MagnifyingGlassIcon size={32} className="mx-auto text-text-muted" /><h2 className="mt-3 font-dm-sans text-lg font-semibold text-text-primary">No issues found</h2><p className="mt-1 text-sm text-text-subtle">Try changing your search or clearing a filter.</p>{hasFilters && <button type="button" onClick={clearFilters} className="mt-4 text-sm font-medium text-primary">Clear all filters</button>}</div>
        )}
      </section>

      {selectedIssue && (
        <Modal title="Issue details" onClose={() => setSelectedIssueId(null)}>
          <IssueDetails issue={selectedIssue} project={projects.find((item) => item.id === selectedIssue.projectId)} assignee={seedUsers.find((user) => user.id === selectedIssue.assigneeId)} onEdit={() => { setSelectedIssueId(null); setEditingIssueId(selectedIssue.id); }} onDelete={() => handleDelete(selectedIssue.id)} />
        </Modal>
      )}
      {(isCreating || editingIssue) && (
        <Modal title={editingIssue ? "Edit issue" : "Create issue"} description={editingIssue ? "Update issue details and ownership." : "Add a new piece of work to a project."} onClose={() => { setIsCreating(false); setEditingIssueId(null); }}>
          <IssueForm issue={editingIssue} projects={projects} users={seedUsers} onSubmit={handleFormSubmit} onCancel={() => { setIsCreating(false); setEditingIssueId(null); }} />
        </Modal>
      )}
      {toast && <Toast message={toast} onClose={closeToast} />}
    </div>
  );
};

export default IssuesView;
