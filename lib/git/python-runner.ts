import { spawn } from "node:child_process";
import type { SimulationInput, SimulationResult } from "./types";

export async function runTimelineSimulation(input: SimulationInput): Promise<SimulationResult> {
  const pythonBin = process.env.PYTHON_BIN || "python";
  const scriptPath = "scripts/git_timeline.py";

  return new Promise((resolve, reject) => {
    const child = spawn(
      pythonBin,
      [scriptPath, JSON.stringify(input)],
      { stdio: ["ignore", "pipe", "pipe"] }
    );

    let stdout = "";
    let stderr = "";

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(stderr || "Python simulation failed"));
        return;
      }

      try {
        const parsed = JSON.parse(stdout) as SimulationResult;
        resolve(parsed);
      } catch {
        reject(new Error("Invalid Python simulation response"));
      }
    });
  });
}