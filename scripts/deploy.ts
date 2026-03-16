import { createPool, fundPool } from "../packages/drips/pools";
import { createWallet } from "../packages/stellar/wallet";

async function deploy() {
  console.log("Creating treasury wallet...");
  const wallet = createWallet();
  console.log("Treasury public key:", wallet.publicKey);

  console.log("Creating funding pool...");
  const pool = createPool("OpenDrip");
  fundPool(pool.id, 1000);
  console.log("Pool created:", pool);
}

deploy().catch(console.error);
