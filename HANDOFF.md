# Handoff: rushabhsingwi.com

*Checkpoint of 3 Dec 2026. This is a working prototype, not a finished website. Nothing is deployed, and nothing in Cloudflare has been changed.*

## 1. Where things stand, in one paragraph

A one-page Astro site called **“Draft 23”** builds, passes all tests and runs locally. It opens with Rushabh’s name and real portrait. It then presents Ravix as a recorded product demo, the career as a “changelog”, the four-line Instagram-bio philosophy as photographic chapters, the real desk as an interactive scene, and a plain contact section. A red-pencil annotation layer ties it together. Rushabh hasn’t approved this version: it answers his last review, and he hasn’t reacted to it yet. Several pieces of copy are mine and unverified, some photos are low-resolution, and the equipment detail views have no imagery yet.

## 2. How we got here (the decisions and the feedback that drove them)

1. **Original brief:** a memorable personal site, not a portfolio. It came with strict rules: authenticity, privacy, no invented facts, and protecting the short links.
2. **Three directions were storyboarded** with real assets (`concepts/`, local only):
   - **A · One Long Day:** a single day assembled from photo timestamps.
   - **B · The Desk:** the site as his real desk.
   - **C · Draft 23:** the bio as a manuscript in proof.

   I recommended A.
3. **Rushabh did not choose One Long Day.** He said “B and C look good” and chose to blend them. A is not being pursued. Its surviving idea is that captions show real capture times.
4. **The first B+C prototype** (git tag `prototype-bc`): a dark room cover with hotspots, and four cream “proof sheets” laid over it.
5. **Rushabh’s review of that prototype.** Treat this as the most important design feedback so far:
   - It felt like **an interactive museum exhibit or a literary manuscript**, not a young, adventurous technology founder.
   - **The desk dominated his identity.** The name was too small, the face not prominent; it could pass for a workspace-enthusiast site.
   - The dark workspace and cream overlays were **two separate visual worlds**.
   - **Too much serif:** overly literary and serious. He wanted contemporary contrast, with expressive type only where it matters.
   - **Too much hidden behind interactions.** Philosophy, photos and the professional story must be discoverable naturally.
   - **Ravix looked like an illustration inside a document**, not an exciting product.
   - **Remove the fake password input.** Contact must be straightforward.
   - The overlays felt like **opening documents**.
   - **Preserve:** Draft 23 / not final, the interactive workspace, real photos and videos, the four-line philosophy, red proofreading annotations where appropriate, the laptop stickers and marigolds, the understated humour, the restraint.
   - **Direction:** make Draft 23 the identity of the whole site, with the workspace as the signature interaction rather than the interface. Establish who he is immediately. Think like a film introducing its main character. Don’t add features; fix composition, hierarchy, pacing and identity.
6. **Current version** (branch `main`, also `refine/draft-23`) is the response to that review.

## 3. What is complete

- **Opening:** big name (Instrument Sans, condensed) and the 31 Dec 2023 mountain portrait with pencil notes (“me, last morning of 2023”, “the goal, roughly” → the peaks). One-sentence intro, two actions.
- **01 Ravix:** the **real public ravix.sh demo, screen-recorded** (12.5 s, 86 kB) on a dark stage, with three pencil notes. Copy follows ravix.sh’s own positioning. Mentions South Park Commons and invite-only (both public on ravix.sh, approved).
- **02 Changelog:** Draft 17 (RCOEM) → Draft 23 (Ravi), every row visible, “← you are here”.
- **03 The goal:** four chapters, each with its own composition, **11 photos and videos visible without any clicks**. Ends “That’s the goal.” with *stet*.
- **04 Desk:** wide and close-up photos, 10 hotspots, full inventory always visible. Pencil notes on the clock, stickers and marigolds.
- **05 Say hello:** a Video call button and five links, no forms. Author photo, credits, uniquely_absurd mode (button or type “absurd”), post-credits Ferrari (“Not mine.”).
- **404:** “This page isn’t in this draft”, with the arms-open wall photo.
- **Infrastructure:**
  - Media pipeline (metadata stripped; 0 of 165 output images carry EXIF/XMP/IPTC).
  - Ravix capture script, icons/OG generator.
  - Route guard for short links.
  - Fonts subset to 102 kB.
  - SEO: canonical, OG, Person JSON-LD with no birth date, sitemap, robots.
  - `wrangler.jsonc` for Cloudflare Workers static assets (validated with a dry run only).
