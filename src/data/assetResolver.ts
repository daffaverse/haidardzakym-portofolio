import { ASSET_MANIFEST } from './assetManifest.generated.ts';
import { normalizeAssetKey } from './assetKey.ts';

export interface ResolvedAsset {
  /** Browser-safe URL (URL-encoded, cache-busted). */
  src: string;
  /** Path relative to /public (decoded) — used by the PPTX generator. */
  file?: string;
  w?: number;
  h?: number;
}

const manifest = ASSET_MANIFEST as Record<string, ResolvedAsset>;

/**
 * Resolves a canonical `/portfolio/<dir>/<name>.<ext>` path to whatever real file the user
 * dropped in that folder (any name casing/spaces, extra suffix words, any format incl. .jfif/.kpeg).
 * Falls back to the original path if no match exists.
 */
export function resolveAsset(path: string): ResolvedAsset {
  const m = path.match(/^(.*)\/([^/]+)$/);
  if (!m) return { src: path };
  const dir = m[1];
  const targetKey = normalizeAssetKey(m[2]);
  const exact = manifest[`${dir}/${targetKey}`];
  if (exact && !exact.file?.endsWith('.svg')) {
    return { ...exact };
  }

  // Prefix match in the same folder (e.g. `projects-cutout blog-automation-8.png` -> `projectscutout...`)
  const prefix = `${dir}/${targetKey}`;
  for (const [k, v] of Object.entries(manifest)) {
    if (k.startsWith(prefix) && v.file && !v.file.endsWith('.svg')) {
      return { ...v };
    }
  }

  return exact ? { ...exact } : { src: path };
}

export function aspectHintFromSize(w?: number, h?: number): 'landscape' | 'portrait' | 'square' | null {
  if (!w || !h) return null;
  const ratio = w / h;
  if (ratio > 1.2) return 'landscape';
  if (ratio < 0.85) return 'portrait';
  return 'square';
}
