---
name: bug-triage
description: "Use when investigating a reported bug in Habitus (frontend or backend) to reproduce it, isolate the root cause, and implement a minimal, regression-safe fix with a test."
---

# Bug Triage Skill

## Purpose

Turn a bug report into a verified root cause and the smallest safe fix.

## Workflow

1. Reproduce the issue: gather exact steps, role, condominium context, and expected vs. actual behavior.
2. Isolate scope: frontend, API, Application, Domain, Infrastructure, or database — narrow to the smallest failing unit.
3. Gather evidence: logs, failing request/response payloads, relevant SQL (use `postgres-ops` skill if data-related).
4. Form a root-cause hypothesis and confirm it with a focused repro (failing test or manual check) before fixing.
5. Implement the minimal fix — do not refactor unrelated code in the same change.
6. Add a regression test that fails before the fix and passes after.
7. Re-verify the original repro steps no longer fail.

## Guardrails

- Never mask a bug with a broad try/catch; fix the actual cause.
- Check whether the bug is a multi-condominium isolation or role-authorization defect before assuming it's a UI-only issue.
- Keep the fix scoped; file separate follow-ups for unrelated issues discovered along the way.

## Output

- Root cause explanation with evidence.
- Fix description and files changed.
- Regression test added.
- Verification steps and result.
