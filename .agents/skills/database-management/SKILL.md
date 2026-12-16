---
name: database-management
description: >-
  Database design, schema migrations, query optimization, and data integrity
  workflow. Use this skill whenever designing tables/collections, writing SQL or
  ORM queries, running migrations, seeding data, or managing persistent storage.
---

# Database Management

Follow this workflow to keep schemas clean, queries safe and fast, and data reliable across changes.

## 1. Schema Design & Constraints

Before creating tables or collections:
1. Define clear **entities, primary keys, and relationships** (e.g., `stories`, `story_images`, `submissions`, `reporters`, `users`).
2. Enforce integrity at the database level: `NOT NULL`, `UNIQUE`, `CHECK`, and `FOREIGN KEY` constraints with explicit `ON DELETE` behavior.
3. Include `created_at` and `updated_at` timestamps on mutable records.

## 2. Safe Migrations & Seeding

- Write **idempotent** schema setup/migration scripts (`CREATE TABLE IF NOT EXISTS`, versioned migration steps).
- Never drop columns or tables with live data without an explicit migration/backup plan.
- Keep seed scripts separate from schema migrations so sample data only inserts when tables are empty.

## 3. Query Safety & Performance

- **Parameterized Queries Only**: Never concatenate or interpolate user input into SQL or query strings—always use bound parameters (`?`, `$1`, or ORM bindings).
- **Index Hot Paths**: Add indexes on columns used frequently in `WHERE`, `JOIN`, and `ORDER BY` clauses (e.g., `category`, `district`, `created_at`, `featured`).
- **Bound Results**: Use `LIMIT` / pagination on list endpoints rather than unbounded full-table scans.

## 4. Transactions & Backups

- Wrap multi-step state changes (such as approving a reporter submission and inserting it into published stories) in an **atomic transaction** (`BEGIN ... COMMIT` / rollback on error).
- Verify backup/export paths before destructive maintenance or schema resets.

## 5. Verification

After any schema or query change:
1. Inspect the created tables, indexes, and foreign keys.
2. Run a round-trip test (insert, read, update, delete, and constraint failure check) and confirm persistence across restarts.
