---
name: unit-testing-dotnet
description: "Use when creating or updating unit tests for Habitus .NET code. Covers xUnit conventions, AAA structure, mocking, and required coverage for role/tenant authorization paths."
---

# .NET Unit Testing Skill

## Purpose

Ensure every backend behavior change ships with focused, reliable unit tests.

## Conventions

- Tests live in `habitus/tests/Habitus.Tests` (unit) or `habitus/tests/Habitus.Api.IntegrationTests` (integration).
- Name tests `MethodName_State_ExpectedBehavior`.
- Follow Arrange-Act-Assert (AAA), one logical assertion focus per test.
- Mock dependencies (repositories, external services) instead of hitting real infrastructure in unit tests.

## Required Coverage

- Happy path for the changed behavior.
- Authorization failure per role where relevant (`Manager`, `Admin`, `Resident`).
- Multi-condominium boundary: request/query scoped to a condominium the caller does not belong to must be denied or filtered out.
- Input validation failures (invalid/missing data).
- Edge cases identified during implementation (empty lists, null references, boundary values).

## Workflow

1. Identify the class/method under test and its dependencies.
2. Write/extend tests covering the list above.
3. Run `dotnet test habitus/src/Habitus.slnx` and fix failures.
4. Report any coverage gaps that require follow-up.

## Output

- List of tests added/changed with one-line purpose each.
- Test run result (pass/fail summary).
- Remaining coverage gaps, if any.
