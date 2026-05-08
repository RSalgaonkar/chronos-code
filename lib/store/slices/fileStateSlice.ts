import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RepoFileState } from "@/lib/git/file-state";
import type { CommitDetail } from "@/lib/git/commit-detail";

interface FileStateSliceState {
  selectedFile?: RepoFileState;
  selectedCommitDetail?: CommitDetail;
  loading: boolean;
  error?: string;
}

const initialState: FileStateSliceState = {
  loading: false
};

const fileStateSlice = createSlice({
  name: "fileState",
  initialState,
  reducers: {
    setFileStateLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setSelectedFileState(state, action: PayloadAction<RepoFileState | undefined>) {
      state.selectedFile = action.payload;
    },
    setSelectedCommitDetail(state, action: PayloadAction<CommitDetail | undefined>) {
      state.selectedCommitDetail = action.payload;
    },
    setFileStateError(state, action: PayloadAction<string | undefined>) {
      state.error = action.payload;
    }
  }
});

export const {
  setFileStateLoading,
  setSelectedFileState,
  setSelectedCommitDetail,
  setFileStateError
} = fileStateSlice.actions;

export default fileStateSlice.reducer;