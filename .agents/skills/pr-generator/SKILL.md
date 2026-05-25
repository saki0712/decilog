---
name: pr-generator
description: Use when the user wants to create, refine, or review a pull request title and description from local commits, diffs, issue context, or review comments.
---

# PR Generator

Generate clear PR content that makes review easy.

## Inputs to Gather

1. Current branch and target branch.
2. Commit list since the base branch.
3. Changed files and a concise diff summary.
4. Issue requirements, acceptance criteria, and review comments if available.
5. Verification commands that were run and their results.

## Output Format

Use this structure unless the repository already has a PR template:

```md
## Summary

- ...

## Changes

- ...

## Verification

- [x] `npm run lint`
- [x] `npm run build`

## Notes

- ...
```

## Rules

- Keep the title aligned with Conventional Commits when possible.
- Mention user-visible behavior separately from tooling-only changes.
- Do not claim tests or checks passed unless they were actually run.
- If checks were not run, say so explicitly.
