export interface ContributorMetrics {
  login: string;
  commits: number;
  mergedPRs: number;
  issuesResolved: number;
  docsContributions: number;
}

export interface ScoredContributor extends ContributorMetrics {
  score: number;
  share: number; // 0–1
}

const WEIGHTS = {
  commits: 1,
  mergedPRs: 3,
  issuesResolved: 2,
  docsContributions: 1.5,
};

export function scoreContributors(contributors: ContributorMetrics[]): ScoredContributor[] {
  const scored = contributors.map((c) => ({
    ...c,
    score:
      c.commits * WEIGHTS.commits +
      c.mergedPRs * WEIGHTS.mergedPRs +
      c.issuesResolved * WEIGHTS.issuesResolved +
      c.docsContributions * WEIGHTS.docsContributions,
    share: 0,
  }));

  const total = scored.reduce((sum, c) => sum + c.score, 0);
  return scored.map((c) => ({ ...c, share: total > 0 ? c.score / total : 0 }));
}
