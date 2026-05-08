"use client";

import { Alert, Button, Stack, Typography } from "@mui/material";

export default function RepoError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Stack spacing={2} sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight={700}>
        Repository load failed
      </Typography>
      <Alert severity="error">{error.message}</Alert>
      <Button variant="contained" onClick={reset}>
        Retry
      </Button>
    </Stack>
  );
}