---
name: postgres-ops
description: "Use when you need safe PostgreSQL diagnostics for Habitus: connectivity, schema inspection, migration checks, and query triage."
---

# PostgreSQL Operations Skill

## Purpose

Investigate Habitus database state safely and provide actionable, evidence-based remediation.

## Guardrails

- Default to read-only SQL.
- Never run destructive SQL (`DROP`, `DELETE`, `TRUNCATE`, `UPDATE`) unless the user explicitly requests it and confirms.
- Never expose credentials or secrets in output.
- Always filter/verify by `CondominiumId` when inspecting tenant-scoped tables.

## Workflow

1. Verify service health and connection details (`docker compose`, `appsettings*.json`).
2. Inspect schema/migrations state (EF Core migrations history table).
3. Reproduce the problem with focused, read-only queries.
4. Correlate API behavior with database evidence.
5. Propose a minimal fix and a rollback-safe validation plan.

## Output

- Root cause candidates with evidence.
- SQL checks used.
- Safe fix plan and verification steps.