- **Tests:** 32 Playwright tests (desktop and mobile). They cover interactions, keyboard, reduced motion, no-JS, axe WCAG 2.2 AA, 404, metadata and short-link non-shadowing. `npm test` passes.
- **Lighthouse (local, simulated, 3 Dec):** mobile 98–99 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100. These are lab numbers, not field data.

## 4. What is incomplete

- **Rushabh hasn’t approved this version.** It may need another pass after he looks at it.
- **Equipment detail views have no imagery.** Manufacturer photos were researched (see `EQUIPMENT_IMAGERY.md`), but none are cleared for publication, so none are used. The desk’s “detail view” today is just a one-line readout under the photos plus the inventory list.
- **Copy in his voice is unverified.** All pencil notes, captions and most short lines are mine. They're listed in `CONTENT_REVIEW.md` §2.
- **Facts to confirm** (`CONTENT_REVIEW.md` §1): the official college name (RCOEM vs Ramdeobaba University), Ravi’s start date, which headphones hang on the wall, walking-pad usage, the “Bangkok” label.
- **No public email** (the contact section supports one; `profile.ts` → `email`).
- **`rushabhsingwi.com/linkedin` is broken today** (522). The site uses `/li`.
- **Assets:** several photos are low-resolution exports (mural 647 px, Bangkok 627 px, misty rocks 543 px), and there's no strength-training or team-sport photo. See `ASSETS_NEEDED.md`.
- **Not deployed.** The domain step needs his approval (`DEPLOYMENT.md`).
- **Docs:** `CONTENT_REVIEW.md` §1 quotes some desk lines in older wording (the current text is in `setup.ts`). Re-sync it before review.

## 5. Known design weaknesses (candid)

- **The voice risk.** About 15 pencil notes is a lot. If they don’t sound like him, the site turns cute instead of personal. The notes are the biggest single risk to “this actually feels like you”.
- **The pencil “handwriting” is a typeface** (Fraunces italic, soft and wonky), not real handwriting. It reads as editorial and could still feel slightly literary. Real handwritten notes (scanned) are a possible upgrade, but that's a decision for him.
- **Ravix on phones:** even cropped to the thread and preview, a whole app UI at 390 px is small. The demo uses ravix.sh’s demo persona (“Sergey”, “Acme”). The last ~6 s of the loop are static.
- **The dark product stage** is the only dark surface. It's intended as a “screen”, but someone could still read it as a second visual world.
- **The changelog is plain.** It's correct and scannable, but it's the most résumé-like part of the page.
- **Desk interaction is functional, not delightful.** Selecting an item lights the hotspot and row and prints a line. There's no richer detail view yet, which is where product imagery would go. Hotspot positions were placed by eye.
- **Soft images:** the stoic chapter uses two 543 px frames, and the author photo and Bangkok are similar.
- **Athlete evidence is thin.** It's an Instagram-story collage, a night waveboard clip and a distant sea shot. No strength training or team sport.
- **Notes are positioned by % over photos.** That's fragile if crops change. Some notes are hidden on tablet or phone widths by design.
- **Long single page:** there’s a sticky nav (Work / Life / Desk / Hello) but no other wayfinding.
- **uniquely_absurd mode** is a light gimmick (headings go italic, photos tilt). Keep or cut is his call.
- **The OG image is static.** Run `npm run icons` after each birthday so “Draft N” stays right. The page itself updates automatically.
- **No dark mode** (intentional, single theme).

## 6. Pending creative decisions (unresolved; don't invent answers)

