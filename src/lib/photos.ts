import type { ImageMetadata } from 'astro';

// Picks up every optimized photo in src/assets/photos.
// Naming convention:  hero-1.webp, padel-1.webp, padel-2.webp, tennis-1.webp ...
const all = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*.{webp,jpg,jpeg,png,avif}',
  { eager: true },
);

export function photosFor(prefix: string): ImageMetadata[] {
  return Object.entries(all)
    .filter(([path]) => path.split('/').pop()!.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, mod]) => mod.default);
}
