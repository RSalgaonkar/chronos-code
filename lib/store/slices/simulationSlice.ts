import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { SimulationResult } from "@/lib/git/types";

interface SimulationState {
  loading: boolean;
  result?: SimulationResult;
  error?: string;
}

const initialState: SimulationState = {
  loading: false
};

const simulationSlice = createSlice({
  name: "simulation",
  initialState,
  reducers: {
    setSimulationLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setSimulationResult(state, action: PayloadAction<SimulationResult | undefined>) {
      state.result = action.payload;
    },
    setSimulationError(state, action: PayloadAction<string | undefined>) {
      state.error = action.payload;
    }
  }
});

export const { setSimulationLoading, setSimulationResult, setSimulationError } =
  simulationSlice.actions;

export default simulationSlice.reducer;