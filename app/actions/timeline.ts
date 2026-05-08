"use server";

import { z } from "zod";
import { readTimeline } from "@/lib/git/timeline";
import type { TemporalCommit } from "@/lib/git/types";

const schema = z.object({
  repoPath: z.string().min(1)
});

export async function getTimelineData(repoPath: string): Promise<TemporalCommit[]> {
  const parsed = schema.parse({ repoPath });
  return readTimeline(parsed.repoPath);
}