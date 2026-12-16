---
name: fast-execution
description: >-
  Speed and context-efficiency workflow for coding, debugging, and verification.
  Use this skill to work faster by searching before reading, batching independent
  operations, and delegating parallel work to subagents.
---

# Fast Execution

Follow these rules to minimize wasted turns, keep context sharp, and finish multi-part tasks quickly.

## 1. Search First, Read Narrowly

- Never read an entire large file just to find one function or style rule.
- Search first (`rg -n` / `Select-String`) to locate exact line numbers, then read only the relevant `50–150` line window.
- Never re-read a file you already inspected unless it was modified.

## 2. Batch & Parallelize

- **Independent reads/searches**: Issue all non-dependent `read_file` or search calls in a single parallel turn.
- **Independent edits**: Edit separate files in parallel rather than one file per turn.
- **Subagent delegation**:
  - Use `research` for broad codebase surveys or multi-file investigation so your main context stays clean.
  - Use `self` subagents (with `branch` or `share` workspace when editing different modules) to build independent parts concurrently.
  - Use `browser` for live UI checks while keeping shell/code work separate.

## 3. Fast Feedback Loops

- Run **targeted** checks first (single test file, typecheck, or lint) before running full builds.
- Fix root causes directly—if a check fails twice with the same symptom, stop and inspect the actual state/logs instead of guessing.
