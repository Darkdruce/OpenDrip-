import { Octokit } from "@octokit/rest";
import type { ContributorMetrics } from "../reputation";

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

export async function fetchContributorMetrics(
  owner: string,
  repo: string
): Promise<ContributorMetrics[]> {
  const [{ data: commitActivity }, { data: pulls }, { data: issues }] = await Promise.all([
    octokit.repos.getContributorsStats({ owner, repo }),
    octokit.pulls.list({ owner, repo, state: "closed", per_page: 100 }),
    octokit.issues.listForRepo({ owner, repo, state: "closed", per_page: 100 }),
  ]);

  const commitMap: Record<string, number> = {};
  if (Array.isArray(commitActivity)) {
    for (const stat of commitActivity) {
      if (stat.author?.login) commitMap[stat.author.login] = stat.total ?? 0;
    }
  }

  const prMap: Record<string, number> = {};
  for (const pr of pulls) {
    if (pr.merged_at && pr.user?.login) {
      prMap[pr.user.login] = (prMap[pr.user.login] ?? 0) + 1;
    }
  }

  const issueMap: Record<string, number> = {};
  for (const issue of issues) {
    if (!issue.pull_request && issue.user?.login) {
      issueMap[issue.user.login] = (issueMap[issue.user.login] ?? 0) + 1;
    }
  }

  const allLogins = new Set([...Object.keys(commitMap), ...Object.keys(prMap), ...Object.keys(issueMap)]);

  return Array.from(allLogins).map((login) => ({
    login,
    commits: commitMap[login] ?? 0,
    mergedPRs: prMap[login] ?? 0,
    issuesResolved: issueMap[login] ?? 0,
    docsContributions: 0, // future: detect docs-related commits
  }));
}
