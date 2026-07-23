---
applyTo: "habitus/src/Habitus.Api/**/*.cs,habitus/src/Habitus.Application/**/*.cs,habitus/src/Habitus.Domain/**/*.cs,habitus/src/Habitus.Infrastructure/**/*.cs,habitus/tests/Habitus.Tests/**/*.cs"
description: "Use when implementing API endpoints, services, repositories, entities, DTOs, auth, or tests in the Habitus .NET backend."
---

# Habitus Backend Instructions

## Design

- Keep controllers thin: validate input, call application services, map HTTP responses.
- Place business rules in application services, not controllers or entities.
- Keep domain entities focused and consistent with EF Core mappings.
- Apply a design pattern (Strategy, Factory, Decorator, Mediator, Repository/Unit of Work) only when it removes real duplication or complexity — avoid speculative abstraction.

## Security

- Enforce role authorization (`Manager`, `Admin`, `Resident`) and condominium scope checks on every tenant-aware operation.
- Validate `CondominiumId` access server-side for all tenant-aware operations; never trust client-supplied scope alone.
- Do not expose internal exceptions or stack traces to API consumers.
- Never hardcode secrets or connection strings.

## Performance & Resource Efficiency

- Use async data access paths end-to-end; never block on async code.
- Avoid N+1 queries; use explicit `Include`/`Select` projections.
- Paginate list endpoints and repository queries; never load unbounded collections into memory.
- Keep migrations deterministic and review generated SQL impact before applying.
- Prefer the .NET standard library over adding new third-party dependencies.

## Tests

- Update or add tests in `habitus/tests/Habitus.Tests` for every changed behavior.
- Cover both the happy path and authorization/tenant-scope/validation failures.
