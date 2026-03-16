import { Octokit } from "@octokit/rest";

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

export async function getCommitCount(owner: string, repo: string, author: string): Promise<number> {
  const { data } = await octokit.repos.listCommits({ owner, repo, author });
  return data.length;
}

export async function getMergedPRCount(owner: string, repo: string, author: string): Promise<number> {
  const { data } = await octokit.pulls.list({ owner, repo, state: "closed" });
  return data.filter((pr: { merged_at: string | null; user: { login: string } | null }) =>
    pr.merged_at && pr.user?.login === author
  ).length;
}
