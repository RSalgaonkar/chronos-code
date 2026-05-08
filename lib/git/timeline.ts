import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { computeCodeAge } from "./code-age";
import { detectDivergence } from "./divergence";
import type { TemporalCommit } from "./types";

const execFileAsync = promisify(execFile);

export interface CommitDetail {
  hash: string;
  shortHash: string;
  authorName: string;
  authorEmail?: string;
  date: string;
  unixTimestamp: number;
  subject: string;
  body?: string;
  changedFiles: string[];
  insertions: number;
  deletions: number;
  diff: string;
}

export interface RepoFileStateRequest {
  repoPath: string;
  commitHash: string;
  filePath: string;
}

export interface RepoFileState {
  commitHash: string;
  filePath: string;
  content: string;
  language: string;
  size: number;
}

export async function readTimeline(repoPath: string): Promise<TemporalCommit[]> {
  const pretty = "%H%x1f%h%x1f%an%x1f%ae%x1f%at%x1f%s%x1f%b%x1e";
  const { stdout } = await execFileAsync("git", [
    "-C",
    repoPath,
    "log",
    "--all",
    `--pretty=format:${pretty}`
  ]);

  const blocks = stdout.split("\x1e").filter(Boolean);

  const commits = await Promise.all(
    blocks.map(async (block) => {
      const [hash, shortHash, authorName, authorEmail, unixTs, subject, body] = block
        .trim()
        .split("\x1f");

      const fileResult = await execFileAsync("git", [
        "-C",
        repoPath,
        "show",
        "--pretty=",
        "--name-only",
        hash
      ]);

      const numstatResult = await execFileAsync("git", [
        "-C",
        repoPath,
        "show",
        "--numstat",
        "--format=",
        hash
      ]);

      const changedFiles = fileResult.stdout
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);

      let insertions = 0;
      let deletions = 0;

      for (const line of numstatResult.stdout.split("\n")) {
        const [ins, del] = line.trim().split("\t");
        if (!Number.isNaN(Number(ins))) insertions += Number(ins);
        if (!Number.isNaN(Number(del))) deletions += Number(del);
      }

      const hotFiles = await computeCodeAge(repoPath, changedFiles.slice(0, 8));
      const divergences = await detectDivergence(changedFiles, hash, authorName);

      return {
        hash,
        shortHash,
        authorName,
        authorEmail,
        date: new Date(Number(unixTs) * 1000).toISOString(),
        unixTimestamp: Number(unixTs),
        subject,
        body,
        refs: [],
        changedFiles,
        insertions,
        deletions,
        codeAge: {
          stale90dCount: hotFiles.filter((f) => f.status === "stale_90d").length,
          stale1yCount: hotFiles.filter((f) => f.status === "stale_1y").length,
          hottestFiles: hotFiles
        },
        divergences
      } as TemporalCommit;
    })
  );

  return commits.sort((a, b) => b.unixTimestamp - a.unixTimestamp);
}

export async function readCommitDetail(
  repoPath: string,
  commitHash: string
): Promise<CommitDetail> {
  const { stdout: metaStdout } = await execFileAsync("git", [
    "-C",
    repoPath,
    "show",
    "--quiet",
    "--format=%H%x1f%h%x1f%an%x1f%ae%x1f%at%x1f%s%x1f%b",
    commitHash
  ]);

  const [hash, shortHash, authorName, authorEmail, unixTs, subject, body] = metaStdout
    .trim()
    .split("\x1f");

  const { stdout: fileStdout } = await execFileAsync("git", [
    "-C",
    repoPath,
    "show",
    "--pretty=",
    "--name-only",
    commitHash
  ]);

  const { stdout: numstatStdout } = await execFileAsync("git", [
    "-C",
    repoPath,
    "show",
    "--numstat",
    "--format=",
    commitHash
  ]);

  const { stdout: diffStdout } = await execFileAsync("git", [
    "-C",
    repoPath,
    "show",
    "--format=",
    commitHash
  ]);

  const changedFiles = fileStdout
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  let insertions = 0;
  let deletions = 0;

  for (const line of numstatStdout.split("\n")) {
    const [ins, del] = line.trim().split("\t");
    if (!Number.isNaN(Number(ins))) insertions += Number(ins);
    if (!Number.isNaN(Number(del))) deletions += Number(del);
  }

  return {
    hash,
    shortHash,
    authorName,
    authorEmail,
    date: new Date(Number(unixTs) * 1000).toISOString(),
    unixTimestamp: Number(unixTs),
    subject,
    body,
    changedFiles,
    insertions,
    deletions,
    diff: diffStdout
  };
}

export async function readFileState(
  input: RepoFileStateRequest
): Promise<RepoFileState> {
  const { repoPath, commitHash, filePath } = input;

  const { stdout } = await execFileAsync("git", [
    "-C",
    repoPath,
    "show",
    `${commitHash}:${filePath}`
  ]);

  const ext = filePath.split(".").pop()?.toLowerCase() ?? "";

  const languageMap: Record<string, string> = {
    ts: "typescript",
    tsx: "typescript",
    js: "javascript",
    jsx: "javascript",
    json: "json",
    md: "markdown",
    py: "python",
    css: "css",
    scss: "scss",
    html: "html",
    yml: "yaml",
    yaml: "yaml",
    sh: "bash",
    java: "java",
    go: "go",
    rs: "rust"
  };

  return {
    commitHash,
    filePath,
    content: stdout,
    language: languageMap[ext] ?? "plaintext",
    size: Buffer.byteLength(stdout, "utf8")
  };
}