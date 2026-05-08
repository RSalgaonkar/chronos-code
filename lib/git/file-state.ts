export interface RepoFileState {
  commitHash: string;
  filePath: string;
  content: string;
  language: string;
  size: number;
}

export interface RepoFileStateRequest {
  repoPath: string;
  commitHash: string;
  filePath: string;
}