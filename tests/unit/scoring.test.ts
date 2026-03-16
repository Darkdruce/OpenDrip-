import { scoreContributors } from "../../packages/reputation";
import { toHourlyRate } from "../../packages/payments/distribution";

const mockMetrics = [
  { login: "alice", commits: 50, mergedPRs: 10, issuesResolved: 5, docsContributions: 0 },
  { login: "ben", commits: 20, mergedPRs: 5, issuesResolved: 8, docsContributions: 0 },
  { login: "chika", commits: 5, mergedPRs: 2, issuesResolved: 2, docsContributions: 10 },
];

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(`FAIL: ${message}`);
  console.log(`PASS: ${message}`);
}

// Test 1: shares sum to 1
const scored = scoreContributors(mockMetrics);
const totalShare = scored.reduce((s, c) => s + c.share, 0);
assert(Math.abs(totalShare - 1) < 0.0001, "shares sum to 1");

// Test 2: alice has highest share
const alice = scored.find((c) => c.login === "alice")!;
const ben = scored.find((c) => c.login === "ben")!;
assert(alice.share > ben.share, "alice has higher share than ben");

// Test 3: hourly rate calculation
const monthly = 1000;
const hourly = toHourlyRate(monthly);
assert(Math.abs(hourly - monthly / 720) < 0.0001, "hourly rate = monthly / 720");

// Test 4: zero contributions → zero score
const empty = scoreContributors([{ login: "ghost", commits: 0, mergedPRs: 0, issuesResolved: 0, docsContributions: 0 }]);
assert(empty[0].score === 0, "zero contributions = zero score");

console.log("\nAll tests passed ✓");
