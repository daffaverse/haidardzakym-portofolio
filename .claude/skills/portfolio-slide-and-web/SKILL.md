---
name: portfolio-slide-and-web
description: >-
  Use this skill when building, converting, or updating slides (16:9 PPT mode) and interactive React web pages/routes for Haidar's creative portfolio, including GSAP choreography and project detail routing.
---

# Portfolio Slide-to-Web Builder Skill

Follow this workflow whenever implementing UI sections, PPT deck views, or React routes.

## 1. Read Context & Single Source of Truth
1. Inspect `src/data/portfolioData.ts` first — all 6 navbar sections (`home`, `profile`, `experience`, `projects`, `achievements`, `certifications`) and 4 core projects (`market-dashboard`, `dollar-katalog`, `klinik`, `skinpal`) are typed there.
2. Check `DESIGN.md` for color tokens (`obsidian`, `alabaster`, `brand-forest`, `accent-copper`) and alternating dark/cream slide rhythm.

## 2. Dual-Mode Layout Pattern (PPT 16:9 + Responsive Web)
- Build each slide/section as a modular `<SlideFrame theme="dark" | "light" id="...">` component:
  - **In `?mode=deck` (PPT Presentation / Export Mode):** Lock viewport to `aspect-[16/9]` (`1920x1080` logical grid), keyboard arrow navigation (`ArrowRight` / `ArrowLeft`), and zero scroll overflow inside slides.
  - **In Standard Web Mode:** Allow natural vertical flow or routed section views (`/profile`, `/experience`, `/projects`, `/projects/:slug`, `/achievements`, `/certifications`) via the persistent top pill `<Navbar />`.

## 3. Mandatory Per-Slide Visual Checklist
Before marking any content slide/page complete, verify all 4 required elements are rendered:
- [ ] **Assertive Bold Copy:** Rendered via `<RichBoldText />` parsing `**...**` segments.
- [ ] **Variable Documentation Photos:** Adaptive bento frames honoring `aspectHint` (`landscape`, `portrait`, `square`, `contain`).
- [ ] **Tech Stack Logos:** Official SVGs resolved via `TECH_LOGOS` map in `portfolioData.ts`.
- [ ] **Institution / Company Logo:** Rendered cleanly next to the organization/university header.
- [ ] **Project Route Thumbnail (Section 4 only):** Interactive clickable preview box linking to `/projects/:slug` and live external URL.

## 4. Validation
Run `npm run build` and `npm run lint` to confirm zero broken imports or JSX issues.
