import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

import { seedIssues } from "@/src/constants/seedData";
import type {
  CreateIssueInput,
  Issue,
  IssueStatus,
  UpdateIssueChanges,
} from "@/src/types/issue";

export interface IssuesState {
  items: Issue[];
}

const initialState: IssuesState = {
  items: seedIssues,
};

type NewIssuePayload = CreateIssueInput & {
  id: string;
  createdAt: string;
  updatedAt: string;
};

const issuesSlice = createSlice({
  name: "issues",
  initialState,
  reducers: {
    createIssue: {
      reducer: (state, action: PayloadAction<NewIssuePayload>) => {
        const projectIssueNumbers = state.items
          .filter((issue) => issue.projectId === action.payload.projectId)
          .map((issue) => issue.issueNumber);
        const issueNumber = Math.max(100, ...projectIssueNumbers) + 1;

        state.items.push({ ...action.payload, issueNumber });
      },
      prepare: (issue: CreateIssueInput) => {
        const timestamp = new Date().toISOString();

        return {
          payload: {
            ...issue,
            id: nanoid(),
            createdAt: timestamp,
            updatedAt: timestamp,
          },
        };
      },
    },
    updateIssue: {
      reducer: (
        state,
        action: PayloadAction<{
          id: string;
          changes: UpdateIssueChanges;
          updatedAt: string;
        }>,
      ) => {
        const issue = state.items.find((item) => item.id === action.payload.id);

        if (issue) {
          Object.assign(issue, action.payload.changes, {
            updatedAt: action.payload.updatedAt,
          });
        }
      },
      prepare: (payload: { id: string; changes: UpdateIssueChanges }) => ({
        payload: { ...payload, updatedAt: new Date().toISOString() },
      }),
    },
    deleteIssue: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((issue) => issue.id !== action.payload);
    },
    updateIssueStatus: {
      reducer: (
        state,
        action: PayloadAction<{ id: string; status: IssueStatus; updatedAt: string }>,
      ) => {
        const issue = state.items.find((item) => item.id === action.payload.id);

        if (issue) {
          issue.status = action.payload.status;
          issue.updatedAt = action.payload.updatedAt;
        }
      },
      prepare: (payload: { id: string; status: IssueStatus }) => ({
        payload: { ...payload, updatedAt: new Date().toISOString() },
      }),
    },
    restoreIssues: (state, action: PayloadAction<Issue[]>) => {
      state.items = action.payload;
    },
  },
});

export const {
  createIssue,
  updateIssue,
  deleteIssue,
  updateIssueStatus,
  restoreIssues,
} = issuesSlice.actions;
export default issuesSlice.reducer;
