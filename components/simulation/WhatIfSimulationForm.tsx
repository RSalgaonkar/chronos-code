"use client";

import { useState } from "react";
import { Alert, Button, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { simulateTimeline } from "@/app/actions/simulation";
import { SectionCard } from "@/components/common/SectionCard";
import { useAppDispatch } from "@/lib/store/hooks";
import {
  setSimulationError,
  setSimulationLoading,
  setSimulationResult
} from "@/lib/store/slices/simulationSlice";

interface Props {
  repoId: string;
  repoPath: string;
  selectedCommitHash?: string;
  disabled?: boolean;
}

export function WhatIfSimulationForm({
  repoId,
  repoPath,
  selectedCommitHash,
  disabled
}: Props) {
  const dispatch = useAppDispatch();
  const [branchName, setBranchName] = useState("main");
  const [simulationKind, setSimulationKind] = useState<
    "revert" | "alternate-history" | "blast-radius"
  >("blast-radius");

  const handleRun = async () => {
    if (!selectedCommitHash) return;

    dispatch(setSimulationLoading(true));
    dispatch(setSimulationError(undefined));

    try {
      const result = await simulateTimeline({
        repoPath,
        branchName,
        commitHash: selectedCommitHash,
        simulationKind
      });

      dispatch(setSimulationResult(result));
    } catch (error) {
      dispatch(
        setSimulationError(error instanceof Error ? error.message : "Simulation failed")
      );
    } finally {
      dispatch(setSimulationLoading(false));
    }
  };

  return (
    <SectionCard>
      <Stack spacing={2}>
        <Typography variant="h6" fontWeight={800}>
          What-if Simulation
        </Typography>

        <Alert severity="info">
          Repository: {repoId} • Selected commit: {selectedCommitHash ?? "None"}
        </Alert>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextField
            fullWidth
            label="Branch name"
            value={branchName}
            onChange={(e) => setBranchName(e.target.value)}
          />
          <TextField
            fullWidth
            select
            label="Simulation type"
            value={simulationKind}
            onChange={(e) =>
              setSimulationKind(
                e.target.value as "revert" | "alternate-history" | "blast-radius"
              )
            }
          >
            <MenuItem value="revert">Revert</MenuItem>
            <MenuItem value="alternate-history">Alternate history</MenuItem>
            <MenuItem value="blast-radius">Blast radius</MenuItem>
          </TextField>
        </Stack>

        <Button variant="contained" onClick={handleRun} disabled={disabled || !selectedCommitHash}>
          Run simulation
        </Button>
      </Stack>
    </SectionCard>
  );
}