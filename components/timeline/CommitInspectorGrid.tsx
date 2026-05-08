"use client";

import { useMemo } from "react";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridRowSelectionModel } from "@mui/x-data-grid";
import type { TemporalCommit } from "@/lib/git/types";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import { setSelectedCommitHash } from "@/lib/store/slices/timelineSlice";
import { formatDateTime } from "@/lib/utils/dates";
import { truncateMiddle } from "@/lib/utils/format";
import { SectionCard } from "@/components/common/SectionCard";

interface CommitInspectorGridProps {
  commits: TemporalCommit[];
}

interface CommitGridRow {
  id: string;
  hash: string;
  shortHash: string;
  subject: string;
  authorName: string;
  date: string;
  changedFilesCount: number;
  insertions: number;
  deletions: number;
  stale1yCount: number;
}

export function CommitInspectorGrid({ commits }: CommitInspectorGridProps) {
  const dispatch = useAppDispatch();
  const selectedCommitHash = useAppSelector(
    (state) => state.timeline.selectedCommitHash
  );

  const rows = useMemo<CommitGridRow[]>(
    () =>
      commits.map((commit) => ({
        id: commit.hash,
        hash: commit.hash,
        shortHash: commit.shortHash,
        subject: commit.subject,
        authorName: commit.authorName,
        date: commit.date,
        changedFilesCount: commit.changedFiles.length,
        insertions: commit.insertions,
        deletions: commit.deletions,
        stale1yCount: commit.codeAge.stale1yCount
      })),
    [commits]
  );

  const columns = useMemo<GridColDef<CommitGridRow>[]>(
    () => [
      {
        field: "shortHash",
        headerName: "Commit",
        width: 120,
        sortable: false,
        renderCell: (params) => (
          <Chip
            label={truncateMiddle(params.row.hash, 7, 5)}
            size="small"
            color="primary"
            variant="outlined"
          />
        )
      },
      {
        field: "subject",
        headerName: "Subject",
        flex: 1.6,
        minWidth: 240
      },
      {
        field: "authorName",
        headerName: "Author",
        flex: 0.9,
        minWidth: 150
      },
      {
        field: "date",
        headerName: "Date",
        flex: 1,
        minWidth: 190,
        valueFormatter: (value) => formatDateTime(String(value))
      },
      {
        field: "changedFilesCount",
        headerName: "Files",
        width: 90,
        type: "number"
      },
      {
        field: "insertions",
        headerName: "+ Lines",
        width: 100,
        type: "number"
      },
      {
        field: "deletions",
        headerName: "- Lines",
        width: 100,
        type: "number"
      },
      {
        field: "stale1yCount",
        headerName: "Stale >1Y",
        width: 110,
        type: "number"
      }
    ],
    []
  );

  const selectionModel: GridRowSelectionModel = selectedCommitHash
    ? [selectedCommitHash]
    : [];

  return (
    <SectionCard>
      <Stack spacing={2}>
        <Box>
          <Typography variant="h6" fontWeight={800}>
            Commit Inspector
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Inspect commits in a dense tabular view and select one to update the detail panel.
          </Typography>
        </Box>

        <Box sx={{ height: 520, width: "100%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            disableRowSelectionOnClick={false}
            rowSelectionModel={selectionModel}
            onRowSelectionModelChange={(model) => {
              const nextId = model[0];
              if (typeof nextId === "string") {
                dispatch(setSelectedCommitHash(nextId));
              }
            }}
            pageSizeOptions={[10, 25, 50]}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                  page: 0
                }
              }
            }}
            sx={{
              border: "1px solid rgba(255,255,255,0.08)",
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "rgba(255,255,255,0.03)"
              },
              "& .MuiDataGrid-row": {
                cursor: "pointer"
              }
            }}
          />
        </Box>
      </Stack>
    </SectionCard>
  );
}