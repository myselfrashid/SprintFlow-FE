import { combineReducers } from "@reduxjs/toolkit";

import issuesReducer from "@/src/features/issues/store/issuesSlice";
import projectsReducer from "@/src/features/projects/store/projectsSlice";

const rootReducer = combineReducers({
  issues: issuesReducer,
  projects: projectsReducer,
});

export default rootReducer;
