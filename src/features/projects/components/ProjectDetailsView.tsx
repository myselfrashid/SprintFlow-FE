"use client";

import { ArrowLeftIcon, CheckCircleIcon, ClockIcon, ListBulletsIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useMemo } from "react";

import { seedUsers } from "@/src/constants/seedData";
import { selectIssues } from "@/src/features/issues/store/selectors";
import { priorityClassNames, priorityLabels, statusClassNames, statusLabels } from "@/src/features/issues/utils/issueDisplay";
import { selectProjectById } from "@/src/features/projects/store/selectors";
import { useAppSelector } from "@/src/store/hooks";

interface ProjectDetailsViewProps {
  projectId: string;
}

const ProjectDetailsView = ({ projectId }: ProjectDetailsViewProps) => {
  const project = useAppSelector((state) => selectProjectById(state, projectId));
  const allIssues = useAppSelector(selectIssues);
  const issues = useMemo(
    () => allIssues.filter((issue) => issue.projectId === projectId),
    [allIssues, projectId],
  );

  if (!project) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-border bg-surface px-6 py-14 text-center">
        <h1 className="font-dm-sans text-xl font-semibold text-text-primary">Project not found</h1>
        <p className="mt-2 text-sm text-text-subtle">
          This project may have been removed or is no longer available.
        </p>
        <Link href="/projects" className="mt-5 inline-flex text-sm font-medium text-primary">
          Return to projects
        </Link>
      </div>
    );
  }

  const completed = issues.filter((issue) => issue.status === "DONE").length;
  const inProgress = issues.filter((issue) => issue.status === "IN_PROGRESS").length;
  const progress = issues.length ? Math.round((completed / issues.length) * 100) : 0;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-text-subtle hover:text-primary"
      >
        <ArrowLeftIcon size={15} />
        Projects
      </Link>

      <section className="rounded-xl border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <span
              className="mt-1 h-12 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: project.color }}
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-dm-sans text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
                  {project.name}
                </h1>
                <span className="rounded-md bg-surface-muted px-2 py-1 text-xs font-semibold text-text-subtle">
                  {project.key}
                </span>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-text-subtle">
                {project.description || "No project description yet."}
              </p>
            </div>
          </div>
          <div className="min-w-48">
            <div className="flex justify-between text-xs">
              <span className="text-text-muted">Overall progress</span>
              <span className="font-semibold text-text-primary">{progress}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-muted">
              <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total issues", value: issues.length, icon: ListBulletsIcon, color: "text-primary bg-primary-light" },
          { label: "In progress", value: inProgress, icon: ClockIcon, color: "text-status-progress bg-status-progress-bg" },
          { label: "Completed", value: completed, icon: CheckCircleIcon, color: "text-status-done bg-status-done-bg" },
        ].map(({ label, value, icon: Icon, color }) => (
          <article key={label} className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5">
            <span className={`rounded-lg p-2.5 ${color}`}><Icon size={21} weight="duotone" /></span>
            <div>
              <p className="text-xs font-medium text-text-muted">{label}</p>
              <p className="mt-1 font-dm-sans text-2xl font-semibold text-text-primary">{value}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-dm-sans text-base font-semibold text-text-primary">Project issues</h2>
            <p className="mt-1 text-sm text-text-subtle">Work currently tracked for this project</p>
          </div>
          <Link href="/issues" className="text-sm font-medium text-primary hover:text-primary-hover">View all issues</Link>
        </div>

        {issues.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-surface-muted text-xs uppercase tracking-wide text-text-muted">
                <tr><th className="px-5 py-3 font-semibold">Issue</th><th className="px-4 py-3 font-semibold">Status</th><th className="px-4 py-3 font-semibold">Priority</th><th className="px-5 py-3 font-semibold">Assignee</th></tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {issues.map((issue) => {
                  const assignee = seedUsers.find((user) => user.id === issue.assigneeId);
                  return (
                    <tr key={issue.id} className="hover:bg-surface-hover">
                      <td className="px-5 py-3.5"><span className="mr-3 text-xs font-medium text-text-muted">{project.key}-{issue.issueNumber}</span><span className="font-medium text-text-primary">{issue.title}</span></td>
                      <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClassNames[issue.status]}`}>{statusLabels[issue.status]}</span></td>
                      <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${priorityClassNames[issue.priority]}`}>{priorityLabels[issue.priority]}</span></td>
                      <td className="px-5 py-3.5 text-text-secondary">{assignee?.name ?? "Unassigned"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-12 text-center text-sm text-text-muted">No issues belong to this project yet.</div>
        )}
      </section>
    </div>
  );
};

export default ProjectDetailsView;
