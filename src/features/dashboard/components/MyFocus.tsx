"use client";

import Link from "next/link";

import { seedUsers } from "@/src/constants/seedData";
import { selectMyFocusIssues } from "@/src/features/issues/store/selectors";
import { selectProjects } from "@/src/features/projects/store/selectors";
import { useAppSelector } from "@/src/store/hooks";
import type { IssuePriority } from "@/src/types/issue";

const priorityClassNames: Record<IssuePriority, string> = {
  LOW: "bg-status-done-bg text-priority-low",
  MEDIUM: "bg-status-progress-bg text-priority-medium",
  HIGH: "bg-orange-50 text-priority-high",
  URGENT: "bg-danger-light text-priority-urgent",
};

const MyFocus = () => {
  const issues = useAppSelector(selectMyFocusIssues);
  const projects = useAppSelector(selectProjects);

  return (
    <section className="rounded-xl border border-border bg-surface">
      <div className="border-b border-border-subtle px-5 py-4 sm:px-6">
        <h2 className="font-dm-sans text-base font-semibold text-text-primary">My Focus</h2>
        <p className="mt-1 text-sm text-text-subtle">In-progress and urgent work</p>
      </div>

      {issues.length ? (
        <ul className="divide-y divide-border-subtle">
          {issues.map((issue) => {
            const project = projects.find((item) => item.id === issue.projectId);
            const assignee = seedUsers.find((user) => user.id === issue.assigneeId);

            return (
              <li key={issue.id} className="px-5 py-4 sm:px-6">
                <Link href="/issues" className="group block">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-text-muted">
                        {project?.key}-{issue.issueNumber}
                      </p>
                      <h3 className="mt-1 truncate text-sm font-medium text-text-primary group-hover:text-primary">
                        {issue.title}
                      </h3>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-semibold ${priorityClassNames[issue.priority]}`}
                    >
                      {issue.priority}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="truncate text-xs text-text-subtle">{project?.name}</span>
                    {assignee && (
                      <span
                        title={assignee.name}
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-avatar-purple text-[9px] font-semibold text-white"
                      >
                        {assignee.initials}
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="px-6 py-10 text-center text-sm text-text-muted">
          You have no focused issues right now.
        </p>
      )}
    </section>
  );
};

export default MyFocus;
