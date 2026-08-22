"use client";

import { useState, type FormEvent } from "react";

import { issuePriorities, issueStatuses, priorityLabels, statusLabels } from "@/src/features/issues/utils/issueDisplay";
import { dateInputToUtcISOString, utcISOStringToDateInput } from "@/src/helpers/utcDate";
import type { CreateIssueInput, Issue } from "@/src/types/issue";
import type { Project } from "@/src/types/project";
import type { User } from "@/src/types/user";

interface IssueFormProps {
  issue?: Issue;
  projects: Project[];
  users: User[];
  onSubmit: (values: CreateIssueInput) => void;
  onCancel: () => void;
}

const IssueForm = ({ issue, projects, users, onSubmit, onCancel }: IssueFormProps) => {
  const [title, setTitle] = useState(issue?.title ?? "");
  const [description, setDescription] = useState(issue?.description ?? "");
  const [projectId, setProjectId] = useState(issue?.projectId ?? projects[0]?.id ?? "");
  const [status, setStatus] = useState<CreateIssueInput["status"]>(issue?.status ?? "TODO");
  const [priority, setPriority] = useState<CreateIssueInput["priority"]>(
    issue?.priority ?? "MEDIUM",
  );
  const [assigneeId, setAssigneeId] = useState(issue?.assigneeId ?? "");
  const [dueDate, setDueDate] = useState(utcISOStringToDateInput(issue?.dueDate));
  const [error, setError] = useState("");

  const inputClassName =
    "mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-primary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary-light";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("Issue title is required.");
      return;
    }

    if (!projectId) {
      setError("Choose a project for this issue.");
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      projectId,
      status,
      priority,
      assigneeId: assigneeId || undefined,
      dueDate: dueDate ? dateInputToUtcISOString(dueDate) : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
      <label className="block text-sm font-medium text-text-secondary">
        Title
        <input
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (error) setError("");
          }}
          className={inputClassName}
          placeholder="What needs to be done?"
          autoFocus
        />
      </label>

      <label className="block text-sm font-medium text-text-secondary">
        Description
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={`${inputClassName} min-h-28 resize-y`}
          placeholder="Add useful context, expected behavior, or acceptance notes."
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-text-secondary">
          Project
          <select value={projectId} onChange={(event) => setProjectId(event.target.value)} className={inputClassName}>
            {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-text-secondary">
          Assignee
          <select value={assigneeId} onChange={(event) => setAssigneeId(event.target.value)} className={inputClassName}>
            <option value="">Unassigned</option>
            {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-text-secondary">
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value as CreateIssueInput["status"])} className={inputClassName}>
            {issueStatuses.map((option) => <option key={option} value={option}>{statusLabels[option]}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-text-secondary">
          Priority
          <select value={priority} onChange={(event) => setPriority(event.target.value as CreateIssueInput["priority"])} className={inputClassName}>
            {issuePriorities.map((option) => <option key={option} value={option}>{priorityLabels[option]}</option>)}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-text-secondary sm:max-w-[calc(50%-0.5rem)]">
        Due date
        <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} className={inputClassName} />
      </label>

      {error && <p role="alert" className="text-sm text-danger">{error}</p>}

      <div className="flex justify-end gap-3 border-t border-border-subtle pt-5">
        <button type="button" onClick={onCancel} className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-muted">
          Cancel
        </button>
        <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover">
          {issue ? "Save changes" : "Create issue"}
        </button>
      </div>
    </form>
  );
};

export default IssueForm;
