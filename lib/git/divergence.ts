import type { DivergenceSignal } from "./types";

export async function detectDivergence(
  changedFiles: string[],
  commitHash: string,
  authorName: string
): Promise<DivergenceSignal[]> {
  return changedFiles.slice(0, 3).map((filePath, index) => ({
    filePath,
    commitHash,
    authorName,
    similarity: Number((0.45 + index * 0.17).toFixed(2)),
    reason: "Heuristic placeholder similarity score for temporal branch drift"
  }));
}