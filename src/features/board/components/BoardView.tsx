"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { useMemo, useState } from "react";

import { seedUsers } from "@/src/constants/seedData";
import { updateIssueStatus } from "@/src/features/issues/store/issuesSlice";
import { selectIssues } from "@/src/features/issues/store/selectors";
import { issueStatuses } from "@/src/features/issues/utils/issueDisplay";
import { selectProjects } from "@/src/features/projects/store/selectors";
import { useAppDispatch, useAppSelector } from "@/src/store/hooks";
import type { IssueStatus } from "@/src/types/issue";

import { IssueCardContent } from "./IssueCard";
import KanbanColumn from "./KanbanColumn";

const BoardView = () => {
  const dispatch = useAppDispatch();
  const issues = useAppSelector(selectIssues);
  const projects = useAppSelector(selectProjects);
  const [projectFilter, setProjectFilter] = useState("ALL");
  const [activeIssueId, setActiveIssueId] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor),
  );

  const visibleIssues = useMemo(
    () => issues.filter((issue) => projectFilter === "ALL" || issue.projectId === projectFilter),
    [issues, projectFilter],
  );
  const activeIssue = issues.find((issue) => issue.id === activeIssueId);

  const handleDragStart = (event: DragStartEvent) => setActiveIssueId(String(event.active.id));

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveIssueId(null);
    if (!event.over) return;

    const issue = issues.find((item) => item.id === event.active.id);
    const nextStatus = String(event.over.id) as IssueStatus;

    if (issue && issueStatuses.includes(nextStatus) && issue.status !== nextStatus) {
      dispatch(updateIssueStatus({ id: issue.id, status: nextStatus }));
    }
  };

  return (
    <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col">
      <div className="flex shrink-0 flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm font-medium text-primary">Workflow</p><h1 className="mt-1 font-dm-sans text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl">Board</h1><p className="mt-1 text-sm text-text-subtle">Drag issues between columns to update their status.</p></div>
        <label className="text-sm font-medium text-text-secondary">
          <span className="sr-only">Filter board by project</span>
          <select value={projectFilter} onChange={(event) => setProjectFilter(event.target.value)} className="rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-secondary outline-none focus:border-primary">
            <option value="ALL">All projects</option>
            {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
          </select>
        </label>
      </div>

      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragCancel={() => setActiveIssueId(null)} onDragEnd={handleDragEnd}>
        <div className="mt-6 min-h-0 flex-1 overflow-x-auto pb-4">
          <div className="flex min-h-full w-max gap-4">
            {issueStatuses.map((status) => (
              <KanbanColumn key={status} status={status} issues={visibleIssues.filter((issue) => issue.status === status)} projects={projects} />
            ))}
          </div>
        </div>
        <DragOverlay>
          {activeIssue ? (
            <div className="w-[270px]">
              <IssueCardContent
                issue={activeIssue}
                project={projects.find((project) => project.id === activeIssue.projectId)}
                assignee={seedUsers.find((user) => user.id === activeIssue.assigneeId)}
                isDragging
              />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
};

export default BoardView;
