# tagme

An experimental portfolio and image-stream website built with React 19, Vite 7, Tailwind CSS 4, Framer Motion, and GSAP.

## Canonical app

The root project (`src/`) is the canonical **tagme** image-stream portfolio. It uses `vite-plugin-singlefile`, so `npm run build` outputs a single self-contained `dist/index.html`.

The folder `infinite-canvas-portfolio-website/` is a **separate archived prototype** with its own dependencies and lockfile. It is not built by the root scripts. Use it only for reference or run it separately from its own folder.

## Requirements

- Node.js 22.12 or newer
- npm

## Quick start

```bash
npm ci
npm run dev
```

Production bundle:

```bash
npm run build
npm run preview
```

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the single-file production bundle |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Run TypeScript with `--noEmit` |
| `npm test` | Run Vitest tests |
| `npm run check` | Typecheck, test, and build |

## Structure

- `src/App.tsx` — app shell and interaction state
- `src/components/` — image stream, panels, lightbox, cursor, and effects
- `src/data/content.ts` — image list, manifesto quotes, clients, and publications
- `src/data/content.test.ts` — content sanity tests
- `infinite-canvas-portfolio-website/` — archived separate prototype (own `package.json` and lockfile)

## Notes

- The portfolio images load from `images.unsplash.com`. The page needs network access for images, and the browser makes requests to that third-party CDN. Vendor optimized local assets if you need offline or privacy-preserving hosting.
- No secrets or `.env` values are required. Do not commit `.env` files.
- CI (`.github/workflows/ci.yml`) runs `npm ci`, typecheck, tests, and build with SHA-pinned actions. Dependabot keeps root, nested, and Actions dependencies updated.