1. Does this “Draft 23” version address his review, or does he want another pass?
2. Do the pencil notes sound like him? Which go, which get rewritten?
3. **Equipment imagery:** if licensed product photos become available, how should a detail view appear (small card beside the photo? inline under the readout?) without turning into a catalogue? Or should detail views use his own photos only (see `ASSETS_NEEDED.md` #3–5)?
4. Keep the dark product stage, or present Ravix on the light ground?
5. Keep the mountain photo as the opening portrait, or use a new portrait (`ASSETS_NEEDED.md` #12)?
6. Name places in captions? (Needs him to confirm locations.)
7. Keep uniquely_absurd mode? Keep the post-credits Ferrari?
8. Should writing / notes ever appear, and where?
9. Real handwriting vs the pencil typeface.
10. Launch timing, and whether to fix `/linkedin` and change www → apex to a 301 at launch.

## 7. Additional assets needed

See **`ASSETS_NEEDED.md`** (prioritised, with angle, light, purpose and matching-frame needs). The top three:

1. The basketball-on-a-waveboard video.
2. The full-resolution mural portrait.
3. Close-ups of the sticker laptop, the pegboard and the custom PC, for the desk detail views.

Equipment model and colour details are also needed (Keychron model, MacBook Air colour, trackpad generation, CMF colour, Samsung earphone model, SKÅDIS size).

## 8. Domain and redirects: must be preserved

Verified 2 Dec 2026 with read-only requests (Cloudflare nameservers; rules match apex and www, http and https):

| Path | Goes to |
|---|---|
| `/meets` (also `/meets/`) | Google Meet room |
| `/insta` | instagram.com/uniquely_absurd |
| `/li` | linkedin.com/in/rushabh-singwi |
| `/x` | x.com/RushabhSingwi |
| `/gh` | github.com/RushabhSingwi |
| `/yt` | youtube.com/@rushabhsingwi8875 |
| `/linkedin` | **broken (522)**: reserved anyway |
| `www.*` | 302 → apex, path and query kept |

Matching is case-sensitive and exact. Short links drop query strings. The apex `/` currently returns 522, because no origin is configured. All of these paths are listed in `PROTECTED_ROUTES` (`src/content/profile.ts`), and the build fails if a page would shadow one. Go-live steps and rollback are in **`DEPLOYMENT.md`**. **Never change DNS or rules without his approval.**

## 9. Project map

| Need | File |
|---|---|
| Rules for AI-assisted work | `CLAUDE.md` |
| Concept, scenes, type, colour, motion, callbacks | `DESIGN.md` |
| Every published photo, placement, reason, exclusions | `ASSET_SELECTION.md` |
| Facts and copy awaiting his confirmation | `CONTENT_REVIEW.md` |
| Photos/videos to request, prioritised | `ASSETS_NEEDED.md` |
| Manufacturer product imagery: sources and licensing | `EQUIPMENT_IMAGERY.md` |
| Hosting, redirects, go-live, rollback | `DEPLOYMENT.md` |
| All copy and data | `src/content/*.ts` |
| Scenes | `src/components/{Hero,Ravix,Changelog,Goal,Setup,Hello}.astro` |
| Shared pieces | `Note.astro` (pencil), `Loop.astro` (video), `Photo.astro`, `Draft.astro` |
| Page shell | `src/layouts/Base.astro`, `src/styles/global.css` |
| Scripts | `scripts/prepare-media.mjs`, `capture-ravix.mjs`, `make-icons.mjs`, `check-routes.mjs` |
| Tests | `tests/site.spec.ts`, `tests/shots.mjs`, `playwright.config.ts` |

## 10. Commands

```sh
npm install                 # Node 22+; then `npx playwright install chromium` for tests
npm run dev                 # dev server → http://localhost:4321
npm test                    # astro check + production build + route guard + 32 Playwright tests
npm run build               # → dist/
npx astro preview --background   # serve dist/ on :4321 (stop with: npx astro preview stop)
node tests/shots.mjs /tmp/shots http://localhost:4321 390,1440   # screenshots for visual review
npm run media               # needs raw-assets/ (private, local only) + macOS sips + ffmpeg
npm run capture:ravix       # re-record the Ravix demo from ravix.sh
npm run icons               # favicons + og.jpg
npx wrangler deploy --dry-run   # validates Cloudflare config; NEVER `npm run deploy` without approval
```

**On a fresh clone:** `raw-assets/` and `concepts/` won't exist. They live only on Rushabh’s Mac. The site still builds, because the processed masters are committed in `src/assets/photos/` and `public/media/`.

## 11. Plan for the next session (prioritised)

1. **Get Rushabh’s reaction to this version** before changing anything big. Show it at 390 px and 1440 px. Ask decisions 1–2 from §6 first.
2. **Rewrite the pencil notes and short copy with him** (`CONTENT_REVIEW.md` §2). This is highest impact for the least code.
3. **Confirm facts** (college name, Ravi start date, places, headphones) and add a public email if he wants one.
4. **Bring in new assets** as he supplies them (`ASSETS_NEEDED.md` P1): `npm run media`, register in `photos.ts`, replace the low-res frames, add the basketball clip if it exists.
5. **Desk detail views:** decide the treatment (§6.3). Use his own close-ups first. Manufacturer images only if they're cleared (`EQUIPMENT_IMAGERY.md`).
6. **Smaller polish:**
   - Ravix loop: trim the static tail, and consider a phone-specific crop or recording.
   - Changelog typography.
   - Check hotspot accuracy against the full-res photos.
7. **Pre-launch:**
   - Refresh `CONTENT_REVIEW.md` and `ASSET_SELECTION.md`.
   - Run `npm test` and Lighthouse.
   - Get his explicit approval, then follow `DEPLOYMENT.md` (preview URL first).
