import { Horizon } from "stellar-sdk";

const server = new Horizon.Server("https://horizon-testnet.stellar.org");

export async function getTransactions(publicKey: string) {
  const txs = await server.transactions().forAccount(publicKey).call();
  return txs.records;
}
