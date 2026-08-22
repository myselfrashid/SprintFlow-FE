"use client";

import { ArrowRightIcon, FolderIcon, PlusIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useCallback, useState } from "react";

import Modal from "@/src/components/ui/Modal";
import Toast from "@/src/components/ui/Toast";
import { createProject } from "@/src/features/projects/store/projectsSlice";
import { selectProjectsWithProgress } from "@/src/features/projects/store/selectors";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import type { CreateProjectInput } from "@/src/types/project";

import ProjectForm from "./ProjectForm";

const ProjectsView = () => {
  const dispatch = useAppDispatch();
  const projects = useAppSelector(selectProjectsWithProgress);
  const [isCreating, setIsCreating] = useState(false);
  const [toast, setToast] = useState("");
  const closeToast = useCallback(() => setToast(""), []);

  const handleCreate = (project: CreateProjectInput) => {
    dispatch(createProject(project));
    setIsCreating(false);
    setToast("Project created successfully.");
  };

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Workspace</p>
          <h1 className="mt-1 font-dm-sans text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">
            Projects
          </h1>
          <p className="mt-1 text-sm text-text-subtle">
            Track delivery progress across your team&apos;s active work.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsCreating(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-hover"
        >
          <PlusIcon size={17} weight="bold" />
          New project
        </button>
      </div>

      {projects.length ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group rounded-xl border border-border bg-surface p-5 transition hover:-translate-y-0.5 hover:border-primary-muted hover:shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: project.color }}
                >
                  <FolderIcon size={20} weight="fill" />
                </span>
                <span className="rounded-md bg-surface-muted px-2 py-1 text-xs font-semibold text-text-subtle">
                  {project.key}
                </span>
              </div>
              <h2 className="mt-5 font-dm-sans text-lg font-semibold text-text-primary group-hover:text-primary">
                {project.name}
              </h2>
              <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-text-subtle">
                {project.description || "No project description yet."}
              </p>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">
                    {project.completedIssues}/{project.issueCount} issues completed
                  </span>
                  <span className="font-semibold text-text-primary">{project.progress}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 flex items-center gap-1 text-sm font-medium text-primary">
                Open project
                <ArrowRightIcon size={15} className="transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center">
          <FolderIcon size={34} className="mx-auto text-text-muted" />
          <h2 className="mt-3 font-dm-sans text-lg font-semibold text-text-primary">
            Create your first project
          </h2>
          <p className="mt-1 text-sm text-text-subtle">Group related issues and track progress.</p>
        </div>
      )}

      {isCreating && (
        <Modal title="Create project" description="Set up a focused workspace for related issues." onClose={() => setIsCreating(false)}>
          <ProjectForm
            projects={projects}
            onSubmit={handleCreate}
            onCancel={() => setIsCreating(false)}
          />
        </Modal>
      )}
      {toast && <Toast message={toast} onClose={closeToast} />}
    </div>
  );
};

export default ProjectsView;
