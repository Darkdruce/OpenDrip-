import "dotenv/config";
import express from "express";
import cors from "cors";
import contributorsRouter from "./routes/contributors";
import poolsRouter from "./routes/pools";
import paymentsRouter from "./routes/payments";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/contributors", contributorsRouter);
app.use("/pools", poolsRouter);
app.use("/payments", paymentsRouter);

app.get("/health", (_req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, () => console.log(`OpenDrip API running on port ${PORT}`));
