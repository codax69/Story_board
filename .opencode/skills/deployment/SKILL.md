---
name: deployment
description: Deploys the completed Ek Chhoti Si Kitaab project. Use when all 12 scenes pass QA and the project is ready for production build and hosting.
---

# Deployment

Builds and deploys the final production site.

## Trigger

Called by kitaab-builder after all 12 scenes pass the qa-pass checklist.

## What it does

1. Runs Vite production build.
2. Deploys to the chosen static host (Vite/Netlify/Vercel/GitHub Pages).
3. Sets `robots.txt: Disallow: /` — keeps the site out of search indices (per PRD privacy note).
4. Generates an unguessable URL slug for link privacy.
5. Confirms OG image renders correctly for link previews if the URL is shared.

## Privacy Requirements

- **Unlisted/unindexed link** — no search-engine indexing.
- Use an obscure/unguessable URL slug rather than a memorable one.
- No public gallery or sitemap entry.

## Reference

TRD §3.9 in @spec for deployment specs.
PRD §2.6 in @spec for privacy/ethics requirements.
@agent-skills section 2.9 for the full skill specification.
