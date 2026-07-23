---
name: habitus-context
description: "Use when you need a fast Habitus project context pack before coding or reviewing: architecture, roles, multi-condominium rules, and where to change code safely."
---

# Habitus Context Skill

## Purpose

Build a compact context snapshot before any implementation, review, or bug-fix task on Habitus.

## Workflow

1. Read `habitus/README.md` and relevant files under `habitus/docs/`.
2. Map affected layer(s): API, Application, Domain, Infrastructure, `habitus-web` (frontend), tests.
3. Confirm role rules (`Manager`, `Admin`, `Resident`) and tenant (condominium) boundaries relevant to the task.
4. Identify the exact files to touch and the tests that must run.
5. Check `habitus/docs/Requirements/` for existing requirements that relate to the task (for traceability).

## Output

- Relevant architecture map for the task.
- Risks to multi-condominium isolation or role authorization.
- Minimal implementation plan.
- Validation command list (e.g. `dotnet test habitus/src/Habitus.slnx`, `npm run build` in `habitus/src/habitus-web`).
