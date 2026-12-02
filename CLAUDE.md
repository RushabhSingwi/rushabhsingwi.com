# CLAUDE.md

Personal site for **Rushabh Singwi**: co-founder & President at Ravi, building Ravix (https://ravix.sh). Astro 7, static output, TypeScript, no UI framework, no backend. **Not deployed yet.**

**Start every session by reading `HANDOFF.md`.** It has the current state, open questions and the next-session plan. Design rationale is in `DESIGN.md`.

## The concept: “Draft 23”

A person still developing, presented as a working draft: **Draft 23 — not final** (the draft number is his age, computed from `profile.birthday`). One page, scenes in order:

1. **Opening:** name and face.
2. **01 Ravix:** the real public demo, recorded, on a dark “screen”.
3. **02 Changelog:** Draft 17 → 23.
4. **03 The goal:** four Instagram-bio lines, photos in view, ends “That’s the goal. *stet*”.
5. **04 The desk:** the signature interaction, hotspots plus an always-visible inventory.
6. **05 Say hello:** then credits, then a post-credits outtake.

Plus a 404.

- **One ground, one ink, one red pencil.** The pencil annotation layer (`Note.astro`) unifies everything. Notes must be short, observational and true. `--stage` (dark) is only for the product screen.
- **Type by role:**
  - Instrument Sans: the person (name, headings, text).
  - Fraunces pencil italic: notes plus the last word of each of the four lines, nothing else.
  - Plex Mono: timestamps, drafts, labels.
- **The main story is never behind an interaction.** Easter eggs (uniquely_absurd mode, the post-credits Ferrari) reward curiosity and hide nothing. No forms, no fake inputs.
- **Restraint.** Improve composition before adding features.
  - Rejected by Rushabh: museum- or manuscript-like presentation, a desk-as-the-whole-interface, document overlays, too much serif, a fake password input.
  - Generally unwanted: command palettes, theme toggles, skill grids, logos, counters, typing effects, AI gradients/orbs, glassmorphism, stock or AI imagery.

## Where things live

```
src/content/        ← ALL copy, links, photos, equipment: edit here, not in components
  profile.ts        name, links, PROTECTED_ROUTES, birthday
  story.ts          opening text, scene markers/nav, hello + credits copy
  work.ts           Ravix copy + demo notes, changelog (draft numbers computed)
  goal.ts           four chapters: shots, captions, pencil notes (x/y in % of the shot)
  setup.ts          desk inventory, hotspots (% of photo, on 'room'|'close'), desk notes
  photos.ts         every photo + both video loops: alt text, REAL `taken` time, crop focus
src/components/     Hero, Ravix, Changelog, Goal, Setup, Hello, Note, Loop, Photo, Draft
src/layouts/Base.astro   head/SEO/JSON-LD, sticky header, reveal + note drawing, absurd mode
src/styles/global.css    tokens, @font-face, shared photo treatment, absurd mode
src/assets/photos/  metadata-free masters (from `npm run media`), committed
public/media/       video loops + posters; public/fonts/ subset fonts + OFL licences
scripts/            prepare-media, capture-ravix, make-icons, check-routes
tests/              site.spec.ts (Playwright + axe, desktop & mobile), shots.mjs (screenshots)
```

## Commands

```sh
npm run dev                         # http://localhost:4321
npm test                            # astro check + build (+ route guard) + Playwright, all must pass
npm run build && npx astro preview --background   # serve dist/ (Astro 7 allows one preview: `npx astro preview stop`)
node tests/shots.mjs <dir> http://localhost:4321 [390,768,1440,1920]   # review screenshots
npm run media                       # raw-assets/ → src/assets/photos + public/media (macOS sips + ffmpeg)
npm run capture:ravix               # re-record the Ravix demo from ravix.sh
npm run icons                       # favicons + og.jpg (re-run after each birthday)
```

After any visual change, **look at real screenshots at 390 and 1440 at minimum**. Compiling is not the same as looking right.

## Rules

- **Protected short links:** `/meets /insta /li /x /gh /yt /linkedin` are Cloudflare Redirect Rules. Never create pages there. Add new ones to `PROTECTED_ROUTES`; the build fails on a collision.
- **No deploys, DNS or Cloudflare changes** without Rushabh’s explicit approval (see `DEPLOYMENT.md`).
- **Privacy:**
  - `raw-assets/` is private: never commit or deploy it. Only `npm run media` reads it, and only its manifest.
  - Strip all metadata from published images.
  - No family, no third-party faces without approval, no screen contents, no full birth date in copy or structured data.
- **Third-party imagery:**
  - Manufacturer product photos go in git-ignored `dev-assets/` as development placeholders.
  - They're only published when licensing is clearly permitted. Record source and terms in `EQUIPMENT_IMAGERY.md`.
  - Never hotlink.
- **Accuracy:**
  - Never invent facts, metrics, projects, links, quotes, poetry, locations, capture times or equipment models/colours.
  - Copy written in his voice is listed in `CONTENT_REVIEW.md` until he approves it.
  - `CD50AC9E…png` in raw-assets is AI-generated: never use it as his portrait.
- **Code conventions:**
  - Components read from `src/content/`.
  - Scoped styles per component with tokens from `global.css`.
  - Plain TS `<script>` with progressive enhancement: everything must work without JS and under reduced motion.
  - Images go through `Photo.astro` (WebP + JPEG fallback, explicit `sizes`).
  - Videos go through `Loop.astro` (lazy, plays only in view, pause control).
- **Budgets:**
  - Fonts ~102 kB.
  - Mobile first load ~210 kB.
  - Lighthouse (local) mobile ≥ 98 / 100 / 100 / 100. Don’t regress.

## History

- Git tag `prototype-bc`: the earlier “Desk, in Draft” version (dark room plus paper proof sheets), kept for reference.
- `concepts/` (local only, git-ignored): the three original direction storyboards.
