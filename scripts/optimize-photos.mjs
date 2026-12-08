// Shrinks the heavy originals in /photos into web-ready WebP files in /src/assets/photos.
//   npm run photos
// - auto-rotates using EXIF, strips metadata (GPS, camera info)
// - caps the long edge at 2400px (plenty for full-screen retina)
// - WebP quality 80 → typically 85-95% smaller with no visible difference
// Originals are never modified or deleted.
import { readdir, mkdir, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const SRC = new URL('../photos/', import.meta.url).pathname;
const OUT = new URL('../src/assets/photos/', import.meta.url).pathname;
const MAX = 2400;
const QUALITY = 80;
const exts = new Set(['.jpg', '.jpeg', '.png', '.heic', '.tif', '.tiff', '.webp']);

await mkdir(SRC, { recursive: true });
await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => exts.has(parse(f).ext.toLowerCase()));

if (!files.length) {
  console.log('No photos found in /photos. Drop your originals there first.');
  process.exit(0);
}

const mb = (n) => (n / 1024 / 1024).toFixed(2) + ' MB';
let before = 0;
let after = 0;

for (const f of files) {
  const { name } = parse(f);
  const outFile = join(OUT, `${name.toLowerCase().replace(/\s+/g, '-')}.webp`);
  await sharp(join(SRC, f))
    .rotate()
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 5 })
    .toFile(outFile);
  const a = (await stat(join(SRC, f))).size;
  const b = (await stat(outFile)).size;
  before += a;
  after += b;
  console.log(`${f.padEnd(34)} ${mb(a).padStart(10)} → ${mb(b).padStart(9)}  (-${Math.round((1 - b / a) * 100)}%)`);
}

console.log(`\nTotal: ${mb(before)} → ${mb(after)}  (-${Math.round((1 - after / before) * 100)}%)`);
