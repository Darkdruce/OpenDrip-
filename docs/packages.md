# Packages

This document describes each package in `packages/` — its purpose, exports, and usage.

---

## `packages/stellar`

Wraps the [Stellar SDK](https://stellar.github.io/js-stellar-sdk/) for use across the project.

### `wallet.ts`

```ts
createWallet(): { publicKey: string; secretKey: string }
getBalance(publicKey: string): Promise<Horizon.HorizonApi.BalanceLine[]>
```

Creates a new random Stellar keypair or fetches the XLM balance for an account.

### `payments.ts`

```ts
sendPayment(senderSecret: string, destination: string, amount: string): Promise<...>
```

Builds, signs, and submits a Stellar payment transaction. Uses testnet by default.

### `transactions.ts`

```ts
getTransactions(publicKey: string): Promise<Horizon.ServerApi.TransactionRecord[]>
```

Returns the transaction history for a given Stellar account.

---

## `packages/drips`

Manages in-memory funding pools and payment streams. Will be replaced with on-chain Drips protocol calls in a future version.

### `pools.ts`

```ts
createPool(project: string): Pool
fundPool(id: string, amount: number): Pool
getPools(): Pool[]
```

### `streams.ts`

```ts
createStream(stream: Omit<Stream, "id">): Stream
getStreams(): Stream[]
```

A `Stream` has: `id`, `sender`, `receiver`, `ratePerSecond`, `startTime`, `endTime`.

---

## `packages/github`

Fetches contribution data from the GitHub API using [Octokit](https://github.com/octokit/rest.js).

Requires `GITHUB_TOKEN` in environment.

### `contributors.ts`

```ts
fetchContributorMetrics(owner: string, repo: string): Promise<ContributorMetrics[]>
```

Returns an array of `ContributorMetrics`:

```ts
{
  login: string;
  commits: number;
  mergedPRs: number;
  issuesResolved: number;
  docsContributions: number;  // currently 0, future: detect docs commits
}
```

---

## `packages/reputation`

Pure scoring engine — no external dependencies.

### `index.ts`

```ts
scoreContributors(contributors: ContributorMetrics[]): ScoredContributor[]
```

Returns `ScoredContributor[]` — each contributor with an added `score` and `share` (0–1).

**Formula:**
```
score = commits×1 + mergedPRs×3 + issuesResolved×2 + docsContributions×1.5
share = score / totalScore
```

---

## `packages/payments`

Handles fund distribution and treasury state.

### `distribution.ts`

```ts
distributePool(
  senderSecret: string,
  totalAmountXLM: number,
  contributors: ScoredContributor[]
): Promise<PaymentResult[]>

toHourlyRate(monthlyXLM: number): number
```

Sends proportional XLM payments to each contributor. Returns results per contributor with `success` flag and optional `error`.

### `treasury.ts`

```ts
deposit(amount: number): number
withdraw(amount: number): number
getBalance(): number
```

Simple in-memory treasury. Throws if withdrawal exceeds balance.
