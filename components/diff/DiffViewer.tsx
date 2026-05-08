"use client";

import { Box, Divider, Stack, Typography } from "@mui/material";
import { SectionCard } from "@/components/common/SectionCard";

interface DiffViewerProps {
  diff: string;
}

function getLineStyle(line: string) {
  if (line.startsWith("+") && !line.startsWith("+++")) {
    return { bgcolor: "rgba(34,197,94,0.12)", color: "#bbf7d0" };
  }
  if (line.startsWith("-") && !line.startsWith("---")) {
    return { bgcolor: "rgba(239,68,68,0.12)", color: "#fecaca" };
  }
  if (line.startsWith("@@")) {
    return { bgcolor: "rgba(59,130,246,0.12)", color: "#bfdbfe" };
  }
  return { bgcolor: "transparent", color: "text.primary" };
}

export function DiffViewer({ diff }: DiffViewerProps) {
  const lines = diff.split("\n");

  return (
    <SectionCard>
      <Stack spacing={2}>
        <Typography variant="h6" fontWeight={800}>
          Diff Viewer
        </Typography>
        <Divider />
        <Box
          sx={{
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            overflow: "auto",
            maxHeight: 540,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 13
          }}
        >
          {lines.map((line, index) => {
            const style = getLineStyle(line);

            return (
              <Box
                key={`${index}-${line}`}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "56px 1fr",
                  borderBottom: "1px solid rgba(255,255,255,0.04)"
                }}
              >
                <Box
                  sx={{
                    px: 1.5,
                    py: 0.5,
                    textAlign: "right",
                    color: "text.secondary",
                    borderRight: "1px solid rgba(255,255,255,0.06)",
                    userSelect: "none"
                  }}
                >
                  {index + 1}
                </Box>
                <Box
                  component="pre"
                  sx={{
                    m: 0,
                    px: 1.5,
                    py: 0.5,
                    whiteSpace: "pre-wrap",
                    ...style
                  }}
                >
                  {line || " "}
                </Box>
              </Box>
            );
          })}
        </Box>
      </Stack>
    </SectionCard>
  );
}