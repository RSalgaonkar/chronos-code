"use client";

import { Alert, Chip, CircularProgress, Stack, Typography } from "@mui/material";
import { SectionCard } from "@/components/common/SectionCard";
import type { SimulationResult } from "@/lib/git/types";

interface Props {
  result?: SimulationResult;
  loading: boolean;
  error?: string;
}

export function SimulationResultCard({ result, loading, error }: Props) {
  return (
    <SectionCard>
      <Stack spacing={2}>
        <Typography variant="h6" fontWeight={800}>
          Simulation Result
        </Typography>

        {loading ? (
          <Stack direction="row" spacing={1.5} alignItems="center">
            <CircularProgress size={20} />
            <Typography variant="body2">Running simulation...</Typography>
          </Stack>
        ) : null}

        {error ? <Alert severity="error">{error}</Alert> : null}

        {!loading && !error && !result ? (
          <Typography variant="body2" color="text.secondary">
            No simulation has been run yet.
          </Typography>
        ) : null}

        {result ? (
          <Stack spacing={2}>
            <Alert severity={result.success ? "success" : "warning"}>
              {result.summary}
            </Alert>

            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip label={`Risk score: ${result.riskScore}`} color="warning" />
              <Chip label={`Files: ${result.impactedFiles.length}`} />
              <Chip label={`Commits: ${result.impactedCommits.length}`} />
            </Stack>

            <div>
              <Typography variant="subtitle2" gutterBottom>
                Impacted Files
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {result.impactedFiles.join(", ") || "None"}
              </Typography>
            </div>

            <div>
              <Typography variant="subtitle2" gutterBottom>
                Impacted Commits
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {result.impactedCommits.join(", ") || "None"}
              </Typography>
            </div>
          </Stack>
        ) : null}
      </Stack>
    </SectionCard>
  );
}