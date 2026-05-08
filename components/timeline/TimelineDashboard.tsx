"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Grid from "@mui/material/Unstable_Grid2";
import { Stack } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import type { TemporalCommit } from "@/lib/git/types";
import { SectionCard } from "@/components/common/SectionCard";
import { TimelineStatsCards } from "./TimelineStatsCards";
import { TimelineFilters } from "./TimelineFilters";
import { TimelineCommitList } from "./TimelineCommitList";
import { WhatIfSimulationForm } from "@/components/simulation/WhatIfSimulationForm";
import { SimulationResultCard } from "@/components/simulation/SimulationResultCard";
import { DiffViewer } from "@/components/diff/DiffViewer";
import { FileStatePanel } from "@/components/diff/FileStatePanel";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  setCommits,
  setSelectedCommitHash,
  setTimelineSearch
} from "@/lib/store/slices/timelineSlice";

interface Props {
  repoId: string;
  repoPath: string;
  initialCommits: TemporalCommit[];
}

export function TimelineDashboard({ repoId, repoPath, initialCommits }: Props) {
  const dispatch = useAppDispatch();
  const { commits, selectedCommitHash, search } = useAppSelector((state) => state.timeline);
  const simulation = useAppSelector((state) => state.simulation);

  const [isPending, startTransition] = useTransition();
  const [startDate, setStartDate] = useState<Dayjs | null>(dayjs().subtract(1, "year"));
  const [endDate, setEndDate] = useState<Dayjs | null>(dayjs());

  useEffect(() => {
    dispatch(setCommits(initialCommits));
  }, [dispatch, initialCommits]);

  const selectedCommit = useMemo(
    () => commits.find((commit) => commit.hash === selectedCommitHash) ?? commits[0],
    [commits, selectedCommitHash]
  );

  const filteredCommits = useMemo(() => {
    return commits.filter((commit) => {
      const q = search.trim().toLowerCase();

      const matchesSearch =
        !q ||
        commit.subject.toLowerCase().includes(q) ||
        commit.authorName.toLowerCase().includes(q) ||
        commit.hash.toLowerCase().includes(q) ||
        commit.changedFiles.some((file) => file.toLowerCase().includes(q));

      const commitDate = dayjs(commit.date);
      const matchesStart = !startDate || commitDate.isAfter(startDate.subtract(1, "day"));
      const matchesEnd = !endDate || commitDate.isBefore(endDate.add(1, "day"));

      return matchesSearch && matchesStart && matchesEnd;
    });
  }, [commits, search, startDate, endDate]);

  return (
    <Stack spacing={3} sx={{ mt: 3 }}>
      <TimelineStatsCards commits={filteredCommits} />

      <SectionCard>
        <Stack spacing={2}>
          <TimelineFilters
            search={search}
            onSearchChange={(value) => {
              startTransition(() => {
                dispatch(setTimelineSearch(value));
              });
            }}
          />

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <DatePicker label="Start date" value={startDate} onChange={setStartDate} />
            <DatePicker label="End date" value={endDate} onChange={setEndDate} />
          </Stack>
        </Stack>
      </SectionCard>

      <Grid container spacing={3}>
        <Grid xs={12} lg={4}>
          <SectionCard>
            <TimelineCommitList
              commits={filteredCommits}
              selectedCommitHash={selectedCommit?.hash}
              onSelect={(hash) => dispatch(setSelectedCommitHash(hash))}
            />
          </SectionCard>
        </Grid>

        <Grid xs={12} lg={8}>
          <Stack spacing={3}>
            <DiffViewer
              diff={
                selectedCommit
                  ? [
                      `commit ${selectedCommit.hash}`,
                      `Author: ${selectedCommit.authorName}`,
                      `Date: ${selectedCommit.date}`,
                      "",
                      selectedCommit.subject,
                      "",
                      ...selectedCommit.changedFiles.map((filePath) => `diff --git a/${filePath} b/${filePath}`)
                    ].join("\n")
                  : "No commit selected"
              }
            />

            <FileStatePanel />

            <WhatIfSimulationForm
              repoId={repoId}
              repoPath={repoPath}
              selectedCommitHash={selectedCommit?.hash}
              disabled={isPending || !selectedCommit}
            />

            <SimulationResultCard
              result={simulation.result}
              loading={simulation.loading}
              error={simulation.error}
            />
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
}