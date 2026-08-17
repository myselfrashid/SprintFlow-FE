"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";

import { restoreIssues } from "@/src/features/issues/store/issuesSlice";
import { restoreProjects } from "@/src/features/projects/store/projectsSlice";
import { loadAppState, saveAppState } from "@/src/lib/storage/appStorage";

import { makeStore } from "./store";

interface StoreProviderProps {
  children: ReactNode;
}

const StoreProvider = ({ children }: StoreProviderProps) => {
  const [store] = useState(makeStore);

  useEffect(() => {
    const persistedState = loadAppState();

    if (persistedState) {
      store.dispatch(restoreIssues(persistedState.issues.items));
      store.dispatch(restoreProjects(persistedState.projects.items));
    }

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      saveAppState({ issues: state.issues, projects: state.projects });
    });

    return unsubscribe;
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
};

export default StoreProvider;
