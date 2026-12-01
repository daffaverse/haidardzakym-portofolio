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

/**
 * Resolves a canonical `/portfolio/<dir>/<name>.<ext>` path to whatever real file the user
 * dropped in that folder (any name casing/spaces, any format incl. .jfif/.png/.jpg/.webp).
 * Falls back to the original path if no match exists.
 */
export function resolveAsset(path: string): ResolvedAsset {
  const m = path.match(/^(.*)\/([^/]+)$/);
  if (!m) return { src: path };
  const entry = (ASSET_MANIFEST as Record<string, ResolvedAsset>)[`${m[1]}/${normalizeAssetKey(m[2])}`];
  return entry ? { ...entry } : { src: path };
}

export function aspectHintFromSize(w?: number, h?: number): 'landscape' | 'portrait' | 'square' | null {
  if (!w || !h) return null;
  const ratio = w / h;
  if (ratio > 1.2) return 'landscape';
  if (ratio < 0.85) return 'portrait';
  return 'square';
}
