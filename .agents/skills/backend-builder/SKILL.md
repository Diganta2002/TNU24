---
name: backend-builder
description: >-
  End-to-end backend engineering workflow for APIs, databases, authentication,
  file uploads, and server verification. Use this skill whenever building,
  extending, or debugging anything in backend/ or connecting frontend pages to
  live server endpoints.
---

# Backend Builder

Follow this workflow to build clean, secure, reliable backend services and wire them to the frontend.

## 1. Define Data & API Contract First

Before writing routes or models:
1. List the core **resources** (e.g., stories, submissions, reporters, auth sessions, media).
2. Define exact **endpoints, request bodies, response shapes, and status codes** (`200`, `201`, `400`, `401`, `404`, `500`).
3. Choose the simplest persistent store that fits (`SQLite`, `PostgreSQL`, or structured JSON/file storage for lightweight local apps).

## 2. Structure & Separation of Concerns

Keep the `backend/` folder modular:
- **Entry / Server (`server.*` or `app.*`)**: Middleware (CORS, JSON body limits, static/media serving), route mounting, and global error handler.
- **Routes / Controllers**: Input validation, calling services, returning consistent JSON (`{ ok, data, error }`).
- **Storage / Models**: Parameterized queries or atomic file/DB writes—never interpolate raw user input into SQL or file paths.
- **Auth & Roles**: Hash passwords/passcodes (never store plaintext), issue signed tokens/sessions, and enforce role checks (`admin` vs `reporter`) on protected routes.

## 3. Security & Resilience Guardrails

- **Validate all inputs** at the boundary (required fields, types, URLs, file MIME types & size limits).
- **CORS & Secrets**: Load secrets/ports from `.env` (never hardcode production keys); restrict CORS origins appropriately.
- **Safe File Uploads**: Sanitize filenames, store uploads in a dedicated `uploads/` directory, and serve them safely.
- **Graceful Errors**: Catch async errors and return clear, non-leaking JSON error messages.

## 4. Empirical Verification

Never assume an endpoint works—verify every route after building:
1. Start the backend server and check `/health` or startup logs.
2. Test every CRUD/auth endpoint with `Invoke-RestMethod` / `curl` (happy path + invalid input + unauthorized access).
3. Verify frontend-to-backend integration end-to-end (create, read, update, delete, and reload persistence).
