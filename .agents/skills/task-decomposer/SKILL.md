---
name: task-decomposer
description: >-
  Structured thinking and problem-breakdown workflow. Use this skill whenever a
  task is large, multi-part, ambiguous, or spans frontend and backend, to
  decompose it into small, independent, testable parts before writing code.
---

# Task Decomposer

Use this workflow to think clearly and break complex work into manageable, verifiable parts.

## 1. Frame the Problem

Before editing any file, write down:
- **Outcome**: What the user will see or be able to do when finished.
- **Constraints**: Existing stack, files, APIs, performance, or design requirements.
- **Unknowns**: Anything missing or ambiguous—ask the user once up front if a decision changes the architecture.

## 2. Split Into Independent Parts

Decompose the work into **3–7 vertical slices** (each delivering a working piece) rather than giant horizontal layers:
- **Foundation / Contracts**: Shared types, API routes, database schema, or design tokens.
- **Core Modules**: Independent features or pages that do not block each other.
- **Integration**: Wiring frontend to backend, state, and navigation.
- **Verification**: Build, tests, and browser/API checks.

For each part, define:
1. **Owner / Files**: Exact files or folders this part touches.
2. **Depends On**: Which earlier part must finish first (or `None` if parallelizable).
3. **Done Criteria**: The exact check that proves it works (test, HTTP response, or browser screenshot).

## 3. Execute One Part at a Time (or in Parallel Waves)

- Group parts with `Depends On: None` into **Wave 1** and run them concurrently.
- Complete and verify each part before building dependent parts on top of it.
- Keep a live checklist (`update_steps`) so progress is always visible and nothing is skipped.
