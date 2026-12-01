/**
 * Auto-Sync Portfolio Assets (`scripts/sync-assets.mjs`)
 *
 * Automatically scans `public/portfolio/**` before `npm run dev`, `npm run build`, and `npm run pptx`.
 * Whenever you drop a `.png`, `.jpg`, `.jpeg`, or `.webp` with the same base filename as a placeholder
 * (e.g. `hero-cutout.png` alongside or replacing `hero-cutout.svg`), this script automatically updates
 * `src/data/portfolioData.ts` to point to your real image!
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_FILE = path.join(ROOT, 'src', 'data', 'portfolioData.ts');

const PRIORITY_EXTS = ['.png', '.webp', '.jpg', '.jpeg', '.avif', '.svg'];

if (fs.existsSync(DATA_FILE)) {
  const original = fs.readFileSync(DATA_FILE, 'utf8');

  // Match any `/portfolio/.../filename.ext` string inside portfolioData.ts
  const updated = original.replace(
    /(['"`])(\/portfolio\/[^'"`]+?\.(?:svg|png|webp|jpg|jpeg|avif))\1/gi,
    (fullMatch, quote, relUrl) => {
      // Never override official tech stack SVGs unless explicitly deleted
      if (relUrl.startsWith('/portfolio/logos/tech/')) {
        return fullMatch;
      }

      const absCurrent = path.join(PUBLIC_DIR, relUrl.replace(/^\//, ''));
      const parsed = path.parse(absCurrent);

      for (const ext of PRIORITY_EXTS) {
        const candidateAbs = path.join(parsed.dir, `${parsed.name}${ext}`);
        if (fs.existsSync(candidateAbs)) {
          const newRel = `${relUrl.slice(0, relUrl.length - parsed.base.length)}${parsed.name}${ext}`;
          return `${quote}${newRel}${quote}`;
        }
      }

      return fullMatch;
    }
  );

  if (updated !== original) {
    fs.writeFileSync(DATA_FILE, updated, 'utf8');
    console.log('[sync-assets] Updated src/data/portfolioData.ts with newly added photos/logos.');
  }
}
