---
name: asset-auto-replace
description: >-
  Use this skill when the user adds or replaces personal cutout photos, variable-size documentation photos, certificates, or company logos in public/portfolio/ and wants src/data/portfolioData.ts synced automatically.
---

# Asset Auto-Replace & Sync Skill

Use this workflow whenever new images or logos are dropped into `public/portfolio/`.

## 1. Folder Convention
All static portfolio media resides under `public/portfolio/`:
- `portraits/` — Transparent no-background portraits (`hero-cutout`, `about-cutout`, `skills-cutout`, `closing-cutout`)
- `education/` — Universitas Sebelas Maret (UNS) campus & publication documentation
- `experience/` — Dexza Purnama & Kamar Pelajar internship documentation
- `projects/` — Screenshots & architecture diagrams (`market-dashboard`, `dollar-katalog`, `klinik`, `skinpal`)
- `achievements/` — IDCamp Top 75 & Bangkit Academy MSIB documentation
- `certifications/` — Google Cloud ACE, Dicoding/IDCamp, Bangkit, and course certificates
- `logos/companies/` — UNS, Dexza Purnama, Kamar Pelajar, IDCamp, Bangkit, Google Cloud logos
- `logos/tech/` — Official tech stack SVG icons

## 2. Sync Procedure
1. List all image files (`.png`, `.jpg`, `.jpeg`, `.webp`, `.avif`, `.svg`) inside `public/portfolio/`.
2. If the user replaced a `.svg` placeholder with a `.png`, `.jpg`, or `.webp` of the same basename (e.g., `hero-cutout.png` replacing `hero-cutout.svg`), update the corresponding `src` path in `src/data/portfolioData.ts` and remove the obsolete `.svg` placeholder if requested.
3. Inspect image dimensions (`width` x `height`) when adding new documentation photos and set `aspectHint`:
   - `width / height > 1.2` -> `'landscape'`
   - `width / height < 0.85` -> `'portrait'`
   - Otherwise -> `'square'`
   - Full UI dashboards / certificates where cropping loses text -> `'contain'`
4. Run `npm run build` to verify asset references.
