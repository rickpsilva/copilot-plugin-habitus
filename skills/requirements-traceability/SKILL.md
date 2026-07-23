---
name: requirements-traceability
description: "Use when creating or updating Habitus architecture/software requirements with full traceability (requirement → design → implementation → test) and explicit quality criteria, producing a filterable HTML catalog with diagrams under docs/Requirements."
---

# Requirements Traceability Skill

## Purpose

Maintain a single source of truth for Habitus requirements ISO/IEC 12207 that is easy to filter, review, and trace to design, code, and tests.

## Requirement Schema

Each requirement is one entry with these fields:

| Field | Notes |
|---|---|
| `id` | `REQ-<MODULE>-<seq>`, e.g. `REQ-BILLING-001` |
| `title` | Short, unambiguous statement |
| `type` | `Functional` or `Non-Functional` |
| `module` | e.g. `Billing`, `Auth`, `Condominium`, `Residents` |
| `priority` | `High`, `Medium`, `Low` |
| `status` | `Draft`, `Approved`, `Implemented`, `Verified`, `Deprecated` |
| `description` | Clear statement of the need, no implementation detail |
| `acceptanceCriteria` | Testable bullet list (Given/When/Then style preferred) |
| `roles` | Which of `Manager`/`Admin`/`Resident` are affected |
| `relatedRequirements` | IDs of related/dependent requirements |
| `designRefs` | Links/paths to design docs or ADRs |
| `implementationRefs` | File paths/PRs implementing it |
| `testRefs` | Test file paths/test names covering it |
| `diagram` | Optional Mermaid definition (architecture, sequence, ER, etc.) |

## Quality Criteria (apply to every requirement)

- **Clear**: one interpretation only, no vague terms ("fast", "user-friendly").
- **Testable**: acceptance criteria can be verified by a test or manual check.
- **Consistent**: does not contradict another requirement (check `relatedRequirements`).
- **Traceable**: has (or explicitly lacks, with reason) links to design, implementation, and test.
- **Scoped**: respects multi-condominium isolation and role rules where applicable.

## Workflow

1. Load `habitus-context` for the affected module/architecture.
2. Elicit or extract the requirement from the request, existing code, or docs.
3. Assign an `id` following the schema; check `relatedRequirements` for conflicts/duplicates.
4. Fill every field; do not leave `acceptanceCriteria` empty.
5. If architecture-level, add/update a Mermaid diagram (`diagram` field) — container/component diagram for structure, sequence diagram for flows, ER diagram for data model changes.
6. Update `habitus/docs/Requirements/requirements-data.js` (append/edit the entry in the `REQUIREMENTS` array).
7. If `habitus/docs/Requirements/index.html` does not exist yet, copy it and `requirements-data.js` from [./assets/index.template.html](./assets/index.template.html) and [./assets/requirements-data.template.js](./assets/requirements-data.template.js).
8. Update `implementationRefs`/`testRefs` as later pipeline stages produce code and tests (traceability must stay current, not just at creation time).

## Output

- List of requirement IDs created/updated with a one-line summary each.
- Traceability gaps (missing design/implementation/test refs) called out explicitly.
- Confirmation that `docs/Requirements/index.html` reflects the current data.
