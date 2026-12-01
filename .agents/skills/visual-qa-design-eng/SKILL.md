---
name: visual-qa-design-eng
description: >-
  Use this skill when performing Design Engineering QA, setting up React Grab (grab@latest), fetching up-to-date library docs via Context7, or running Playwright visual/route checks and 16:9 PPT PDF exports.
---

# Design Engineering & Visual QA Skill

Use this runbook to maintain high craft across layout, typography, motion, and slide export.

## 1. React Grab (`grab@latest`) Setup
- Run `npx grab@latest init` when wiring the interactive React dev workflow so the user can hover any element in `localhost:5173` and copy exact component/line context.
- Ensure any dev-only helper is tree-shaken or gated behind `import.meta.env.DEV` so production builds remain lean.

## 2. Up-to-Date Docs via Context7
- Before using unfamiliar APIs in **React 19**, **React Router v7**, **GSAP (`@gsap/react`)**, or **Tailwind CSS**, query **Context7** MCP (`resolve-library-id` -> `get-library-docs`) rather than guessing deprecated patterns.

## 3. Playwright Visual & Export Checks
1. **Desktop / PPT Slide Viewport (`1920x1080`):**
   - Open `?mode=deck&print=true` and verify zero text clipping, zero horizontal scrollbar, and crisp contrast between regular muted text and `**bold**` focal phrases.
   - Verify every image (`<img>`) has `naturalWidth > 0` (no broken asset paths).
2. **Mobile Responsive Web Viewport (`390x844`):**
   - Open standard routes (`/`, `/profile`, `/experience`, `/projects`, `/projects/market-dashboard`, `/achievements`, `/certifications`) and verify navbar navigation and bento photo stacking.
3. **PDF / Slide Export:**
   - Use Playwright `page.pdf({ width: '1920px', height: '1080px', printBackground: true })` on `?mode=deck&print=true` to generate a pixel-accurate presentation deck directly from the React source.
