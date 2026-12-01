---
paths:
  - "src/**/*"
  - "scripts/**/*"
  - "tailwind.config.*"
  - "index.html"
---

# Design Engineering & UI Rules (100% Light Editorial System)

1. **100% Light Canvas — ZERO Dark/Black/Gray Backgrounds:**
   - Main Page/Slide Background: `#F4F1EA` (`alabaster`).
   - Elevated Card & Tech-Chip Surface: `#FAF8F4` (`surface`) or subtle translucent light (`#EFECE3` / transparent over `#F4F1EA`) **with crisp visible border (`#C9C3B5` or `#2D6A4F`)**.
   - Never use black or dark-gray backgrounds on pages, cards, footers, or tech stack badges.
   - Brand Green: `#1B4332` (`brand-forest`) & `#2D6A4F` (`brand-pine`).
   - Macho Accent (Max 10% surface area): `#C86D3B` (`accent-copper`) & `#B25624` (`accent-copper-deep` for text legibility on light surfaces).

2. **Header Guide Line & Clean Footer:**
   - Every content header must include a subtle horizontal separator rule dividing the **Header (Navbar + Section/Language Switcher)** from the **Body**.
   - Keep footers clean and open (no heavy dark footer bars; preserve the clean minimal footer layout).

3. **Bilingual Content (`en` Default, `id` Switchable):**
   - Default language is **English (`en`)** — 100% grammatical, natural English with zero mixed Indonesian strings.
   - Provide complete, natural **Bahasa Indonesia (`id`)** translations in `src/data/portfolioData.ts`.

4. **Assertive Typography (`**bold**` Rendering) & GSAP Hygiene:**
   - Render `**important words**` as `<strong className="font-bold text-ink">` (`#111513`) against regular muted text (`#4A534E`).
   - Scope GSAP animations via `useGSAP` (`transform`, `opacity` only) and jump to `.progress(1)` on `prefers-reduced-motion` or `?print=true`.
