import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

import { seedProjects } from "@/src/constants/seedData";
import type { CreateProjectInput, Project } from "@/src/types/project";

export interface ProjectsState {
  items: Project[];
}

const initialState: ProjectsState = {
  items: seedProjects,
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    createProject: {
      reducer: (state, action: PayloadAction<Project>) => {
        state.items.push(action.payload);
      },
      prepare: (project: CreateProjectInput) => ({
        payload: {
          ...project,
          id: nanoid(),
          createdAt: new Date().toISOString(),
        },
      }),
    },
    restoreProjects: (state, action: PayloadAction<Project[]>) => {
      state.items = action.payload;
    },
  },
});

export const { createProject, restoreProjects } = projectsSlice.actions;
export default projectsSlice.reducer;
