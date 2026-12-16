import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { db, initDatabase } from "./db.js";
import authRouter from "./auth.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, "../uploads");

initDatabase();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "10mb" }));
app.use("/uploads", express.static(uploadsDir));
app.use("/api/auth", authRouter);

app.get("/api/health", (_req, res) => {
  const stories = db.prepare("SELECT COUNT(*) AS count FROM stories").get().count;
  const reporters = db.prepare("SELECT COUNT(*) AS count FROM reporters").get().count;
  res.json({
    ok: true,
    service: "tripura-news-update-24-backend",
    stories,
    reporters
  });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ ok: false, error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
