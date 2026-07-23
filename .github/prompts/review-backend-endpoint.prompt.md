---
description: "Review a Habitus backend endpoint end-to-end (controller, service, repository, DTOs, auth, and tests)."
agent: "Fullstack Code Analyst"
---

# Review Backend Endpoint

Goal: perform a focused code review of one endpoint and return actionable findings.

Input:

- Endpoint route
- Expected behavior
- Role and condominium scope constraints

Checklist:

1. Validate controller route, model binding, and status codes.
2. Validate authorization and role checks.
3. Validate condominium boundary checks.
4. Validate service-level business rules.
5. Validate repository query behavior and performance.
6. Validate DTO mapping and response payload.
7. Validate tests and identify missing scenarios.

Output format:

1. Findings by severity (high to low).
2. Risks and regression notes.
3. Minimal patch plan.
