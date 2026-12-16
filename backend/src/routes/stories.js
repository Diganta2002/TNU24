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

function hydrateStory(row) {
  const imgs = db
    .prepare("SELECT image_url FROM story_images WHERE story_id = ? ORDER BY sort_order ASC")
    .all(row.id)
    .map((r) => r.image_url);

  const createdMs = Date.parse(row.created_at.replace(" ", "T") + "Z");
  const minutesAgo = Number.isNaN(createdMs)
    ? 0
    : Math.max(0, Math.floor((Date.now() - createdMs) / 60000));

  return {
    id: row.id,
    title: row.title,
    titleBn: row.title_bn || "",
    summary: row.summary,
    summaryBn: row.summary_bn || "",
    body: parseJsonSafe(row.body_json, []),
    bodyBn: parseJsonSafe(row.body_bn_json, []),
    category: row.category,
    district: row.district,
    author: row.author,
    authorBn: row.author_bn || "",
    palette: parseJsonSafe(row.palette_json, ["#1e293b", "#b91c1c", "#f59e0b"]),
    reads: row.reads,
    featured: Boolean(row.featured),
    image: imgs[0] || "",
    images: imgs,
    minutesAgo
  };
}

router.get("/", (_req, res) => {
  const rows = db
    .prepare("SELECT * FROM stories ORDER BY featured DESC, created_at DESC")
    .all();
  res.json({ ok: true, stories: rows.map(hydrateStory) });
});

router.post("/:id/read", (req, res) => {
  const result = db
    .prepare("UPDATE stories SET reads = reads + 1 WHERE id = ?")
    .run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ ok: false, error: "Story not found" });
  }
  return res.json({ ok: true });
});

router.post("/", requireAuth(["admin"]), (req, res) => {
  const {
    title,
    titleBn = "",
    summary,
    summaryBn = "",
    body = [],
    bodyBn = [],
    category,
    district,
    author,
    authorBn = "",
    palette = ["#1e293b", "#b91c1c", "#f59e0b"],
    featured = false,
    images = []
  } = req.body || {};

  if (!title || !summary || !category || !district || !author) {
    return res.status(400).json({ ok: false, error: "Missing required story fields" });
  }

  const id = `story-${Date.now()}`;
  const cleanImages = Array.isArray(images) ? images.filter(Boolean) : [];

  db.exec("BEGIN");
  try {
    if (featured) {
      db.prepare("UPDATE stories SET featured = 0").run();
    }
    db.prepare(`
      INSERT INTO stories (
        id, title, title_bn, summary, summary_bn, body_json, body_bn_json,
        category, district, author, author_bn, palette_json, reads, featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
    `).run(
      id,
      String(title).trim(),
      String(titleBn).trim(),
      String(summary).trim(),
      String(summaryBn).trim(),
      JSON.stringify(Array.isArray(body) ? body : [String(body)]),
      JSON.stringify(Array.isArray(bodyBn) ? bodyBn : []),
      String(category).trim(),
      String(district).trim(),
      String(author).trim(),
      String(authorBn).trim(),
      JSON.stringify(palette),
      featured ? 1 : 0
    );

    const insertImg = db.prepare(
      "INSERT INTO story_images (story_id, image_url, sort_order) VALUES (?, ?, ?)"
    );
    cleanImages.forEach((url, idx) => insertImg.run(id, url, idx));
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  const created = db.prepare("SELECT * FROM stories WHERE id = ?").get(id);
  return res.status(201).json({ ok: true, story: hydrateStory(created) });
});

router.put("/:id", requireAuth(["admin"]), (req, res) => {
  const existing = db.prepare("SELECT * FROM stories WHERE id = ?").get(req.params.id);
  if (!existing) {
    return res.status(404).json({ ok: false, error: "Story not found" });
  }

  const {
    title = existing.title,
    titleBn = existing.title_bn,
    summary = existing.summary,
    summaryBn = existing.summary_bn,
    body = parseJsonSafe(existing.body_json, []),
    bodyBn = parseJsonSafe(existing.body_bn_json, []),
    category = existing.category,
    district = existing.district,
    author = existing.author,
    authorBn = existing.author_bn,
    palette = parseJsonSafe(existing.palette_json, ["#1e293b", "#b91c1c", "#f59e0b"]),
    featured = Boolean(existing.featured),
    images
  } = req.body || {};

  db.exec("BEGIN");
  try {
    if (featured) {
      db.prepare("UPDATE stories SET featured = 0").run();
    }
    db.prepare(`
      UPDATE stories SET
        title = ?, title_bn = ?, summary = ?, summary_bn = ?,
        body_json = ?, body_bn_json = ?, category = ?, district = ?,
        author = ?, author_bn = ?, palette_json = ?, featured = ?,
        updated_at = datetime('now')
      WHERE id = ?
    `).run(
      String(title).trim(),
      String(titleBn).trim(),
      String(summary).trim(),
      String(summaryBn).trim(),
      JSON.stringify(Array.isArray(body) ? body : [String(body)]),
      JSON.stringify(Array.isArray(bodyBn) ? bodyBn : []),
      String(category).trim(),
      String(district).trim(),
      String(author).trim(),
      String(authorBn).trim(),
      JSON.stringify(palette),
      featured ? 1 : 0,
      req.params.id
    );

    if (Array.isArray(images)) {
      db.prepare("DELETE FROM story_images WHERE story_id = ?").run(req.params.id);
      const insertImg = db.prepare(
        "INSERT INTO story_images (story_id, image_url, sort_order) VALUES (?, ?, ?)"
      );
      images.filter(Boolean).forEach((url, idx) => insertImg.run(req.params.id, url, idx));
    }
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }

  const updated = db.prepare("SELECT * FROM stories WHERE id = ?").get(req.params.id);
  return res.json({ ok: true, story: hydrateStory(updated) });
});

router.patch("/:id/feature", requireAuth(["admin"]), (req, res) => {
  const existing = db.prepare("SELECT id FROM stories WHERE id = ?").get(req.params.id);
  if (!existing) {
    return res.status(404).json({ ok: false, error: "Story not found" });
  }
  db.exec("BEGIN");
  try {
    db.prepare("UPDATE stories SET featured = 0").run();
    db.prepare("UPDATE stories SET featured = 1 WHERE id = ?").run(req.params.id);
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
  return res.json({ ok: true });
});

router.delete("/:id", requireAuth(["admin"]), (req, res) => {
  const result = db.prepare("DELETE FROM stories WHERE id = ?").run(req.params.id);
  if (result.changes === 0) {
    return res.status(404).json({ ok: false, error: "Story not found" });
  }
  return res.json({ ok: true });
});

export default router;
