import express from "express";
import { db } from "../db.js";
import { requireAuth } from "../auth.js";

const router = express.Router();

function parseJsonSafe(str, fallback) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function hydrateSubmission(row) {
  const imgs = db
    .prepare("SELECT image_url FROM submission_images WHERE submission_id = ? ORDER BY sort_order ASC")
    .all(row.id)
    .map((r) => r.image_url);

  return {
    id: row.id,
    reporter: row.reporter,
    category: row.category,
    district: row.district,
    title: row.title,
    titleBn: row.title_bn || "",
    summary: row.summary,
    summaryBn: row.summary_bn || "",
    body: parseJsonSafe(row.body_json, []),
    bodyBn: parseJsonSafe(row.body_bn_json, []),
    image: imgs[0] || "",
    images: imgs,
    sentAt: row.created_at
  };
}

// Reporters & Assigned Tasks
router.get("/reporters", requireAuth(["admin", "reporter"]), (_req, res) => {
  const rows = db.prepare("SELECT * FROM reporters ORDER BY created_at DESC").all();
  res.json({ ok: true, reporters: rows });
});

router.post("/reporters", requireAuth(["admin"]), (req, res) => {
  const { name, district, task } = req.body || {};
  if (!name || !district || !task) {
    return res.status(400).json({ ok: false, error: "Name, district, and task are required" });
  }
  const id = `rep-${Date.now()}`;
  db.prepare("INSERT INTO reporters (id, name, district, task) VALUES (?, ?, ?, ?)").run(
    id,
    String(name).trim(),
    String(district).trim(),
    String(task).trim()
  );
  const created = db.prepare("SELECT * FROM reporters WHERE id = ?").get(id);
  return res.status(201).json({ ok: true, reporter: created });
});

router.delete("/reporters/:id", requireAuth(["admin"]), (req, res) => {
  const result = db.prepare("DELETE FROM reporters WHERE id = ?").run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ ok: false, error: "Reporter task not found" });
  }
  return res.json({ ok: true });
});

// Reporter Submissions Queue
router.get("/submissions", requireAuth(["admin", "reporter"]), (_req, res) => {
  const rows = db.prepare("SELECT * FROM submissions ORDER BY created_at DESC").all();
  res.json({ ok: true, submissions: rows.map(hydrateSubmission) });
});

router.post("/submissions", requireAuth(["reporter", "admin"]), (req, res) => {
  const {
    reporter,
    category,
    district,
    title,
    titleBn = "",
    summary,
    summaryBn = "",
    body = [],
    bodyBn = [],
    images = []
  } = req.body || {};

  if (!reporter || !category || !district || !title || !summary) {
    return res.status(400).json({ ok: false, error: "Missing required submission fields" });
  }

  const id = `sub-${Date.now()}`;
  const cleanImages = Array.isArray(images) ? images.filter(Boolean) : [];

  db.exec("BEGIN");
  try {
    db.prepare(`
      INSERT INTO submissions (
        id, reporter, category, district, title, title_bn, summary, summary_bn, body_json, body_bn_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      String(reporter).trim(),
      String(category).trim(),
      String(district).trim(),
      String(title).trim(),
      String(titleBn).trim(),
      String(summary).trim(),
      String(summaryBn).trim(),
      JSON.stringify(Array.isArray(body) ? body : [String(body)]),
      JSON.stringify(Array.isArray(bodyBn) ? bodyBn : [])
    );

    const insertImg = db.prepare(
      "INSERT INTO submission_images (submission_id, image_url, sort_order) VALUES (?, ?, ?)"
    );
    cleanImages.forEach((url, idx) => insertImg.run(id, url, idx));
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  const created = db.prepare("SELECT * FROM submissions WHERE id = ?").get(id);
  return res.status(201).json({ ok: true, submission: hydrateSubmission(created) });
});

router.post("/submissions/:id/approve", requireAuth(["admin"]), (req, res) => {
  const subRow = db.prepare("SELECT * FROM submissions WHERE id = ?").get(req.params.id);
  if (!subRow) {
    return res.status(404).json({ ok: false, error: "Submission not found" });
  }
  const imgs = db
    .prepare("SELECT image_url FROM submission_images WHERE submission_id = ? ORDER BY sort_order ASC")
    .all(subRow.id)
    .map((r) => r.image_url);

  const storyId = `story-${Date.now()}`;

  db.exec("BEGIN");
  try {
    db.prepare(`
      INSERT INTO stories (
        id, title, title_bn, summary, summary_bn, body_json, body_bn_json,
        category, district, author, reads, featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 0)
    `).run(
      storyId,
      subRow.title,
      subRow.title_bn,
      subRow.summary,
      subRow.summary_bn,
      subRow.body_json,
      subRow.body_bn_json,
      subRow.category,
      subRow.district,
      subRow.reporter
    );

    const insertImg = db.prepare(
      "INSERT INTO story_images (story_id, image_url, sort_order) VALUES (?, ?, ?)"
    );
    imgs.forEach((url, idx) => insertImg.run(storyId, url, idx));

    db.prepare("DELETE FROM submissions WHERE id = ?").run(req.params.id);
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  return res.json({ ok: true, storyId });
});

router.delete("/submissions/:id", requireAuth(["admin"]), (req, res) => {
  const result = db.prepare("DELETE FROM submissions WHERE id = ?").run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ ok: false, error: "Submission not found" });
  }
  return res.json({ ok: true });
});

export default router;
