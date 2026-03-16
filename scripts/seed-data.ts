import { createPool, fundPool } from "../packages/drips/pools";
import { createStream } from "../packages/drips/streams";

async function seed() {
  const pool = createPool("OpenDrip-Demo");
  fundPool(pool.id, 5000);

  createStream({
    sender: "GABC...treasury",
    receiver: "GXYZ...contributor1",
    ratePerSecond: 0.001,
    startTime: Date.now(),
    endTime: Date.now() + 86400000,
  });

  console.log("Seed data created.");
}

seed().catch(console.error);
