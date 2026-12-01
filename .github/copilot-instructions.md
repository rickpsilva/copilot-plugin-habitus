# Habitus Copilot Plugin — Workspace Instructions

This workspace is a Copilot customization plugin built to help develop the **Habitus** application: a multi-condominium management platform with a .NET 10 API backend, a React frontend, and PostgreSQL.

It can be opened alongside the Habitus repository or installed as a plugin. When working on application code, locate the Habitus repository root by finding the directory that contains `src/`, `docs/`, and `tests/`; do not assume the application is in a nested `habitus/` directory. The plugin repository contains the Copilot customization assets.

The folder layout follows the official [Copilot CLI plugin structure](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-creating#plugin-structure): `agents/` and `skills/` live at the plugin root (declared in `plugin.json`), not under `.github/`. Only VS Code-specific assets (`copilot-instructions.md`, `instructions/`, `prompts/`) stay under `.github/`, since those are not part of the CLI plugin component schema.

## About Habitus (target application)

- Resolve all `src/`, `docs/`, and `tests/` paths from the Habitus repository root, identified by those directories. The plugin and Habitus repositories may be sibling folders; do not assume a nested `habitus/` directory.

- Backend: `src/Habitus.Api`, `src/Habitus.Application`, `src/Habitus.Domain`, `src/Habitus.Infrastructure`
- Frontend: `src/habitus-web` (React + TypeScript)
- Database: PostgreSQL
- Tests: `tests/Habitus.Tests`, `tests/Habitus.Api.IntegrationTests`
- Requirements docs: `docs/Requirements` (filterable HTML with diagrams)
- Roles: `Manager`, `Admin`, `Resident`
- Core domain rule: **strict multi-condominium isolation** — no cross-tenant data leakage, ever.

## Core Rules For All Agents

- Keep changes scoped and minimal — smallest code that correctly solves the problem.
- Never compromise security or performance for brevity.
- Preserve role rules (`Manager`, `Admin`, `Resident`) and multi-condominium isolation.
- Prefer service/repository layers over controller-heavy or component-heavy logic.
- Apply relevant design patterns only when they reduce complexity — avoid speculative abstraction.
- Optimize backend code to run well on low-resource servers (limited CPU/RAM): async I/O, no unnecessary allocations, pagination over large in-memory loads, avoid heavy dependencies.
- Every behavior change ships with unit tests and, when relevant, updated documentation.
- Never hardcode secrets or connection strings.
- All customization content (agents, skills, instructions, prompts, docs) must be written in English.

## Plugin Entry Points

- CLI plugin manifest: `plugin.json` (points at the paths below; required for `copilot plugin install`)
- Custom agents: `agents/`
- Reusable skills: `skills/`
- File-scoped instructions (VS Code only, not a CLI plugin component): `.github/instructions/`
- Reusable prompts (VS Code only, not a CLI plugin component): `.github/prompts/`

## Agents Available

| Agent | Role |
|---|---|
| `orchestrator` | Runs the full delivery pipeline (requirements → design → backend → frontend → test) delegating to the other agents in order |
| `requirements-architect` | Creates/updates architecture & software requirements with traceability, quality criteria, and diagrams |
| `fullstack-code-analyst` | Analyzes existing frontend + backend code and proposes optimal, prioritized improvements |
| `senior-dotnet-developer` | Implements backend (.NET) features using best practices, design patterns, unit tests, and documentation |
| `ux-frontend-designer` | Implements frontend (React) features/UI preserving responsive, consistent, async UX |
| `bug-hunter` | Investigates, reproduces, and fixes bugs across the stack |

See each agent file under `agents/` for its detailed persona, constraints, and skills.
