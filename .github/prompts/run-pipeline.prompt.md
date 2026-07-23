---
description: "Run the full Habitus delivery pipeline end-to-end for a feature or change request: requirements, solution design, backend, frontend, and test/validation, in strict order."
agent: "Orchestrator"
argument-hint: "Describe the feature or change request to deliver"
---

# Run Habitus Delivery Pipeline

Run the complete 5-stage pipeline for the request below, delegating each stage to its specialized agent in strict order, and only proceeding once each stage's output is validated.

## Request

Describe here the feature, change, or problem to deliver end-to-end.

## Pipeline

1. `requirements-architect` — analyze/create architecture & software requirements (traceability + quality criteria).
2. `fullstack-code-analyst` — analyze the codebase and decide the optimal implementation approach.
3. `senior-dotnet-developer` — implement and develop the backend.
4. `ux-frontend-designer` — implement and develop the frontend.
5. `bug-hunter` — test and validate system functionality end-to-end.

Follow the `pipeline-orchestration` skill for gating and reporting rules, and produce the final end-to-end report with one section per stage.
