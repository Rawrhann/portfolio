# Portfolio Project — Agent Guidelines & Roles

This workspace hosts the source code for Marc Rohann M. Ching's personal online portfolio.

## Core Principles
1. **Content & Authenticity First**: Never invent projects, metrics, certifications, or experience. Use only verified details provided by the user or existing assets (such as `assets/resume.pdf`).
2. **Performance & Accessibility**: Target Lighthouse 95+ across Performance, Accessibility, Best Practices, and SEO. Respect `prefers-reduced-motion`, maintain WCAG AA contrast, and use semantic HTML landmarks.
3. **Clean Git Hygiene**: Work on feature branches for major changes, write clear commit messages, **commit and push to GitHub after every completed change**, and never force-push to `main` without explicit user approval.
4. **Asset Safety**: Preserve `assets/resume.pdf` and `assets/images/profile.png` unless explicitly asked to replace them.

## Specialized Agent Roles (for Subagents / Swarms)
When delegating work in this project, assign clear ownership:
- **Design & UI Architect**: Owns layout, typography, color tokens, responsive breakpoints, and interactive components.
- **Content & Copywriter**: Owns hero messaging, project case studies, experience summaries, and microcopy.
- **SEO & Accessibility Auditor**: Verifies semantic headings, ARIA labels, meta/OpenGraph tags, image `alt` text, and keyboard navigation.
- **DevOps & GitHub Maintainer**: Manages `README.md`, CI/CD workflows (`.github/workflows/`), GitHub Pages / hosting config, and `git`/`gh` operations.
