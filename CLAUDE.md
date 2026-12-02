# CLAUDE.md

Personal site for Rushabh Singwi (co-founder & President at Ravi, building Ravix). Astro 7, static output, TypeScript, no UI framework, no backend.

## The concept: don't break it

“The Desk, in Draft” (full detail in `DESIGN.md`). One page: a cover photo of his real desk (the **room**, dark) and four **proof sheets** (paper) for 01 work, 02 setup, 03 goal, 04 hello. Plus a 404 in the same language.

- Two materials only: room (`--night`, `--lamp`) and paper (`--paper`, `--ink`, `--pencil`). Don’t add a third accent.
- Margin notes are the red-pencil voice (`.pencil`: Fraunces italic, SOFT/WONK). Mono is for timestamps and labels.
- Captions show **real capture times only**. Never invent a time or date; omit it if unknown.
- New content becomes a new object and a new proof sheet, not a new page with a new design. Keep the callbacks (see DESIGN.md) consistent when renaming things.
- Restraint is the point. Before adding a feature, cut something or don’t add it. Explicitly unwanted: navigation menus, command palettes, theme toggles, skill grids, logos, counters, typing effects, gradients and orbs, glassmorphism, stock or AI imagery.

## Structure

```
src/content/      ← ALL copy, links, photos, equipment (edit here first)
  profile.ts      name, links, PROTECTED_ROUTES, birthday (drives "Draft N")
  room.ts         cover, chapters (+ hotspot %), colophon copy
  work.ts / setup.ts / goal.ts / photos.ts
src/components/   Room, Sheet (proof layout: margin|main|notes slots), Work, Setup, Goal, Hello, Photo, Waveboard, Draft
src/layouts/Base.astro   head, SEO, JSON-LD Person, lazy italic font, absurd-mode restore
src/styles/global.css    tokens, fonts, absurd edition
src/pages/index.astro, 404.astro
scripts/          prepare-media (originals → masters), capture-ravix, make-icons, check-routes
tests/            site.spec.ts (Playwright + axe), shots.mjs (visual review screenshots)
```

## Commands

```sh
npm run dev | build | preview
npm test                      # astro check + build + playwright (desktop & mobile)
node tests/shots.mjs <dir>    # screenshots at 390/768/1440/1920 (needs `npm run preview`)
npm run media | capture:ravix | icons
```

Astro 7 allows a single preview server (port 4321): `npx astro preview stop` if one is stale. Always look at real screenshots after visual changes. Compiling is not the same as looking right.

## Rules that matter

- **Protected short links:** `/meets /insta /li /x /gh /yt /linkedin` are Cloudflare Redirect Rules. Never create pages there. Add new short links to `PROTECTED_ROUTES` in `profile.ts`; the build enforces it.
- **Never** modify DNS, Cloudflare rules or deploy without Rushabh’s explicit approval.
- **Privacy:**
  - `raw-assets/` is private and must never be committed or deployed. Only `npm run media` reads it, and only the files in its manifest.
  - Strip metadata from every published image.
  - No family photos, no identifiable third parties without approval, no screen contents, no exact birth date in visible copy or structured data.
- **Accuracy:**
  - Don’t invent achievements, metrics, testimonials, projects, links, quotes, poetry or experiences.
  - New copy in his voice goes into `CONTENT_REVIEW.md` for him to confirm.
  - `CD50AC9E…png` is AI-generated: never use it as his portrait.
- **Code conventions:**
  - Components read from `src/content/`, never hardcode copy.
  - Scoped `<style>` per component, tokens from `global.css`.
  - Plain TypeScript `<script>` with progressive enhancement: everything must work without JS.
  - Respect `prefers-reduced-motion`.
  - Images go through `Photo.astro` (WebP + JPEG fallback, explicit `sizes`).
- **Performance budget:** cover LCP image ≤ ~60 kB on mobile. Fraunces roman is preloaded; the italic loads after `load`. Lighthouse (local, simulated): mobile Performance 95, desktop 100, all other categories 100. Don’t regress.
