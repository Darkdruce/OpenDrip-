import { Router } from "express";
import { createPool, fundPool, getPools } from "../../../../packages/drips";

const router = Router();

// GET /pools
router.get("/", (_req, res) => res.json(getPools()));

// POST /pools  { project: string }
router.post("/", (req, res) => {
  const { project } = req.body;
  if (!project) return res.status(400).json({ error: "project is required" });
  res.status(201).json(createPool(project));
});

// POST /pools/:id/fund  { amount: number }
router.post("/:id/fund", (req, res) => {
  try {
    const { amount } = req.body;
    res.json(fundPool(req.params.id, Number(amount)));
  } catch (err) {
    res.status(404).json({ error: String(err) });
  }
});

export default router;
