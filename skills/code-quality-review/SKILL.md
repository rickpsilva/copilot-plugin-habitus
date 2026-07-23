---
name: code-quality-review
description: "Use when reviewing Habitus code across both frontend (React) and backend (.NET) to identify architecture, performance, security, and maintainability improvements, and to prioritize recommendations."
---

# Code Quality Review Skill

## Purpose

Produce a focused, prioritized improvement analysis spanning the full stack — not a rewrite, a ranked list of actionable findings.

## Backend Checklist

- Controllers thin; business rules in Application layer.
- Dependency injection used correctly (no service locator, no `new` of dependencies inside classes).
- No N+1 queries; queries project only needed columns; lists are paginated.
- Exceptions handled centrally; no internal details leak to API responses.
- Role/condominium checks present on every tenant-aware endpoint.

## Frontend Checklist

- Components reused instead of duplicated per page.
- API calls isolated under `src/habitus-web/src/api`; types aligned with backend DTOs.
- State ownership is explicit (local/context/server-fetch), no redundant state.
- Loading/empty/error states present for async views.
- No unnecessary re-renders or oversized bundles from unneeded dependencies.

## Cross-Cutting Checklist

- DTO ↔ TypeScript type contracts match.
- No hardcoded secrets/URLs; configuration externalized.
- Multi-condominium isolation preserved end-to-end (API query → service → UI).

## Workflow

1. Load `habitus-context` for architecture map.
2. Walk the checklists above against the code in scope.
3. Rank findings by severity (High/Medium/Low) and estimated impact vs. effort (small/medium/large change).
4. Propose the smallest change that addresses each High finding.

## Output

- Findings table: Severity | Area | Description | Recommendation.
- Prioritized action list (High findings first).
- Notes on any finding requiring a larger, separately-planned change.
