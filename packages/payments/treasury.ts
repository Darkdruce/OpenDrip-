let balance = 0;

export function deposit(amount: number): number {
  balance += amount;
  return balance;
}

export function withdraw(amount: number): number {
  if (amount > balance) throw new Error(`Insufficient treasury balance: have ${balance}, need ${amount}`);
  balance -= amount;
  return balance;
}

export function getBalance(): number {
  return balance;
}
