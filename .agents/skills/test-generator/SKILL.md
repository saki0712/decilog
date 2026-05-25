---
name: test-generator
description: Use when the user wants relevant test cases for a feature, bug fix, component, API route, utility, or review comment. Helps identify scenarios, choose the existing test framework, and create focused tests.
---

# Test Generator

Create tests that cover behavior and risk, not implementation trivia.

## Workflow

1. Identify the behavior under test and the risk introduced by the change.
2. Inspect existing test framework, scripts, naming conventions, and helper utilities.
3. If no test framework exists, propose a minimal framework choice before adding dependencies.
4. Generate focused test cases:
   - happy path
   - important edge cases
   - failure or validation cases
   - regression case for the reported bug
5. Prefer small tests near the code they cover unless the repository uses a different convention.
6. Run the relevant test command when available.

## Test Case Template

```md
Scenario:
Given:
When:
Then:
Risk covered:
```

## Rules

- Do not add a new test framework if the project already has one.
- Do not snapshot broad UI output unless the repository already relies on snapshots.
- Keep tests deterministic and independent from real external services.
- If tests cannot be run, state why.
