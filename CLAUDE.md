# CLAUDE.md

Personal site for Rushabh Singwi (co-founder & President at Ravi, building Ravix). Astro 7, static output, TypeScript, no UI framework, no backend.

## The concept: don't break it

“Draft 23” (full detail in `DESIGN.md`). One page, six scenes: opening (name + face) → 01 Ravix (real demo on a dark "screen") → 02 changelog → 03 the goal (four lines, photos in view) → 04 the desk (signature interaction) → 05 say hello → credits + post-credits.

- **One ground, one ink, one pencil.** The red-pencil annotation layer (`Note.astro`) is what unifies the site. Keep notes short, observational and true. The dark `--stage` is only for the product screen.
- **Type by role:**
  - Instrument Sans: the person.
  - Fraunces pencil italic (`--pencil-font`): annotations and the last word of each of the four lines, nothing else.
  - Plex Mono: timestamps, draft numbers, labels.
- **Captions show real capture times only.** Never invent a time or date.
- **The main story is never behind an interaction.** Easter eggs reward curiosity; they don't hide content. No forms, no fake inputs.
- **Restraint is the point.** Prefer improving composition over adding features. Explicitly unwanted: command palettes, theme toggles, skill grids, logos, counters, typing effects, gradients and orbs, glassmorphism, stock or AI imagery.

## Structure

```
src/content/      ← ALL copy, links, photos, equipment (edit here first)
  profile.ts      name, links, PROTECTED_ROUTES, birthday (drives "Draft N")
  story.ts        opening, scene markers + nav, hello/credits copy
  work.ts         Ravix copy + demo notes, changelog
  goal.ts         the four chapters: shots, captions, pencil notes (x/y %)
  setup.ts        desk inventory + hotspots (% of photo), desk notes
  photos.ts       every photo + the two loops (alt, real `taken` time, crop focus)
src/components/   Hero, Ravix, Changelog, Goal, Setup, Hello, Note (pencil), Loop (video), Photo, Draft
src/layouts/Base.astro   head, SEO, JSON-LD Person, sticky header/nav, reveal + note drawing, absurd mode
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
- **Prototype history:** the earlier B+C version is tagged `prototype-bc`.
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
- **Performance budget:**
  - Fonts ≤ ~105 kB total.
  - Page weight on mobile ~210 kB before scrolling.
  - Loops: `preload="none"` plus a lazy poster.
  - Lighthouse (local, simulated): mobile 98–99 / 100 / 100 / 100, desktop 100 across the board.
  - Don’t regress.
