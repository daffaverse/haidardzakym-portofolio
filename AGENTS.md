# AGENTS.md — Antigravity Workspace Rules

This workspace builds the **Creative Portfolio of Haidar Dzaky Musyaffa** (16:9 PPT Deck + Interactive React.js Website).

## Mandatory Guardrails
1. **Protect `main` Branch:** `main` is auto-deployed to Vercel. Keep all development on `feat/creative-portfolio` (or feature branches) until the user explicitly requests merging to `main`.
2. **Consult Specifications First:**
   - Product & section architecture (6 main navbar sections + 4 routable project pages): see `PRD.md`.
   - Palette (**100% Light Canvas — NO black/dark-gray page or chip backgrounds**: `#F4F1EA` Warm Alabaster canvas, `#FAF8F4` bordered light cards/tech-chips, `#1B4332` Deep Cypress Green, `#111513` Ink typography, `#C86D3B` Burnished Copper macho accent), header-to-body separator line, clean barless footer, and bilingual (`en` default / `id` toggle) rules: see `DESIGN.md`.
3. **Single Data Source (`src/data/portfolioData.ts`):**
   - Never hardcode bio, experience, project descriptions, or image URLs directly in React components. Read everything from `src/data/portfolioData.ts`.
   - **Exclude SMA education & achievements** — include only **Universitas Sebelas Maret (UNS)** for formal education.
   - Parse `**...**` markdown markers into assertive `<strong>` elements with full contrast.
4. **Visual Elements Per Content View:**
   - Every content section/slide must support variable-aspect documentation photos (`landscape`, `portrait`, `square`) without distortion, official tech stack SVG logos (`public/portfolio/logos/tech/`), and company/institution logos (`public/portfolio/logos/companies/`).
   - Each of the 4 core projects (`market-dashboard`, `dollar-katalog`, `klinik`, `skinpal`) gets 1 dedicated page/slide and a clickable box thumbnail routing to its detail view / live web app.
5. **Design Engineering & Animation:**
   - Use sharp architectural corners (`rounded` / `rounded-md`), disciplined spacing, zero layout shift (`aspect-ratio` on media containers), and GPU-accelerated GSAP timelines (`transform`, `opacity`) with instant completion when `?print=true` or `prefers-reduced-motion` is active.
   - Leverage workspace skills in `.agents/skills/` (`portfolio-slide-and-web`, `asset-auto-replace`, `visual-qa-design-eng`) when implementing UI, syncing photos, or running visual QA.
