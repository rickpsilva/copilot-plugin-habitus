---
name: pipeline-orchestration
description: "Use when running the full Habitus delivery pipeline across requirements, solution design, backend implementation, frontend implementation, and testing/validation, delegating each stage to its specialized agent in strict order."
---

# Pipeline Orchestration Skill

## Purpose

Coordinate a multi-agent, multi-stage delivery pipeline for a Habitus feature or change request, end to end.

## Pipeline Stages

| Step | Goal | Agent |
|---|---|---|
| 1 | Analyze/create architecture & software requirements (traceability + quality criteria) | `requirements-architect` |
| 2 | Analyze the codebase and decide the optimal implementation approach | `fullstack-code-analyst` |
| 3 | Implement and develop the backend | `senior-dotnet-developer` |
| 4 | Implement and develop the frontend | `ux-frontend-designer` |
| 5 | Test and validate system functionality | `bug-hunter` (with `senior-dotnet-developer` for any missing unit tests) |

## Workflow

1. Create a todo list with the 5 stages before starting.
2. Execute stages strictly in order — do not start a stage until the previous one produced a usable output.
3. Before invoking the next stage's agent, pass forward the relevant output of prior stages (requirements IDs, design decisions, files changed) as context.
4. Mark each todo item complete only after its stage's output is validated (e.g., requirements exist and are traceable; design decision is clear; code builds; tests pass).
5. If a later stage reveals a gap in an earlier stage (e.g., missing requirement, wrong design assumption), loop back to that stage's agent instead of improvising in the current stage.
6. After stage 5, compile a single end-to-end summary.

## Output

- Final report with one section per stage: what was done, files/requirements touched, and validation result.
- Overall pass/fail status for the pipeline.
- Follow-ups or risks identified during any stage.
