"use client";

import { Paper } from "@mui/material";

export function SectionCard({ children }: { children: React.ReactNode }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 4,
        border: "1px solid rgba(255,255,255,0.08)",
        backgroundColor: "rgba(15,23,42,0.88)",
        backdropFilter: "blur(10px)"
      }}
    >
      {children}
    </Paper>
  );
}