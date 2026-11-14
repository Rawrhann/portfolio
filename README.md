# Marc Rohann M. Ching — Personal Portfolio

A modern **IDE / Neovim / Catppuccin**-inspired developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Motion**, designed for Vercel deployment.

## Features

- **Catppuccin Mocha & Latte Themes:** Dark-first IDE aesthetic with an accessible light-mode toggle persisted in `localStorage`.
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Keyboard-navigable quick launcher to jump to sections, copy email, open resume, toggle theme, or visit GitHub/LinkedIn.
- **Responsive Across All Devices:** Mobile-first layout tested from `375px` mobile viewports to desktop displays.
- **Animation-Ready Architecture:** Reusable `MotionPrimitives` (`Reveal`, `StaggerGroup`, `StaggerItem`) respecting `prefers-reduced-motion`.
- **SEO & Accessibility:** App Router metadata, OpenGraph tags, `robots.ts`, `sitemap.ts`, semantic landmarks, and keyboard focus states.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 + Catppuccin CSS tokens
- **Animations:** Motion (`motion/react`)
- **Icons:** Lucide React
- **Deployment:** Vercel

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build & lint
npm run build
npm run lint
```

Open `http://localhost:3000` in your browser.

## Project Structure

```text
portfolio/
├── .agents/skills/          # Workspace agent skills (design, SEO/deploy, GitHub workflow)
├── AGENTS.md                # Agent guidelines and specialized roles
├── assets/                  # Original resume & portrait assets (preserved)
├── public/                  # Static files served at / (resume.pdf, images/profile.png)
└── src/
    ├── app/                 # Next.js App Router (layout, page, globals.css, robots, sitemap)
    ├── components/          # Navbar, Hero, CommandPalette, MotionPrimitives, PortfolioSections
    └── data/                # Verified portfolio content (portfolio.ts)
```

## Deployment (Vercel)

1. Push your branch to GitHub (`Rawrhann/portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new) — Next.js is auto-detected with zero extra configuration.
3. Every push to `main` triggers an automatic production deployment, and pull requests receive preview URLs.
