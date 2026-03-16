import type { ScoredContributor } from "../reputation";
import { sendPayment } from "../stellar/payments";

export interface PaymentResult {
  contributor: string;
  amount: string;
  success: boolean;
  error?: string;
}

/**
 * Distribute a funding pool proportionally across scored contributors.
 */
export async function distributePool(
  senderSecret: string,
  totalAmountXLM: number,
  contributors: ScoredContributor[]
): Promise<PaymentResult[]> {
  const results = await Promise.allSettled(
    contributors
      .filter((c) => c.share > 0 && c.login)
      .map(async (c) => {
        const amount = (totalAmountXLM * c.share).toFixed(7);
        await sendPayment(senderSecret, c.login, amount);
        return { contributor: c.login, amount, success: true };
      })
  );

  return results.map((r, i) =>
    r.status === "fulfilled"
      ? r.value
      : { contributor: contributors[i].login, amount: "0", success: false, error: String(r.reason) }
  );
}

/**
 * Convert a monthly allocation to an hourly stream rate.
 */
export function toHourlyRate(monthlyXLM: number): number {
  return monthlyXLM / (30 * 24);
}
