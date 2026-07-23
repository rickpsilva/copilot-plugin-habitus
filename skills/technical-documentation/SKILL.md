---
name: technical-documentation
description: "Use when generating or updating documentation for Habitus after implementing a change: XML doc comments, README updates, and architecture decision notes."
---

# Technical Documentation Skill

## Purpose

Keep Habitus documentation accurate and useful without over-documenting.

## Workflow

1. Add XML doc comments (`/// <summary>`) to new public types/members whose purpose is not obvious from the name.
2. Update the relevant `README.md` section if the change affects setup, commands, or architecture.
3. For non-trivial design decisions (new pattern, trade-off, cross-cutting change), add a short note under `habitus/docs/` describing: context, decision, consequences.
4. If the change relates to a tracked requirement, update its traceability links in `habitus/docs/Requirements/`.

## Guardrails

- Do not create new documentation files for trivial or self-explanatory changes.
- Prefer concise, scannable content (bullet points, short sections) over long prose.
- Never document secrets, credentials, or internal-only infrastructure details in files committed to the repo.

## Output

- List of documentation files created/updated.
- Summary of what was documented and why.
