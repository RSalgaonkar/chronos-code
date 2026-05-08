"use client";

import { Chip, Stack, Typography } from "@mui/material";
import { SectionCard } from "@/components/common/SectionCard";

export function FileStatePanel() {
  return (
    <SectionCard>
      <Stack spacing={2}>
        <Typography variant="h6" fontWeight={800}>
          File State Inspector
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Phase 1 panel placeholder. In Phase 2 this will show selected file state at a commit,
          parsed diff metadata, and blame-aware snapshots.
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap">
          <Chip label="Commit snapshot" />
          <Chip label="Language aware" color="primary" />
          <Chip label="Ready for Phase 2" color="success" />
        </Stack>
      </Stack>
    </SectionCard>
  );
}