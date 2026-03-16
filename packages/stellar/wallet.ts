import { Keypair, Horizon } from "stellar-sdk";

const server = new Horizon.Server("https://horizon-testnet.stellar.org");

export function createWallet() {
  const keypair = Keypair.random();
  return { publicKey: keypair.publicKey(), secretKey: keypair.secret() };
}

export async function getBalance(publicKey: string) {
  const account = await server.loadAccount(publicKey);
  return account.balances;
}
