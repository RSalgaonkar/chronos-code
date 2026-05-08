import Grid from "@mui/material/Unstable_Grid2";
import { Stack, Typography } from "@mui/material";
import type { TemporalCommit } from "@/lib/git/types";
import { SectionCard } from "@/components/common/SectionCard";

interface Props {
  commits: TemporalCommit[];
}

export function TimelineStatsCards({ commits }: Props) {
  const totalCommits = commits.length;
  const authors = new Set(commits.map((commit) => commit.authorName)).size;
  const filesChanged = commits.reduce((acc, commit) => acc + commit.changedFiles.length, 0);
  const averageFilesPerCommit =
    totalCommits === 0 ? 0 : Number((filesChanged / totalCommits).toFixed(1));

  const stats = [
    { label: "Total commits", value: totalCommits },
    { label: "Unique authors", value: authors },
    { label: "Files changed", value: filesChanged },
    { label: "Avg files / commit", value: averageFilesPerCommit }
  ];

  return (
    <Grid container spacing={2}>
      {stats.map((stat) => (
        <Grid xs={12} sm={6} lg={3} key={stat.label}>
          <SectionCard>
            <Stack spacing={1}>
              <Typography variant="body2" color="text.secondary">
                {stat.label}
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {stat.value}
              </Typography>
            </Stack>
          </SectionCard>
        </Grid>
      ))}
    </Grid>
  );
}