# CLAUDE.md

Personal site for **Rushabh Singwi**: co-founder & President at Ravi, building Ravix (https://ravix.sh). Astro 7, static output, TypeScript, no UI framework, no backend. **Not deployed yet.**

**Start every session by reading `HANDOFF.md`.** It has the current state, open questions and the next-session plan. Design rationale is in `DESIGN.md`.

## The concept

A person, not a job title. The “Draft 23 / not final” framing was **retired on 4 Dec 2026** (“gonna make it official now”): no draft numbers, “not final”, revisions or *stet* anywhere. The red pencil annotations stay. **Three pages** (since 4 Dec 2026, his call: a stranger gets who he is at a glance, then picks where to explore):

1. **`/` Home:** his name, “Pune · Bangalore”, the four lines (each links to its chapter on /about), three “in short” rows (plays / also / works on, from his own list) and the waveboard + basketball + phone clip (no note or caption on it: people can see); then **Explore** (`explore.ts`, `Explore.astro`): four doors in an even grid: The goal, Work, The desk, So far; then **Say hello**, where the page ends (footer credits and the Ferrari outtake removed at his request, 4 Dec 2026). **No paragraph and no job title.**
2. **`/about` About me:** 01 The goal (mountain, four chapters with evidence, “That’s the goal.”), 02 The desk (him at the desk + the Diwali close-up, hotspots open his own close-ups; **no gear list or specs**, he worried it read as showing off), 03 So far (career by year).
3. **`/work` Work:** Ravix only: the trimmed public demo on a dark “screen”, Ravix on his laptop in a café, ravix.sh.

/about and /work end with `PageEnd` (Say hello → /#hello, next page, Home). Plus a 404.

Plus a 404.

- **One ground, one ink, one red pencil.** The pencil annotation layer (`Note.astro`) unifies everything. Notes must be short, observational and true. `--stage` (dark) is only for the product screen.
- **Type by role:**
  - Instrument Sans: the person (name, headings, text).
  - Fraunces pencil italic: notes plus the last word of each of the four lines, nothing else.
  - Plex Mono: timestamps, drafts, labels.
- **The main story is never behind an interaction.** Easter egg (uniquely_absurd mode, toggled only by typing “absurd”) reward curiosity and hide nothing. No forms, no fake inputs.
- **The person, not the title.** Co-founder & President is part of his life, not the whole of him: never lead with it (opening, OG image, meta description). Work is its own scene (“For work”). No long paragraphs in the opening.
- **No em dashes** in anything published (copy, alt text, titles, OG image). Use commas, colons, full stops, parentheses or “·”. Check `dist/*.html` for “—” after a build.
- **Restraint.** Improve composition before adding features.
  - Rejected by Rushabh: museum- or manuscript-like presentation, a desk-as-the-whole-interface, document overlays, too much serif, a fake password input.
  - Contact links carry small single-colour brand icons (his request, 4 Dec 2026): `Icon.astro`, Simple Icons (CC0) inlined, LinkedIn's “in” drawn by hand. No other logos.
  - Generally unwanted: command palettes, theme toggles, skill grids, logos, counters, typing effects, AI gradients/orbs, glassmorphism, stock or AI imagery.

## Where things live

```
src/content/        ← ALL copy, links, photos, equipment: edit here, not in components
  profile.ts        name, links, PROTECTED_ROUTES
  story.ts          opening text, nav, scene markers, page titles, hello copy
  explore.ts        home “in short” rows and the four doors
  work.ts           Ravix copy + demo notes, career history
  goal.ts           four chapters: shots, captions, pencil notes (x/y in % of the shot)
  setup.ts          desk inventory, hotspots, close-up shots per item, desk notes
  photos.ts         every photo + every video loop: alt text, REAL `taken` time, crop focus
src/components/     Hero, Explore, Hello (home) · Goal, Setup, History (about) · Ravix (work) · PageEnd, Note, Loop, Photo
src/pages/          index, about, work, 404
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
npm run media                       # raw pics/ → src/assets/photos + public/media (macOS sips + ffmpeg)
npm run capture:ravix               # re-record the Ravix demo from ravix.sh
npm run icons                       # favicons + og.jpg
```

After any visual change, **look at real screenshots at 390 and 1440 at minimum**. Compiling is not the same as looking right.

## Rules

- **Protected short links:** `/meets /insta /li /x /gh /yt` are Cloudflare Redirect Rules. Never create pages there. Add new ones to `PROTECTED_ROUTES`; the build fails on a collision. `/cal` is different: the site builds it as a forwarding page to Calendly (`redirects` in `astro.config.mjs`).
- **No deploys, DNS or Cloudflare changes** without Rushabh’s explicit approval (see `DEPLOYMENT.md`).
- **Privacy:**
  - `raw pics/` (formerly `raw-assets/`) is private and git-ignored: never commit or deploy it. Only `npm run media` reads it, and only its manifest.
  - Strip all metadata from published images.
  - No family, no third-party faces without approval, no screen contents, no full birth date in copy or structured data.
- **Third-party imagery:**
  - Manufacturer product photos go in git-ignored `dev-assets/` as development placeholders.
  - They're only published when licensing is clearly permitted. Record source and terms in `EQUIPMENT_IMAGERY.md`.
  - Never hotlink.
- **Accuracy:**
  - Never invent facts, metrics, projects, links, quotes, poetry, locations, capture times or equipment models/colours.
  - Copy written in his voice is listed in `CONTENT_REVIEW.md` until he approves it.
  - `CD50AC9E…png` in raw pics is the portrait Rushabh selected for About. He confirms the photo is real and its background was edited with AI.
  - Rushabh approved using `IMG_0717.HEIC` with its monitor screens visible. Use the metadata-stripped media derivative.
  - `desk-me` (IMG_1035) shows his monitors with some readable text; he approved using it as is (4 Dec 2026). Don't publish it larger than the 2000 px master.
- **Code conventions:**
  - Components read from `src/content/`.
  - Scoped styles per component with tokens from `global.css`.
  - Plain TS `<script>` with progressive enhancement: everything must work without JS and under reduced motion.
  - Images go through `Photo.astro` (WebP + JPEG fallback, explicit `sizes`).
  - Videos go through `Loop.astro` (lazy, plays only in view, pause control).
- **Budgets:**
  - Fonts ~102 kB.
  - Mobile first load ~210 kB before the opening clip; the clip (~160 kB) starts only after `load`. Lighthouse total ≈ 456 KiB.
  - Lighthouse (local) mobile ≥ 98 / 100 / 100 / 100. Don’t regress.

## History

- Git tag `prototype-bc`: the earlier “Desk, in Draft” version (dark room plus paper proof sheets), kept for reference.
- `concepts/` (local only, git-ignored): the three original direction storyboards.
