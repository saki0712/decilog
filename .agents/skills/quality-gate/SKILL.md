---
name: quality-gate
description: Use before merge, before PR handoff, or when the user asks if work is ready. Checks repository cleanliness, scope, lint, type check, build, tests when available, and documentation/readiness risks.
---

# Quality Gate

Check whether a branch is ready to merge or hand off for review.

## Required Checks

1. Confirm the worktree state with `git status --short`.
2. Confirm the diff matches the stated task and does not include unrelated changes.
3. Run lint if the project defines it.
4. Run type check if the project defines it. If there is no script, use the project compiler directly when safe, for example `npx tsc --noEmit`.
5. Run build if the project defines it.
6. Run tests if a test script or test framework is present.
7. Check for generated-file side effects after verification commands.

## Reporting

Return a concise readiness report:

```md
Ready: yes/no

Checks:

- lint: passed/failed/not available
- type check: passed/failed/not available
- build: passed/failed/not available
- tests: passed/failed/not available

Risks:

- ...
```

## Merge Blockers

Treat these as blockers:

- Failing lint, type check, build, or tests.
- Unexplained generated-file changes.
- Secrets or `.env` files in the diff.
- Unrelated code mixed into the branch.
- Missing verification for a high-risk change.
