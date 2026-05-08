"use server";

import { z } from "zod";
import { runTimelineSimulation } from "@/lib/git/python-runner";
import type { SimulationInput, SimulationResult } from "@/lib/git/types";

const schema = z.object({
  repoPath: z.string().min(1),
  branchName: z.string().min(1),
  commitHash: z.string().min(1),
  simulationKind: z.enum(["revert", "alternate-history", "blast-radius"])
});

export async function simulateTimeline(input: SimulationInput): Promise<SimulationResult> {
  const parsed = schema.parse(input);
  return runTimelineSimulation(parsed);
}