import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { HotFile } from "./types";

const execFileAsync = promisify(execFile);

export async function computeCodeAge(repoPath: string, files: string[]): Promise<HotFile[]> {
  const now = Date.now();

  const results = await Promise.all(
    files.map(async (filePath) => {
      const { stdout } = await execFileAsync("git", [
        "-C",
        repoPath,
        "log",
        "-1",
        "--format=%at",
        "--",
        filePath
      ]);

      const unixTime = Number(stdout.trim()) * 1000 || now;
      const ageInDays = Math.floor((now - unixTime) / (1000 * 60 * 60 * 24));
      const status =
        ageInDays > 365 ? "stale_1y" : ageInDays > 90 ? "stale_90d" : "fresh";

      return {
        filePath,
        lastModifiedAt: new Date(unixTime).toISOString(),
        ageInDays,
        status
      } as HotFile;
    })
  );

  return results;
}