import { configureStore } from "@reduxjs/toolkit";
import timelineReducer from "./slices/timelineSlice";
import simulationReducer from "./slices/simulationSlice";

export const store = configureStore({
  reducer: {
    timeline: timelineReducer,
    simulation: simulationReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;