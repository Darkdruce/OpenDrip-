import { createPool, fundPool } from "../../packages/drips/pools";
import { deposit, withdraw, getBalance } from "../../packages/payments/treasury";

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(`FAIL: ${message}`);
  console.log(`PASS: ${message}`);
}

// Pool tests
const pool = createPool("OpenDrip");
assert(pool.balance === 0, "new pool starts with 0 balance");

fundPool(pool.id, 5000);
assert(pool.balance === 5000, "pool balance after funding");

// Treasury tests
deposit(1000);
assert(getBalance() === 1000, "treasury balance after deposit");

withdraw(400);
assert(getBalance() === 600, "treasury balance after withdrawal");

try {
  withdraw(9999);
  throw new Error("should have thrown");
} catch (e: any) {
  assert(e.message.includes("Insufficient"), "withdraw throws on insufficient balance");
}

console.log("\nAll integration tests passed ✓");
