import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { TemporalCommit } from "@/lib/git/types";

interface TimelineState {
  commits: TemporalCommit[];
  selectedCommitHash?: string;
  search: string;
}

const initialState: TimelineState = {
  commits: [],
  selectedCommitHash: undefined,
  search: ""
};

const timelineSlice = createSlice({
  name: "timeline",
  initialState,
  reducers: {
    setCommits(state, action: PayloadAction<TemporalCommit[]>) {
      state.commits = action.payload;
      if (!state.selectedCommitHash && action.payload.length > 0) {
        state.selectedCommitHash = action.payload[0].hash;
      }
    },
    setSelectedCommitHash(state, action: PayloadAction<string | undefined>) {
      state.selectedCommitHash = action.payload;
    },
    setTimelineSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    }
  }
});

export const { setCommits, setSelectedCommitHash, setTimelineSearch } =
  timelineSlice.actions;

export default timelineSlice.reducer;