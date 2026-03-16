# Architecture

## Overview

OpenDrip is a monorepo that connects three external systems — GitHub, Stellar, and Drips — into a single automated funding pipeline for open-source contributors.

```
┌─────────────┐     ┌──────────────┐     ┌──────────────────┐
│   Sponsors  │────▶│  Drips Pool  │────▶│  Treasury (XLM)  │
└─────────────┘     └──────────────┘     └────────┬─────────┘
                                                   │
                    ┌──────────────┐               │
                    │  GitHub API  │               │
                    │  (metrics)   │               │
                    └──────┬───────┘               │
                           │                       │
                    ┌──────▼───────┐               │
                    │  Reputation  │               │
                    │  Scoring     │               │
                    └──────┬───────┘               │
                           │                       │
                    ┌──────▼───────────────────────▼──┐
                    │     Payment Distribution Engine  │
                    └──────────────┬──────────────────┘
                                   │
                    ┌──────────────▼──────────────┐
                    │   Stellar Payments (XLM)     │
                    │   per contributor, per share │
                    └─────────────────────────────┘
```

---

## Data Flow

### 1. Sponsor Funding
Sponsors deposit funds into a project pool via Drips. The pool balance accumulates in the treasury (`packages/payments/treasury.ts`).

### 2. GitHub Metrics Collection
The GitHub package (`packages/github/contributors.ts`) fetches:
- Total commits per contributor (via `repos.getContributorsStats`)
- Merged pull requests (via `pulls.list`)
- Closed issues attributed to each contributor

### 3. Reputation Scoring
The reputation engine (`packages/reputation/index.ts`) applies weighted scoring:

```
score = (commits × 1) + (mergedPRs × 3) + (issuesResolved × 2) + (docsContributions × 1.5)
share = contributor_score / sum_of_all_scores
```

Weights reflect the relative effort of each contribution type. PRs are weighted highest (3×) because they represent reviewed, merged work.

### 4. Payment Distribution
`packages/payments/distribution.ts` takes the scored contributors and total pool amount, then calls `sendPayment` for each contributor proportionally via the Stellar SDK.

### 5. Continuous Streaming
Allocations are converted to hourly rates using:
```
hourlyRate = monthlyAllocation / (30 × 24)
```
Future versions will use Drips on-chain streams for true per-second payouts.

---

## Package Dependency Graph

```
apps/api
  ├── packages/github       (fetch metrics)
  ├── packages/reputation   (score contributors)
  ├── packages/payments     (distribute funds)
  └── packages/drips        (manage pools)

packages/payments
  └── packages/stellar      (send XLM)

packages/github
  └── packages/reputation   (ContributorMetrics type)
```

---

## Technology Choices

| Layer | Technology | Reason |
|---|---|---|
| Payments | Stellar (XLM) | Fast, low-fee, programmable transactions |
| Funding streams | Drips Protocol | Purpose-built for continuous OSS funding |
| Contribution data | GitHub API (Octokit) | Most OSS projects live on GitHub |
| Backend | Express + TypeScript | Lightweight, typed, easy to extend |
| Frontend | Next.js | SSR-ready, fast to build dashboards |
| Monorepo | npm workspaces | Zero-config, no extra tooling needed |

---

## Security Considerations

- `STELLAR_SECRET` is never logged or exposed via API responses
- GitHub tokens are scoped to read-only repo access
- Treasury withdrawals require explicit amount validation
- All Stellar transactions are submitted to testnet by default; mainnet requires explicit `STELLAR_NETWORK=mainnet`
