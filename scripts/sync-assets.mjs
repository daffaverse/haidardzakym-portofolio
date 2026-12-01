/**
 * Asset Sync (`scripts/sync-assets.mjs`)
 *
 * Scans `public/portfolio/**` and generates `src/data/assetManifest.generated.ts`.
 *  - Accepts ANY image name (spaces, caps, "xxx logo.png") — matched by normalized key.
 *  - Accepts ANY format: .png .jpg .jpeg .webp .avif .gif .svg + .jfif .jpe .bmp .tif .tiff .heic
 *    (non-web formats are auto-converted to .webp into `public/portfolio/_converted/`).
 *  - Portraits (`portraits/`) are auto-trimmed of transparent padding so they sit flush on the stage.
 *  - Real photos always win over the SVG placeholders with the same key.
 *
 * Runs automatically before `dev`, `build`, `pptx`, and live-watches during `npm run dev`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { normalizeAssetKey } from '../src/data/assetKey.ts';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const PORTFOLIO_DIR = path.join(PUBLIC_DIR, 'portfolio');
const CONVERTED_DIR = path.join(PORTFOLIO_DIR, '_converted');
const OUT_FILE = path.join(ROOT, 'src', 'data', 'assetManifest.generated.ts');

const WEB_SAFE = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif', '.gif', '.svg']);
const NEEDS_CONVERT = new Set(['.jfif', '.jpe', '.kpeg', '.pjpeg', '.pjp', '.bmp', '.tif', '.tiff', '.heic', '.heif', '.jp2']);
const TRIM_TOP_DIRS = new Set(['portraits']);

function toPosix(p) {
  return p.split(path.sep).join('/');
}

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith('_')) continue; // _converted etc.
      if (toPosix(path.relative(PORTFOLIO_DIR, abs)) === 'logos/tech') continue; // official tech logos untouched
      yield* walk(abs);
    } else {
      yield abs;
    }
  }
}

export async function syncAssets({ quiet = false } = {}) {
  if (!fs.existsSync(PORTFOLIO_DIR)) return;

  let sharp = null;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    if (!quiet) console.warn('[sync-assets] sharp unavailable — skipping conversion/dimensions.');
  }

  const best = new Map(); // key -> candidate

  for (const abs of walk(PORTFOLIO_DIR)) {
    const ext = path.extname(abs).toLowerCase();
    if (!WEB_SAFE.has(ext) && !NEEDS_CONVERT.has(ext)) continue;

    const relPosix = toPosix(path.relative(PORTFOLIO_DIR, abs));
    const segs = relPosix.split('/');
    const baseName = segs[segs.length - 1];
    const dirRel = segs.slice(0, -1).join('/');
    const urlDir = '/portfolio' + (dirRel ? `/${dirRel}` : '');
    const isSvg = ext === '.svg';
    const srcStat = fs.statSync(abs);

    let servedAbs = abs;
    const wantsTrim = !isSvg && ext !== '.gif' && TRIM_TOP_DIRS.has(segs[0]);

    if (sharp && !isSvg && (NEEDS_CONVERT.has(ext) || wantsTrim)) {
      fs.mkdirSync(CONVERTED_DIR, { recursive: true });
      const outName = relPosix.replace(/\.[^.]+$/, '').replace(/\//g, '__') + '.webp';
      const outAbs = path.join(CONVERTED_DIR, outName);
      const fresh = fs.existsSync(outAbs) && fs.statSync(outAbs).mtimeMs >= srcStat.mtimeMs;
      if (!fresh) {
        try {
          let pipeline = sharp(abs, { failOn: 'none' }).rotate();
          if (wantsTrim) {
            const trimmed = await pipeline.trim().toBuffer();
            pipeline = sharp(trimmed);
          }
          const outBuf = await pipeline
            .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
            .webp({ quality: 92, alphaQuality: 100 })
            .toBuffer();
          fs.writeFileSync(outAbs, outBuf);
        } catch (err) {
          if (!quiet) console.warn(`[sync-assets] could not convert ${relPosix}: ${err.message}`);
          if (NEEDS_CONVERT.has(ext)) continue; // browser can't show it raw
        }
      }
      if (fs.existsSync(outAbs)) servedAbs = outAbs;
    } else if (NEEDS_CONVERT.has(ext)) {
      continue; // cannot convert without sharp
    }

    let w;
    let h;
    if (sharp) {
      try {
        const meta = await sharp(servedAbs).metadata();
        w = meta.width;
        h = meta.height;
        if (meta.orientation && meta.orientation >= 5 && w && h) [w, h] = [h, w];
      } catch {
        /* dimensions are optional */
      }
    }

    const key = `${urlDir}/${normalizeAssetKey(baseName)}`;
    const servedRel = toPosix(path.relative(PUBLIC_DIR, servedAbs));
    const candidate = {
      key,
      isSvg,
      mtime: srcStat.mtimeMs,
      nameLen: baseName.length,
      src: '/' + servedRel.split('/').map(encodeURIComponent).join('/') + `?v=${Math.floor(srcStat.mtimeMs)}`,
      file: servedRel,
      w,
      h,
      origin: relPosix,
    };

    const current = best.get(key);
    const better =
      !current ||
      (current.isSvg && !candidate.isSvg) ||
      (current.isSvg === candidate.isSvg &&
        (candidate.mtime > current.mtime || (candidate.mtime === current.mtime && candidate.nameLen < current.nameLen)));
    if (better) best.set(key, candidate);
  }

  const manifest = {};
  const keys = [...best.keys()].sort();
  for (const key of keys) {
    const c = best.get(key);
    manifest[key] = { src: c.src, file: c.file, ...(c.w ? { w: c.w, h: c.h } : {}) };
  }

  const content =
    '// AUTO-GENERATED by scripts/sync-assets.mjs — do not edit by hand.\n' +
    `export const ASSET_MANIFEST: Record<string, { src: string; file: string; w?: number; h?: number }> = ${JSON.stringify(manifest, null, 2)};\n`;

  const previous = fs.existsSync(OUT_FILE) ? fs.readFileSync(OUT_FILE, 'utf8') : '';
  if (previous !== content) {
    fs.writeFileSync(OUT_FILE, content, 'utf8');
    if (!quiet) {
      const real = keys.filter((k) => !best.get(k).isSvg).length;
      console.log(`[sync-assets] manifest updated — ${keys.length} slots, ${real} using your real images.`);
    }
  }
}

const isMain = process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
if (isMain) {
  await syncAssets();
}
