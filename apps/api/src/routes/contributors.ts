import { Router } from "express";
import { fetchContributorMetrics } from "../../../../packages/github";
import { scoreContributors } from "../../../../packages/reputation";

const router = Router();

// GET /contributors/:owner/:repo
router.get("/:owner/:repo", async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const metrics = await fetchContributorMetrics(owner, repo);
    const scored = scoreContributors(metrics);
    res.json(scored);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

export default router;
