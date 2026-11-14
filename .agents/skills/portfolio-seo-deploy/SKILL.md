---
name: portfolio-seo-deploy
description: >-
  Use this skill when configuring SEO metadata, OpenGraph tags, performance
  optimizations, or deploying the portfolio to GitHub Pages or another host.
---

# Portfolio SEO, Performance & Deployment Checklist

## 1. Essential SEO & Social Metadata
- Unique `<title>` and `<meta name="description">` tailored to the user's name and role.
- OpenGraph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`) and Twitter Card tags.
- Canonical `<link rel="canonical" ...>` URL.
- Custom favicon (`favicon.ico` / `icon.svg` / `apple-touch-icon.png`).
- `robots.txt` and `sitemap.xml` at the site root.

## 2. Performance & Media
- Serve optimized images (WebP/AVIF or compressed PNG/JPG) with explicit `width` and `height` to prevent layout shift (CLS).
- Lazy-load below-the-fold images (`loading="lazy"`).
- Preconnect/self-host fonts cleanly with `font-display: swap`.

## 3. Deployment Verification
- Confirm build outputs cleanly with zero broken relative paths (especially important for GitHub Pages project subpaths like `/portfolio/`).
- Verify CI/CD workflow in `.github/workflows/` triggers on `main` and publishes without errors.
