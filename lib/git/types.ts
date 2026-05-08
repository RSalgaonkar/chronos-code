export interface HotFile {
  filePath: string;
  lastModifiedAt: string;
  ageInDays: number;
  status: "fresh" | "stale_90d" | "stale_1y";
}

export interface CodeAgeSnapshot {
  stale90dCount: number;
  stale1yCount: number;
  hottestFiles: HotFile[];
}

export interface DivergenceSignal {
  filePath: string;
  commitHash: string;
  authorName: string;
  similarity: number;
  reason: string;
}

export interface AiSummary {
  summary: string;
  riskLevel: "low" | "medium" | "high";
  recommendations: string[];
}

export interface TemporalCommit {
  hash: string;
  shortHash: string;
  authorName: string;
  authorEmail: string;
  date: string;
  unixTimestamp: number;
  subject: string;
  body?: string;
  refs: string[];
  changedFiles: string[];
  insertions: number;
  deletions: number;
  codeAge: CodeAgeSnapshot;
  divergences: DivergenceSignal[];
  ai?: AiSummary;
}

export interface SimulationInput {
  repoPath: string;
  branchName: string;
  commitHash: string;
  simulationKind: "revert" | "alternate-history" | "blast-radius";
}

export interface SimulationResult {
  success: boolean;
  summary: string;
  impactedFiles: string[];
  impactedCommits: string[];
  riskScore: number;
}