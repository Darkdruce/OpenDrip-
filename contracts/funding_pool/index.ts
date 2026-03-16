// Funding pool contract logic (pseudo-Solidity / protocol spec)

export interface FundingPool {
  id: string;
  owner: string;
  totalFunds: number;
  allocations: Record<string, number>; // contributor -> amount
}

const pools: FundingPool[] = [];

export function createFundingPool(owner: string): FundingPool {
  const pool: FundingPool = { id: crypto.randomUUID(), owner, totalFunds: 0, allocations: {} };
  pools.push(pool);
  return pool;
}

export function allocate(poolId: string, contributor: string, amount: number) {
  const pool = pools.find((p) => p.id === poolId);
  if (!pool) throw new Error("Pool not found");
  if (amount > pool.totalFunds) throw new Error("Insufficient funds");
  pool.allocations[contributor] = (pool.allocations[contributor] || 0) + amount;
  pool.totalFunds -= amount;
}
