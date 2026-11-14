---
name: portfolio-design
description: >-
  Use this skill when designing, building, or refactoring the portfolio UI,
  layout, typography, color system, animations, or responsive components.
---

# Portfolio Design & UI Workflow

Follow these steps whenever building or updating visual sections of the portfolio:

## 1. Visual Hierarchy & Layout
- Establish a clear typographic scale (Display, H1-H3, Body, Caption) with comfortable line lengths (`60-75ch` for prose).
- Maintain consistent spacing tokens (e.g., 4px/8px grid) and generous whitespace between sections.
- Ensure mobile-first responsiveness across `375px`, `768px`, `1024px`, and `1440px+`.

## 2. Color, Contrast & Themes
- Define semantic CSS custom properties / theme tokens (`--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--border`).
- Verify WCAG AA contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text and UI controls) in both dark and light modes if dual-theme is enabled.

## 3. Motion & Interactivity
- Keep animations purposeful and GPU-composited (`transform`, `opacity`).
- Always wrap non-essential animations in `@media (prefers-reduced-motion: no-preference)`.
- Ensure every interactive element (buttons, links, filters, modals, theme toggle) has visible `:focus-visible` states and works with keyboard navigation (`Tab`, `Enter`, `Escape`).

## 4. Verification
- Inspect rendered pages in a browser at desktop and mobile viewports.
- Confirm zero horizontal overflow and zero console errors.
