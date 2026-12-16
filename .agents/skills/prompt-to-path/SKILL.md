---
name: prompt-to-path
description: >-
  Rapid prompt-to-action planning workflow. Use this skill at the start of any
  new user request to think quickly, identify the exact goal and scope, and
  immediately lay out a clear step-by-step execution path before taking action.
---

# Prompt-to-Path

Whenever a new prompt arrives, convert it into a clear, step-by-step path within seconds before writing code or running heavy commands.

## 1. Fast Triage (First 10 Seconds)

Answer three questions immediately:
1. **Goal**: What exact deliverable or change is the user asking for?
2. **Scope**: Which area of the project does it touch (`frontend/`, `backend/`, config, or new files)?
3. **Clarity**: Is anything critical missing? If yes, ask once right away; otherwise, proceed immediately.

## 2. Build the Step-by-Step Path

Create an ordered, 3–8 step path from start to verified finish:
- **Step 1 — Locate**: Find the exact files, symbols, or dependencies involved (search first, read narrowly).
- **Step 2..N-1 — Build**: Group the work into clean, sequential or parallel milestones (each step produces a concrete result).
- **Final Step — Verify**: Define the exact command, test, or browser check that proves the work is complete.

For multi-step tasks (3+ steps), publish the path immediately with `update_steps` so progress is tracked live from the first tool call.

## 3. Execute & Adapt Cleanly

- Work through the path in order, marking each step `done` as soon as it is verified and moving the next step to `in_progress`.
- If you discover a blocker or new requirement, update the path immediately instead of improvising off-script.
- Never skip the final verification step.
