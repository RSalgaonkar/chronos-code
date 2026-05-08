"use client";

import { Chip, List, ListItemButton, ListItemText, Stack, Typography } from "@mui/material";
import type { TemporalCommit } from "@/lib/git/types";
import { formatDateTime } from "@/lib/utils/dates";

interface Props {
  commits: TemporalCommit[];
  selectedCommitHash?: string;
  onSelect: (hash: string) => void;
}

export function TimelineCommitList({ commits, selectedCommitHash, onSelect }: Props) {
  return (
    <List sx={{ maxHeight: 620, overflow: "auto", p: 0 }}>
      {commits.map((commit) => (
        <ListItemButton
          key={commit.hash}
          selected={selectedCommitHash === commit.hash}
          onClick={() => onSelect(commit.hash)}
          sx={{
            borderRadius: 3,
            mb: 1,
            alignItems: "flex-start",
            border: "1px solid rgba(255,255,255,0.06)"
          }}
        >
          <ListItemText
            primary={
              <Stack spacing={1}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  gap={2}
                  flexWrap="wrap"
                >
                  <Typography fontWeight={700}>{commit.subject}</Typography>
                  <Chip size="small" label={commit.shortHash} />
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {commit.authorName} • {formatDateTime(commit.date)}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Chip size="small" label={`+${commit.insertions}`} color="success" />
                  <Chip size="small" label={`-${commit.deletions}`} color="error" />
                  <Chip size="small" label={`${commit.changedFiles.length} files`} />
                </Stack>
              </Stack>
            }
          />
        </ListItemButton>
      ))}
    </List>
  );
}