# EpicMax landing (Astro → Cloudflare Pages)

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs ./dist
```

## Adding photos (the easy way)
1. Drop the **original** photos in `photos/` and name them:
   `hero-1.jpg`, `padel-1.jpg`, `padel-2.jpg`, `padel-3.jpg`, `tennis-1.jpg`, `tennis-2.jpg`, `tennis-3.jpg`
2. Run `npm run photos` — it writes light WebP copies (max 2400px, quality 80) to `src/assets/photos/`.
3. Astro then serves AVIF/WebP at the right size per device automatically.

`photos/` is git-ignored, so heavy originals never get pushed.

## Editing text, hours, WhatsApp, address
Everything is in `src/data/content.ts`. Colors are CSS variables at the top of `src/styles/global.css`.

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build command: `npm run build` · Output directory: `dist`
4. Environment variable: `NODE_VERSION` = `22` (a `.node-version` file is also included).
