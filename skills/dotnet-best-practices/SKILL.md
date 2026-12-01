---
name: dotnet-best-practices
description: "Use when writing or reviewing .NET/C# code for the Habitus backend to apply SOLID principles, appropriate design patterns, minimal-footprint code, and resource-efficient patterns suited for low-resource servers."
---

# .NET Best Practices Skill

## Purpose

Guide implementation and review of Habitus backend .NET code so it is correct, secure, minimal, and cheap to run. Check the target framework in the project before choosing APIs.

## Design Principles

- Apply SOLID; favor composition and dependency injection over inheritance.
- Use a design pattern only when it removes duplication or complexity (Strategy, Factory, Decorator, Mediator, Repository/Unit of Work). Avoid speculative abstractions (YAGNI).
- Keep controllers thin: bind/validate input, call an application service, map the HTTP response.
- Put business rules in the Application layer; keep Domain entities focused and consistent with EF Core mappings.
- Prefer immutable DTOs/records for data transfer.

## Resource Efficiency (low-resource servers)

- Use `async`/`await` end-to-end; never block on async code (`.Result`, `.Wait()`).
- Avoid unnecessary allocations: prefer `IEnumerable`/streaming over materializing large lists, reuse buffers only when it measurably matters (don't over-optimize prematurely).
- Always paginate list endpoints and repository queries; never load an entire table into memory.
- Avoid N+1 queries; use explicit `Include`/projection (`Select`) to fetch only needed columns.
- Prefer built-in/minimal dependencies over heavy third-party libraries when the standard library suffices.
- Enable response compression and caching (`IMemoryCache`/HTTP caching) for expensive, safe-to-cache reads only.

## Security

- Enforce role authorization (`Manager`, `Admin`, `Resident`) and condominium-scope checks on every tenant-aware operation.
- Validate all inputs at the API boundary; never trust client-provided `CondominiumId` without cross-checking the authenticated user's scope.
- Never expose internal exceptions, stack traces, or connection strings to API consumers; log details server-side only.
- Use parameterized queries (EF Core handles this by default) — never string-concatenate SQL.

## Workflow

1. Load the `habitus-context` skill output for the task.
2. Identify the minimal set of files/layers to change.
3. Implement using the principles above.
4. Hand off to the `unit-testing-dotnet` skill for test coverage and `technical-documentation` skill for docs.

## Output

- Implementation summary with files touched and rationale.
- Design pattern(s) used and why (or why none were needed).
- Resource/security considerations applied.
