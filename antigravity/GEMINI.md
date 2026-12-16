# Tripura News Update 24 — Project Brain & Memory

> **Purpose**: Persistent memory for this project. Read this at the start of every session and update it after every completed milestone so work never restarts from scratch.

---

## 1. Project Overview
- **Name**: Tripura News Update 24
- **Workspace Root**: `d:\DIGANTA 2002\Tripura news update 24`
- **Structure**:
  - `frontend/` — News portal frontend (`viewer.html`, `styles.css`, `app.js`)
  - `backend/` — Node.js + Express + SQLite (`node:sqlite`) API server (`package.json`, `.env`, `src/db.js`, `src/server.js`, `data/tripura_news.db`, `uploads/`)
  - `antigravity/gemini.md` — Project brain & progress memory (this file)
  - `GEMINI.md` — Root rule pointing new sessions to read/update this file
  - `.agents/skills/` — Workspace agent skills

---

## 2. Installed Workspace Skills & Plugins

### Workspace Skills (`.agents/skills/`)
1. `website-builder` — End-to-end website design, build, and browser verification workflow
2. `task-decomposer` — Breaking complex tasks into vertical, testable parts
3. `fast-execution` — Search-first reading, parallel execution, and fast feedback loops
4. `prompt-to-path` — Immediate step-by-step path creation from any prompt
5. `complete-the-stack` — Persistent execution across all layers until verified
6. `unslop` — Craft-focused UI design & 9-pass polish free of AI slop
7. `ui-design-styles` — Reference catalog of 9 UI design styles and token rules
8. `backend-builder` — End-to-end backend API, database, auth, upload, and verification workflow
9. `database-management` — Schema design, migrations, parameterized queries, indexing, and transactions

### Marketplace Plugins
- **Modern Web Guidance** (`antigravity-plugins-official/plugin/modern-web-guidance-plugin`)

---

## 3. Architecture & Key Decisions
- **Frontend (`frontend/`)**: Vanilla HTML5, CSS3, and ES6+ JavaScript (`viewer.html`, `styles.css`, `app.js`, `admin.html`, `admin.css`, `admin.js`, `reporter.html`, `reporter.js`).
- **UI Design Style**: Neumorphism (Soft UI) + Editorial typography (`#ECE8E1` warm soft alabaster surface with dual light/dark soft shadows & inset inputs, `#161615` ink text, `#B91C1C` crimson accent, `Newsreader` + `Inter` + `Noto Sans Bengali` typography) across `viewer.html`, `admin.html`, and `reporter.html`.
- **Backend (`backend/`)**: Node.js `v24.11.1` + Express + built-in SQLite (`node:sqlite`), `cors`, `dotenv`, `multer` (2.x), `bcryptjs`, `jsonwebtoken`, and `nodemon`.
- **Database (`backend/data/tripura_news.db`)**: SQLite with WAL mode & foreign keys enabled (`stories`, `story_images`, `reporters`, `submissions`, `submission_images`).

---

## 4. Progress & Completed Work

### Setup & Agent Tooling (Done)
- [x] Installed 7 custom workflow & design skills in `.agents/skills/`
- [x] Installed Modern Web Guidance plugin
- [x] Initialized project brain in `antigravity/gemini.md` and root `GEMINI.md` pointer

### Frontend News Channel (`frontend/viewer.html`) (Built)
- [x] Built masthead (English brand locked with title above subtitle), breaking news ticker, live wire, asymmetric hero lead story, category tabs (`Update 24`, `Tripura`, `Politics`, `Development`, `Culture & Sports`, `Northeast` maintenance view), `Weather Update` 8-district page, district filter pills, keyword search, most-read sidebar, Morning Tripura Brief form, and accessible article reader modal (`viewer.html`, `styles.css`, `app.js`)
- [x] Added bilingual **EN | বাংলা** language switcher with `Noto Sans Bengali` typography, full UI + 8-story Bengali translations, Bengali numeral/date formatting, and `localStorage` persistence (`tnu24_lang`)
- [x] Built Newsroom Admin Dashboard (`admin.html`, `admin.css`, `admin.js`) with unified dashboard view, overview KPIs, category count breakdown, post/edit/feature/delete story form (EN & optional BN), multi-picture upload/URL gallery, login gate (`tripura24`), and live `localStorage` sync to `viewer.html`
- [x] Added **Reporters** sidebar tab in `admin.html` (`tnu24_reporters`, `tnu24_submissions`) showing total reporters, assigned tasks with status cycling, and news sent for publish with one-click **Approve & Publish** to `viewer.html`
- [x] Built **Reporter Submission Portal** (`reporter.html`, `reporter.js`) where reporters view assigned tasks, upload articles & multiple pictures, and send drafts to `admin.html` for verification (Approve & Publish or Reject)
- [x] Installed & initialized `backend/` (`express`, `cors`, `dotenv`, `multer@2.x`, `bcryptjs`, `jsonwebtoken`, `nodemon`, `node:sqlite` DB in `backend/data/tripura_news.db`) and verified `/api/health` on `http://localhost:5000`
- [x] Built complete backend REST API (`backend/src/routes/stories.js`, `uploads.js`, `reporters.js`) with SQLite transactions, multi-picture `multer` uploads (`/uploads`), story CRUD + read tracking, reporter tasks, and submission approve/reject; unified frontend & backend on `http://localhost:5000` (`/` redirects to `/viewer.html`)
- [x] Connected **Weather Update** pop-up in `viewer.html` (`app.js`, `styles.css`) to free **Open-Meteo** forecast & geocoding APIs + browser geolocation (with Agartala fallback, city search, and 5-day forecast)
- [ ] Live browser verification (Chrome DevTools remote debugging was not active; pending user check or Chrome remote debugging)

### Next Up
- [ ] Verify `http://localhost:4173/viewer.html` in Chrome (desktop & mobile `375px`)
- [ ] Build `backend/` API & admin/publisher workflow if live CMS/database updates are needed

---

## 5. Session Log
- **2026-12-15**: Initialized `.agents/skills/` (7 skills) and set up `antigravity/gemini.md` as persistent project memory. Built initial **Tripura News Update 24** news channel frontend in `frontend/viewer.html`, `frontend/styles.css`, and `frontend/app.js`, and added full English/Bengali (`EN | বাংলা`) language switching.
