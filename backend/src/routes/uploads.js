import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import multer from "multer";
import { requireAuth } from "../auth.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, "../../uploads");

fs.mkdirSync(uploadsDir, { recursive: true });

const ALLOWED_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".avif", ".heic"]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase() || ".jpg";
    const safeExt = ALLOWED_EXTS.has(ext) ? ext : ".jpg";
    cb(null, `tnu24-${Date.now()}-${Math.round(Math.random() * 1e6)}${safeExt}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024, files: 20 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase();
    if ((file.mimetype && file.mimetype.startsWith("image/")) || ALLOWED_EXTS.has(ext)) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  }
});

const router = express.Router();

router.post("/", requireAuth(["admin", "reporter"]), (req, res) => {
  upload.array("images", 20)(req, res, (err) => {
    if (err) {
      return res.status(400).json({ ok: false, error: err.message || "Image upload failed" });
    }
    const files = req.files || [];
    if (files.length === 0) {
      return res.status(400).json({ ok: false, error: "No image files received" });
    }
    const urls = files.map((f) => `/uploads/${f.filename}`);
    return res.status(201).json({ ok: true, urls });
  });
});

export default router;
