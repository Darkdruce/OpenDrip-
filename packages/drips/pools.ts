export interface Pool {
  id: string;
  project: string;
  balance: number;
  contributors: string[];
}

const pools: Pool[] = [];

export function createPool(project: string): Pool {
  const pool = { id: crypto.randomUUID(), project, balance: 0, contributors: [] };
  pools.push(pool);
  return pool;
}

export function fundPool(id: string, amount: number): Pool {
  const pool = pools.find((p) => p.id === id);
  if (!pool) throw new Error("Pool not found");
  pool.balance += amount;
  return pool;
}

export function getPools(): Pool[] {
  return pools;
}
