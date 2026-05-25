---
name: git-workflow
description: Use when the user needs help with common git operations, branch setup, syncing with remotes, staging, committing, pushing, or deciding a safe branch workflow for a code change.
---

# Git Workflow

Support safe, reviewable git work without hiding repository state.

## Workflow

1. Inspect the current branch, remotes, and worktree state before changing git state.
2. Preserve user work. Never discard, reset, or overwrite changes unless explicitly requested.
3. Prefer feature branches named after the issue or task, for example `issue18/ci-setup`.
4. Keep commits scoped to one logical change.
5. Use Conventional Commits when creating messages:
   - `feat:` for user-facing functionality
   - `fix:` for bug fixes
   - `ci:` for CI/CD changes
   - `chore:` for setup, tooling, or maintenance
   - `docs:` for documentation-only changes
   - `test:` for test-only changes
6. Before committing, show the staged file list and verify expected checks for the change.
7. Push to the intended remote. If both `origin` and a fork exist, confirm which repository should receive the branch when intent is ambiguous.

## Guardrails

- Do not use destructive git commands without explicit permission.
- Do not mix unrelated fixes into the same commit.
- If a command fails due to permissions or network access, report the exact blocker and retry only with appropriate approval.
