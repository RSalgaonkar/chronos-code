"use client";

import { Box } from "@mui/material";

export function PageContainer({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        maxWidth: 1600,
        mx: "auto",
        px: { xs: 2, md: 3, xl: 4 },
        py: { xs: 2, md: 3 }
      }}
    >
      {children}
    </Box>
  );
}