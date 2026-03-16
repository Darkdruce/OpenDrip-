import { Router } from "express";
import { fetchContributorMetrics } from "../../../../packages/github";
import { scoreContributors } from "../../../../packages/reputation";
import { distributePool, toHourlyRate } from "../../../../packages/payments";

const router = Router();

/**
 * POST /payments/distribute
 * Body: { owner, repo, totalAmountXLM, senderSecret }
 * Fetches GitHub metrics, scores contributors, and distributes funds.
 */
router.post("/distribute", async (req, res) => {
  try {
    const { owner, repo, totalAmountXLM, senderSecret } = req.body;
    if (!owner || !repo || !totalAmountXLM || !senderSecret) {
      return res.status(400).json({ error: "owner, repo, totalAmountXLM, senderSecret are required" });
    }

    const metrics = await fetchContributorMetrics(owner, repo);
    const scored = scoreContributors(metrics);

    const results = await distributePool(senderSecret, Number(totalAmountXLM), scored);

    const summary = scored.map((c: { login: string; share: number }) => ({
      contributor: c.login,
      share: (c.share * 100).toFixed(2) + "%",
      amountXLM: (Number(totalAmountXLM) * c.share).toFixed(7),
      hourlyRateXLM: toHourlyRate(Number(totalAmountXLM) * c.share).toFixed(7),
    }));

    res.json({ summary, results });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

export default router;
