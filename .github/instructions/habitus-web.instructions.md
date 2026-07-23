---
applyTo: "habitus/src/habitus-web/src/**/*.{ts,tsx,css}"
description: "Use when implementing React pages, components, hooks, API clients, and styles for the Habitus web app."
---

# Habitus Frontend Instructions

## Functional Rules

- Preserve role-based UX behavior for `Manager`, `Admin`, and `Resident`.
- Preserve multi-condominium filtering and selection flows.
- Keep API contracts aligned with backend DTOs.

## Architecture

- Prefer reusable components over duplicated page logic.
- Keep API requests isolated under `src/habitus-web/src/api`.
- Keep state ownership explicit (local state, context, or server fetch) — avoid redundant state.

## UX

- Provide loading, empty, and error states for every async screen.
- Never block UI interactions during long-running requests; use disabled/optimistic states with feedback instead.
- Design mobile-first and verify responsive behavior at mobile, tablet, and desktop widths.
- Reuse existing design tokens/components before introducing new visual patterns.
- Meet basic accessibility expectations: contrast, semantic HTML, keyboard/ARIA support for icon-only controls.
