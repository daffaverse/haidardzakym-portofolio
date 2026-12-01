# CLAUDE.md — Creative Portfolio (Haidar Dzaky Musyaffa)

> Primary engineering context for AI coding agents. Read `PRD.md` for product scope and `DESIGN.md` for color psychology, typography, and motion rules.

## 1. Project Identity & Branch Safety (CRITICAL)
- **Owner:** Haidar Dzaky Musyaffa (Informatics UNS — Software Developer, Laravel/React/FastAPI, Cloud & DevOps).
- **Git Branch Rule:** `main` is live on Vercel (`Coming Soon` page). **NEVER commit or push directly to `main`** until explicit final release approval. Always work on `feat/creative-portfolio` (or dedicated feature branches).
- **Dual-Output Goal:**
  1. **PPT / Slide Deck First (`16:9` / `1920x1080`):** Editorial poster-style slides ready for presentation/PDF/PPTX export.
  2. **Interactive React Web App:** Full routed website (`/`, `/profile`, `/experience`, `/projects`, `/projects/:slug`, `/achievements`, `/certifications`) powered by **React 19 + Vite 8 + Tailwind CSS + GSAP**.

## 2. Core Commands
- `npm run dev` — Start Vite local dev server (`http://localhost:5173`)
- `npm run build` — Build production bundle into `dist/`
- `npm run lint` — Run `oxlint` static checks
- `npx grab@latest init` — Enable **React Grab** in dev mode for point-and-click browser-to-component inspection
- `npx playwright test` — Run E2E route checks & 16:9 slide visual snapshots (once Playwright suite is initialized)

## 3. Single Source of Truth & Auto-Replace Assets
- **Data Layer:** All text, CV facts, project routes, bold emphasis (`**keyword**`), company logo paths, tech stack icon keys, and documentation photo slots MUST live in `src/data/portfolioData.ts`. Never hardcode portfolio copy inside JSX components.
- **Content Exclusion:** **Do NOT include high school (SMA IT DQM) education or high school achievements.** Focus strictly on **Universitas Sebelas Maret (UNS)** and professional/technical credentials.
- **Asset Pipeline:** User photos and company logos live under `public/portfolio/{portraits,education,experience,projects,achievements,certifications,logos}/`. Dropping a real image with the matching filename (or updating `portfolioData.ts` via the `asset-auto-replace` skill) automatically replaces placeholder graphics.

## 4. Design Engineering Non-Negotiables
1. **100% Light Canvas (`Light Architectural Forest & Forge` — NO Dark/Gray Backgrounds):**
   - **Never use black or dark-gray backgrounds** for pages, slides, cards, footers, or tech stack chips.
   - Main Page/Slide Canvas: Warm Alabaster (`#F4F1EA`); Card & Tech-Chip Surface: Soft Ivory (`#FAF8F4` / translucent) with crisp visible border (`#C9C3B5` or `#2D6A4F`); Primary Poster Green: Deep Cypress (`#1B4332`); Primary Text/Bold Ink: `#111513`; **Macho Focal Accent: Burnished Copper (`#C86D3B` / `#B25624`)**.
   - Always render a clean **header guide line** separating the top Navbar/Header zone from the page/slide body, and keep footers clean without heavy background bars.
2. **Bilingual Architecture (`EN` Default + `ID` Switchable):**
   - All content in `src/data/portfolioData.ts` must provide **100% clean English (`en`) as the default** (zero mixed Indonesian strings in `en`) and **natural, high-quality Indonesian (`id`)** for instant conversion/switching.
2. **Typography & Assertive Bolding:**
   - Display headlines: `Oswald` / `Anton` uppercase condensed.
   - Body copy: `Plus Jakarta Sans` — render `**bold**` segments from `portfolioData.ts` as `font-bold` high-contrast text so key metrics, stacks, and outcomes stand out decisively.
   - Technical tags/indices: `JetBrains Mono` (never use feminine cursive/script fonts).
3. **Mandatory Elements Per Section:**
   - Variable-aspect documentation photos (`aspectHint`: portrait/landscape/square — never stretch; use adaptive bento frames).
   - Official SVG tech stack logos (`public/portfolio/logos/tech/`).
   - Institution / company logos (`public/portfolio/logos/companies/`).
4. **GSAP & Export Compatibility:**
   - Animate only GPU-friendly properties (`transform`, `opacity`, `clipPath`) using `@gsap/react` (`useGSAP`).
   - Respect `prefers-reduced-motion` and `?print=true` (jump timelines to `.progress(1)` for clean 16:9 PDF/PPT capture).
