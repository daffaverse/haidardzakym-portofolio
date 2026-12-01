/**
 * Shared, dependency-free key normalizer used by BOTH the asset sync script (Node)
 * and the runtime resolver (browser), so file names stay flexible:
 *   "Bangkit Logo.jpg" | "bangkit-logo.png" | "-bangkit.svg"  ->  "bangkit"
 */
export function normalizeAssetKey(fileName: string): string {
  const stem = fileName.replace(/\.[^.]+$/, '');
  let key = stem.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (key.length > 4 && key.endsWith('logo')) key = key.slice(0, -4);
  return key;
}
