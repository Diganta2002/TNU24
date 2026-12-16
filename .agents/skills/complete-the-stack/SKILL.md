---
name: complete-the-stack
description: >-
  Persistent full-stack completion workflow. Use this skill on multi-layer or
  end-to-end tasks so the agent works through every layer (backend, frontend,
  integration, build, and verification) without stopping halfway until the entire
  stack is complete and verified.
---

# Complete the Stack

Never stop after finishing only one layer or leaving placeholder stubs. Work through every layer of the stack until the whole system runs and passes verification.

## 1. Inventory the Full Stack

Before starting, list every layer required for the request:
1. **Data / Storage**: Schemas, models, seed data, or local/JSON persistence.
2. **Backend / API**: Routes, controllers, validation, error handling, and CORS/env config.
3. **Frontend / UI**: Pages, components, forms, loading/empty/error states, and styling.
4. **Integration**: Connecting UI requests to live API endpoints and verifying real data flows end-to-end.
5. **Verification**: Build, lint/typecheck, API response checks, and live browser inspection.

## 2. Work Continuously Through Remaining Items

- Track every layer in `update_steps` and only mark a layer `done` once its files are written and checked.
- Immediately transition to the next incomplete layer without pausing for unnecessary confirmation.
- Never leave `TODO` placeholders, mocked endpoints, or unstyled scaffolding when real implementation is expected.

## 3. Fix & Verify Until Green

- When a build, test, API call, or UI check fails, diagnose the root cause, fix it, and re-run the check.
- Only stop early if you hit a hard external blocker (missing API keys/credentials, unreachable service, or an ambiguous product decision that requires user input).
- Consider the task complete **only** when every layer in the stack is wired, builds cleanly, and passes end-to-end verification.
