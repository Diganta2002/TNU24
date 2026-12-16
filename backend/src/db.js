import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, "../data");
const dbPath = path.join(dataDir, "tripura_news.db");

fs.mkdirSync(dataDir, { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec("PRAGMA foreign_keys = ON;");
db.exec("PRAGMA journal_mode = WAL;");

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS stories (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      title_bn TEXT DEFAULT '',
      summary TEXT NOT NULL,
      summary_bn TEXT DEFAULT '',
      body_json TEXT NOT NULL,
      body_bn_json TEXT DEFAULT '[]',
      category TEXT NOT NULL,
      district TEXT NOT NULL,
      author TEXT NOT NULL,
      author_bn TEXT DEFAULT '',
      palette_json TEXT NOT NULL DEFAULT '["#1e293b","#b91c1c","#f59e0b"]',
      reads INTEGER NOT NULL DEFAULT 1,
      featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS story_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      story_id TEXT NOT NULL,
      image_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (story_id) REFERENCES stories(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS reporters (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      district TEXT NOT NULL,
      task TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS submissions (
      id TEXT PRIMARY KEY,
      reporter TEXT NOT NULL,
      category TEXT NOT NULL,
      district TEXT NOT NULL,
      title TEXT NOT NULL,
      title_bn TEXT DEFAULT '',
      summary TEXT NOT NULL,
      summary_bn TEXT DEFAULT '',
      body_json TEXT NOT NULL,
      body_bn_json TEXT DEFAULT '[]',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS submission_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      submission_id TEXT NOT NULL,
      image_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (submission_id) REFERENCES submissions(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL UNIQUE,
      phone TEXT DEFAULT '',
      display_name TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('admin', 'reporter')),
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_stories_category ON stories(category);
    CREATE INDEX IF NOT EXISTS idx_stories_district ON stories(district);
    CREATE INDEX IF NOT EXISTS idx_stories_featured ON stories(featured);
    CREATE INDEX IF NOT EXISTS idx_stories_created ON stories(created_at DESC);
  `);

  const userCols = db.prepare("PRAGMA table_info(users)").all().map((c) => c.name);
  if (!userCols.includes("phone")) {
    db.exec("ALTER TABLE users ADD COLUMN phone TEXT DEFAULT '';");
  }
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_phone_role ON users(phone, role) WHERE phone <> '';");

  const storyCount = db.prepare("SELECT COUNT(*) AS count FROM stories").get().count;
  if (storyCount === 0) {
    const insertStory = db.prepare(`
      INSERT INTO stories (
        id, title, title_bn, summary, summary_bn, body_json, body_bn_json,
        category, district, author, author_bn, reads, featured
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insertStory.run(
      "story-1",
      "Agartala Smart City Phase II drainage and urban mobility upgrade begins across 14 wards",
      "আগরতলা স্মার্ট সিটি দ্বিতীয় পর্যায়ে ১৪টি ওয়ার্ডে নিকাশি ও যানচলাচল উন্নয়ন কাজ শুরু",
      "Municipal engineers have started stormwater conduit upgrades and sensor-linked traffic corridors from Battala to Radhanagar to ease monsoon waterlogging.",
      "বর্ষার জলজট কমাতে বটতলা থেকে রাধানগর পর্যন্ত ভূগর্ভস্থ নিকাশি নালা ও সেন্সর-নিয়ন্ত্রিত ট্রাফিক করিডোরের কাজ শুরু করেছেন পুর প্রকৌশলীরা।",
      JSON.stringify([
        "AGARTALA — The Agartala Smart City Mission has initiated Phase II civil works covering 14 core municipal wards.",
        "Officials confirmed work along Battala–Orient Chowmuhani is scheduled in night shifts."
      ]),
      JSON.stringify([
        "আগরতলা — আগরতলা স্মার্ট সিটি মিশনের অধীনে শহরের ১৪টি মূল ওয়ার্ডে দ্বিতীয় পর্যায়ের কাজ শুরু হয়েছে।"
      ]),
      "Agartala",
      "West Tripura",
      "Anirban Debbarma",
      "অনির্বাণ দেববর্মা",
      4820,
      1
    );
  }

  const repCount = db.prepare("SELECT COUNT(*) AS count FROM reporters").get().count;
  if (repCount === 0) {
    const insertRep = db.prepare(
      "INSERT INTO reporters (id, name, district, task) VALUES (?, ?, ?, ?)"
    );
    insertRep.run(
      "rep-1",
      "Anirban Debbarma",
      "West Tripura",
      "Agartala Smart City Phase II drainage progress report"
    );
    insertRep.run(
      "rep-2",
      "Srabani Chakraborty",
      "West Tripura",
      "Akhaura bamboo & cane artisan export interviews"
    );
  }

  const adminPhone = process.env.ADMIN_PHONE || "123456789";
  const reporterPhone = process.env.REPORTER_PHONE || "123456789";
  const adminPass = process.env.ADMIN_PASSCODE || "1234567890";
  const reporterPass = process.env.REPORTER_PASSCODE || "0123456789";

  const existingAdmin = db.prepare("SELECT id FROM users WHERE username = 'admin' AND role = 'admin'").get();
  if (existingAdmin) {
    db.prepare("UPDATE users SET phone = ?, password_hash = ? WHERE id = ?").run(
      adminPhone,
      bcrypt.hashSync(adminPass, 10),
      existingAdmin.id
    );
  } else {
    db.prepare(
      "INSERT INTO users (id, username, phone, display_name, role, password_hash) VALUES (?, ?, ?, ?, ?, ?)"
    ).run("user-admin", "admin", adminPhone, "Admin", "admin", bcrypt.hashSync(adminPass, 10));
  }

  const existingRep = db.prepare("SELECT id FROM users WHERE username = 'reporter' AND role = 'reporter'").get();
  if (existingRep) {
    db.prepare("UPDATE users SET phone = ?, display_name = ?, password_hash = ? WHERE id = ?").run(
      reporterPhone,
      "Anirban Debbarma",
      bcrypt.hashSync(reporterPass, 10),
      existingRep.id
    );
  } else {
    db.prepare(
      "INSERT INTO users (id, username, phone, display_name, role, password_hash) VALUES (?, ?, ?, ?, ?, ?)"
    ).run(
      "user-reporter",
      "reporter",
      reporterPhone,
      "Anirban Debbarma",
      "reporter",
      bcrypt.hashSync(reporterPass, 10)
    );
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  initDatabase();
  console.log(`Database initialized at ${dbPath}`);
}
