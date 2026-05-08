import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PinnedCommitsState {
  hashes: string[];
}

const initialState: PinnedCommitsState = {
  hashes: []
};

const pinnedCommitsSlice = createSlice({
  name: "pinnedCommits",
  initialState,
  reducers: {
    pinCommit(state, action: PayloadAction<string>) {
      if (!state.hashes.includes(action.payload)) {
        state.hashes.unshift(action.payload);
      }
    },
    unpinCommit(state, action: PayloadAction<string>) {
      state.hashes = state.hashes.filter((hash) => hash !== action.payload);
    },
    togglePinnedCommit(state, action: PayloadAction<string>) {
      if (state.hashes.includes(action.payload)) {
        state.hashes = state.hashes.filter((hash) => hash !== action.payload);
      } else {
        state.hashes.unshift(action.payload);
      }
    },
    clearPinnedCommits(state) {
      state.hashes = [];
    }
  }
});

export const {
  pinCommit,
  unpinCommit,
  togglePinnedCommit,
  clearPinnedCommits
} = pinnedCommitsSlice.actions;

export default pinnedCommitsSlice.reducer;