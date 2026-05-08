"use client";

import { Box } from "@mui/material";
import { PageContainer } from "@/components/common/PageContainer";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, rgba(20,184,166,0.12), transparent 24%), #020617"
      }}
    >
      <PageContainer>{children}</PageContainer>
    </Box>
  );
}