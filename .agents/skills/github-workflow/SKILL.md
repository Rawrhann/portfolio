---
name: github-workflow
description: >-
  Use this skill when creating repositories, branching, committing, opening
  pull requests, or managing GitHub Pages via git and the GitHub CLI (gh).
---

# Git & GitHub CLI Workflow

## Common Commands
- Check status & branch: `git status` and `git branch -a`
- Create feature branch: `git checkout -b feat/<short-name>`
- Stage & commit: `git add -A && git commit -m "<type>: <concise summary>"`
- Push branch: `git push -u origin <branch>`
- Create new repo with `gh`: `gh repo create <name> --public --source=. --remote=origin --push`
- Open Pull Request: `gh pr create --fill`
- Check GitHub Actions runs: `gh run list --limit 5`
- View repo Pages settings: `gh api repos/{owner}/{repo}/pages`

## Safety Rules
- Never commit secrets, `.env` files, or API keys.
- Verify `.gitignore` covers `node_modules/`, `dist/`, `.next/`, `.astro/`, and OS junk files before committing.
