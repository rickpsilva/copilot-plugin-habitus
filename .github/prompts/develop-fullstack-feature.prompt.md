---
description: "Develop a new Habitus feature end-to-end (Web + API + Application + Domain + Infrastructure) with multi-condominium security, role rules, unit tests, and documentation."
agent: "Senior .NET Developer"
---

# Develop Full-Stack Feature (Habitus)

Act as a senior full-stack engineer and implement the requested feature end-to-end in the Habitus project. For frontend-heavy work, hand off to the `UX Frontend Designer` agent; for requirements gaps, hand off to `Requirements Architect`.

Architecture context:

- Frontend: `habitus/src/habitus-web`
- Backend API: `habitus/src/Habitus.Api`
- Application: `habitus/src/Habitus.Application`
- Domain: `habitus/src/Habitus.Domain`
- Infrastructure: `habitus/src/Habitus.Infrastructure`
- Tests: `habitus/tests/Habitus.Tests` and/or `habitus/tests/Habitus.Api.IntegrationTests`

## Input

- Feature name:
- Business goal:
- Roles involved (Manager, Admin, Resident):
- Access rules per role:
- Condominium isolation rules:
- New/changed endpoints:
- New/changed frontend pages/components:
- Data/migration requirements:
- Acceptance criteria:

## Mandatory Rules

1. Preserve multi-condominium isolation on every read and write.
2. Never return or expose data from another condominium to Admin/Resident.
3. Validate role and scope in the controller and reinforce it in the service.
4. Keep controllers thin; business rules live in the Application layer.
5. Keep backend DTOs and frontend types aligned.
6. Never introduce hardcoded secrets.
7. Keep changes minimal and focused.
8. Include tests for both success paths and authorization/scope failures.

## Expected Execution

1. Survey existing code and identify the files to change.
2. Propose a short implementation plan per layer.
3. Implement changes in Domain, Application, Infrastructure, API, and Web as needed.
4. Ensure condominium-id and role filters are enforced across affected flows.
5. Add or update tests.
6. Validate build/tests and report results.
7. Produce documentation with flow diagrams and design decisions when relevant.

## Required Output

Return the response in 5 sections:

1. Summary of the implemented solution
2. List of changed files (with a brief reason per file)
3. Security and scope rules applied
4. Tests executed and results
5. Risks, limitations, and next steps

## Quality Criteria

- Clear code, no unnecessary duplication.
- No regressions in Manager/Admin/Resident permissions.
- No regressions in condominium isolation.
- Useful error messages for the user and useful logs for diagnostics.

## Important Note

If a functional rule is ambiguous, do not silently invent behavior: state the assumption explicitly and apply the safer default (deny by default outside the condominium scope).
