import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

import { seedIssues } from "@/src/constants/seedData";
import { dateInputToUtcISOString, normalizeUtcISOString } from "@/src/helpers/utcDate";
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

const normalizeDueDate = (dueDate?: string) =>
  dueDate
    ? dateInputToUtcISOString(dueDate) ?? normalizeUtcISOString(dueDate)
    : undefined;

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
            dueDate: normalizeDueDate(issue.dueDate),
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
          const projectChanged =
            action.payload.changes.projectId !== undefined &&
            action.payload.changes.projectId !== issue.projectId;

          if (projectChanged) {
            const targetProjectIssueNumbers = state.items
              .filter(
                (item) =>
                  item.id !== issue.id &&
                  item.projectId === action.payload.changes.projectId,
              )
              .map((item) => item.issueNumber);

            issue.issueNumber = Math.max(100, ...targetProjectIssueNumbers) + 1;
          }

          Object.assign(issue, action.payload.changes, {
            updatedAt: action.payload.updatedAt,
          });
        }
      },
      prepare: (payload: { id: string; changes: UpdateIssueChanges }) => {
        const changes = { ...payload.changes };

        if ("dueDate" in changes) {
          changes.dueDate = normalizeDueDate(changes.dueDate);
        }

        return {
          payload: { ...payload, changes, updatedAt: new Date().toISOString() },
        };
      },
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
