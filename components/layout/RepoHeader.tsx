"use client";

import { Chip, Stack, Typography } from "@mui/material";
import { SectionCard } from "@/components/common/SectionCard";

interface RepoHeaderProps {
  repoId: string;
  repoPath: string;
  totalCommits: number;
}

export function RepoHeader({ repoId, repoPath, totalCommits }: RepoHeaderProps) {
  return (
    <SectionCard>
      <Stack spacing={2}>
        <Typography variant="overline" color="primary.main">
          Chronos Code
        </Typography>
        <Typography variant="h3" fontWeight={800}>
          {repoId}
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          <Chip label={`Path: ${repoPath}`} />
          <Chip color="primary" label={`Commits: ${totalCommits}`} />
        </Stack>
      </Stack>
    </SectionCard>
  );
}