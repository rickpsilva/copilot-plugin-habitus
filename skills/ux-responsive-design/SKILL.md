---
name: ux-responsive-design
description: "Use when designing or implementing Habitus frontend UI to guarantee a responsive, mobile-friendly, accessible, and non-blocking (async) user experience while preserving the existing visual language."
---

# UX & Responsive Design Skill

## Purpose

Keep the Habitus UI visually consistent, responsive, accessible, and pleasant to use on both desktop and mobile.

## Principles

- Reuse existing design tokens/components before introducing new styles; do not diverge from the current visual language.
- Design mobile-first; verify layout at common breakpoints (mobile, tablet, desktop).
- Every async screen must show loading, empty, and error states — never a blank or frozen UI.
- Never block the main thread or user interaction while a request is in flight; use optimistic UI or disabled states with feedback instead of freezing the page.
- Respect touch target sizes and readable font scaling on small screens.
- Meet basic accessibility expectations: sufficient color contrast, semantic HTML, keyboard navigability, ARIA labels for icon-only controls.
- Preserve role-based UX (`Manager`, `Admin`, `Resident`) and multi-condominium selection/filtering flows.

## Workflow

1. Load `habitus-context` to confirm affected pages/components and role/tenant behavior.
2. Identify existing components/patterns to reuse in `src/habitus-web/src`.
3. Implement responsively. Verify at mobile, tablet, and desktop widths only when a browser or equivalent viewport tool is available; otherwise inspect responsive rules and report visual verification as not performed.
4. Verify all async states (loading/empty/error) are implemented.
5. Confirm no regression to layout consistency elsewhere in the app.

## Output

- Summary of UI/UX changes.
- Responsive checks performed and breakpoints covered, or an explicit note that visual verification was unavailable.
- Confirmation of async states (loading/empty/error) covered.
- Any accessibility considerations addressed.
