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
| 1 | Analyze/create architecture & software requirements (traceability + quality criteria) | `Requirements Architect` |
| 2 | Analyze the codebase and decide the optimal implementation approach | `Fullstack Code Analyst` |
| 3 | Implement and develop the backend | `Senior .NET Developer` |
| 4 | Implement and develop the frontend | `UX Frontend Designer` |
| 5 | Test and validate system functionality | `Bug Hunter` (with `Senior .NET Developer` for any missing unit tests) |

## Workflow

1. Select the smallest workflow matching the request. Full pipeline is for end-to-end or genuinely cross-layer changes; isolated bugs, backend-only, frontend-only, requirements-only, and design-only tasks use only their owning stages and necessary validation.
2. Create todos only for selected stages and run them in order.
3. Pass forward relevant validated context only; avoid repeating unrelated repository analysis in each stage.
4. Treat empty, intent-only, incomplete output, and tool errors as failed delegation. Retry once with a narrower task; if it fails again, use the orchestrator's tools as a clearly disclosed, validated fallback.
5. Inspect implementation diffs and tests. Preserve pre-existing user changes and restore only unintended edits made during the current stage.
6. Report only selected stages. State unavailable tools and unperformed checks explicitly.

## Output

- Final report with one section per stage: what was done, files/requirements touched, and validation result.
- Overall pass/fail status for the pipeline.
- Follow-ups or risks identified during any stage.
