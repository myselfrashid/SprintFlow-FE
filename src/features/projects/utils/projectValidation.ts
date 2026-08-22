import type { Project } from "@/src/types/project";

export const normalizeProjectKey = (key: string) => key.trim().toUpperCase().slice(0, 5);

export const isProjectKeyAvailable = (
  projects: Pick<Project, "key">[],
  key: string,
) => {
  const normalizedKey = normalizeProjectKey(key);
  if (!normalizedKey) return false;
  return !projects.some((project) => normalizeProjectKey(project.key) === normalizedKey);
};
