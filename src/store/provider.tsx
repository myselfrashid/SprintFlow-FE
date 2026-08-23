"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";

import StoreHydrationFallback from "@/src/components/common/StoreHydrationFallback";
import { restoreIssues } from "@/src/features/issues/store/issuesSlice";
import { restoreProjects } from "@/src/features/projects/store/projectsSlice";
import { loadAppState, saveAppState } from "@/src/lib/storage/appStorage";

import { makeStore } from "./store";

interface StoreProviderProps {
  children: ReactNode;
}

const StoreProvider = ({ children }: StoreProviderProps) => {
  const [store] = useState(makeStore);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const persistedState = loadAppState();

    if (persistedState) {
      store.dispatch(restoreIssues(persistedState.issues.items));
      store.dispatch(restoreProjects(persistedState.projects.items));
      saveAppState({ issues: persistedState.issues, projects: persistedState.projects });
    }

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      saveAppState({ issues: state.issues, projects: state.projects });
    });

    const hydrationTimer = window.setTimeout(() => setIsHydrated(true), 0);

    return () => {
      window.clearTimeout(hydrationTimer);
      unsubscribe();
    };
  }, [store]);

  return (
    <Provider store={store}>
      {isHydrated ? children : <StoreHydrationFallback />}
    </Provider>
  );
};

export default StoreProvider;
