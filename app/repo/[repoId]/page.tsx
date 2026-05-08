import { getTimelineData } from "@/app/actions/timeline";
import { AppShell } from "@/components/layout/AppShell";
import { RepoHeader } from "@/components/layout/RepoHeader";
import { TimelineDashboard } from "@/components/timeline/TimelineDashboard";

interface PageProps {
  params: Promise<{ repoId: string }>;
}

export default async function RepoPage({ params }: PageProps) {
  const { repoId } = await params;
  const repoBasePath = process.env.REPO_BASE_PATH ?? "";
  const repoPath = `${repoBasePath}/${repoId}`;

  const timeline = await getTimelineData(repoPath);

  return (
    <AppShell>
      <RepoHeader repoId={repoId} repoPath={repoPath} totalCommits={timeline.length} />
      <TimelineDashboard repoId={repoId} repoPath={repoPath} initialCommits={timeline} />
    </AppShell>
  );
}