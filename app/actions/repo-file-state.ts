"use server";

import { unstable_cache } from "next/cache";
import type { RepoFileState, RepoFileStateRequest } from "@/lib/git/file-state";
import { readFileState } from "@/lib/git/timeline";

export async function getRepoFileState(input: RepoFileStateRequest): Promise<RepoFileState> {
  const cached = unstable_cache(
    async () => readFileState(input),
    [`repo-file-state:${input.repoPath}:${input.commitHash}:${input.filePath}`],
    { revalidate: 60 }
  );

  return cached();
}