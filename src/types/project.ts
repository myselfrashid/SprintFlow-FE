export interface Project {
  id: string;
  name: string;
  key: string;
  description: string;
  color: string;
  createdAt: string;
}

export type CreateProjectInput = Omit<Project, "id" | "createdAt">;
