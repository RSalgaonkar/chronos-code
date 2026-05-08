"use server";

import { unstable_cache } from "next/cache";
import type { CommitDetail } from "@/lib/git/commit-detail";
import { readCommitDetail } from "@/lib/git/timeline";

export async function getCommitDetail(
  repoPath: string,
  commitHash: string
): Promise<CommitDetail> {
  const cached = unstable_cache(
    async () => readCommitDetail(repoPath, commitHash),
    [`commit-detail:${repoPath}:${commitHash}`],
    { revalidate: 60 }
  );

  return cached();
}