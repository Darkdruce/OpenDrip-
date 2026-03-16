import { TransactionBuilder, Networks, Operation, Asset, Keypair, Horizon } from "stellar-sdk";

const server = new Horizon.Server("https://horizon-testnet.stellar.org");

export async function sendPayment(senderSecret: string, destination: string, amount: string) {
  const sender = Keypair.fromSecret(senderSecret);
  const account = await server.loadAccount(sender.publicKey());

  const tx = new TransactionBuilder(account, {
    fee: "100",
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(Operation.payment({ destination, asset: Asset.native(), amount }))
    .setTimeout(30)
    .build();

  tx.sign(sender);
  return server.submitTransaction(tx);
}
