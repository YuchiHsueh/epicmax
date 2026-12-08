import type { ImageMetadata } from 'astro';

// Every optimized photo in src/assets/photos, looked up by file name (no extension).
// e.g. photo('padel38') → src/assets/photos/padel38.webp
const all = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*.{webp,jpg,jpeg,png,avif}',
  { eager: true },
);

const byName = new Map<string, ImageMetadata>(
  Object.entries(all).map(([path, mod]) => [
    path.split('/').pop()!.replace(/\.[^.]+$/, ''),
    mod.default,
  ]),
);

export function photo(name: string): ImageMetadata | undefined {
  const img = byName.get(name);
  if (!img) console.warn(`[photos] missing src/assets/photos/${name}.*`);
  return img;
}
