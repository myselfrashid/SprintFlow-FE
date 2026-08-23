"use client";

import { ArrowRightIcon } from "@phosphor-icons/react";
import Link from "next/link";

import { selectProjectsWithProgress } from "@/src/features/projects/store/selectors";
import { useAppSelector } from "@/src/store/hooks";

const ProjectOverview = () => {
  const projects = useAppSelector(selectProjectsWithProgress);

  return (
    <section className="rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-6">
        <div>
          <h2 className="font-dm-sans text-base font-semibold text-text-primary">
            Project overview
          </h2>
          <p className="mt-1 text-sm text-text-subtle">Progress across active projects</p>
        </div>
        <Link
          href="/projects"
          className="hidden items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover sm:flex"
        >
          View all
          <ArrowRightIcon size={15} />
        </Link>
      </div>

      <div className="divide-y divide-border-subtle">
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="group block px-5 py-4 transition-colors hover:bg-surface-hover sm:px-6"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-9 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: project.color }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-text-primary group-hover:text-primary">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {project.completedIssues} of {project.issueCount} issues completed
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">{project.progress}%</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-[width]"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ProjectOverview;
