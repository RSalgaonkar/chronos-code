import { Box, CircularProgress, Stack, Typography } from "@mui/material";

export default function RepoLoading() {
  return (
    <Stack minHeight="70vh" alignItems="center" justifyContent="center" spacing={2}>
      <CircularProgress />
      <Typography variant="body1" color="text.secondary">
        Loading repository timeline...
      </Typography>
    </Stack>
  );
}