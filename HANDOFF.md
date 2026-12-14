# Handoff: rushabhsingwi.com

*Checkpoint of 4 Dec 2026 (later the same day: draft framing retired, work separated). This is a working prototype, not a finished website. Nothing is deployed, and nothing in Cloudflare has been changed.*

## 1. Where things stand, in one paragraph

**Current state (end of 4 Dec):** three pages. `/` = name, Pune · Bangalore, the four lines, the clip, then three “in short” rows and **Explore**: four doors (The goal, Work, The desk, So far); then Say hello, and the page ends (footer credits and Ferrari outtake removed). Header: name left, nav right. `/about` = 01 The goal, 02 The desk (hotspots + close-ups, **no gear list**), 03 So far. `/work` = Ravix demo + café photo. Draft concept retired; see §2 items 8–11. 56 Playwright tests pass. The paragraph below describes the earlier pass.

A one-page Astro site called **“Draft 23”** builds, passes all 34 tests and runs locally (Lighthouse mobile 99/100/100/100). On 4 Dec 2026 Rushabh **approved a revised direction** after a critical review of the 3 Dec version (which read as a well-typeset portfolio: hero / product / résumé / about / setup / contact). The page now **opens on the character**: his name, role and the four lines as “the spec”, beside a silent loop of him waveboarding across a living room while spinning a basketball and reading his phone. Then **01 The goal** (opens on the mountain “the goal, roughly”, real training clips in *athlete*, ends “That’s the goal. *stet*”), **02 Ravix** (trimmed demo on a dark screen, Ravix on his laptop in a café, the revision history Draft 17 → 23), **03 The desk** (him at the desk + the Diwali close-up; hotspots open his own close-ups, incl. a Valorant MVP behind the PC), **04 Say hello**. Copy in his voice is still unverified; he hasn’t answered whether he’ll hand-write the notes.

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
6. **3 Dec version** (commit `b9234a5`) was the response to that review.
7. **4 Dec independent review** (this session) found five problems: “Draft 23” was a label rather than something the site does; the pencil notes are not in his voice; the opening was a postcard (a 2023 mountain portrait + two buttons) rather than a character beat; the four lines were galleries whose photos didn’t back them up; and every scene had the same rhythm, ending in a résumé and an equipment catalogue.
13. **Then:** “now it’s like a slide show, where are the parts, where’s the story”; a stranger should “immediately get some idea of who I am, then explore further”. The film became an at-a-glance opening + four doors. He identified `IMG-20190322-WA0003.jpg` as his class 10 photo (Vidyaniketan, he’s front right, white jacket, red shirt): not published, classmates’ faces need his approval.
12. **Before that:** “the picture arrangement is too weird”, “I don’t like the captions”, nav shouldn’t be centred, remove “ball, phone, board. all at once” (“people can see”), and “show it like a movie, you are displaying my life”. Glimpses became the film.
11. **Before that, on 4 Dec:** he removed the CMF headphones from the desk, asked whether the setup made him look like a show-off, and said the front page should be “glimpses in my life and people can click where they want to go”, with the rest on an “about me” page. He chose Home + About + Work, and to keep the desk without the gear list.
8. **Then:** “when someone wants to know you, you don’t start with just work. That’s boring”, no lengthy paragraph, and “remove the draft, gonna make it official now”. The opening is now name + four lines + clip; Ravix is “02 For work”; all draft labels, *stet* and draft numbers are gone (`Draft.astro` deleted); the header shows @uniquely_absurd.
9. **Earlier on 4 Dec he asked** that “Co-founder & President” not be the main thing (“part of my life, not complete me”) and for no em dashes. The opening sentence now leads with the person, The goal comes before Ravix, the OG image shows the four lines, and published copy has no em dashes.
10. **Rushabh approved the revised direction** (“Approve”), added new photos and clips, and approved IMG_1035 *as is*. The current version implements it.

## 3. What is complete

- **Cold open:** name; one-sentence intro; the four lines as the spec, each linking to its chapter; `balance` loop (poster is LCP; video starts after `load`, plays in view, pause control); pencil “ball, phone, board. all at once.” Phones: name → clip → text. Header has a red “Say hello”.
- **01 Ravix:** real public demo trimmed to 5.6 s (prompt → build → game), two pencil notes; then `ravix-cafe` beside the **revision history** (`#changelog`, five rows, draft numbers computed) and the toolbox line.
- **02 The goal:** mountain full-width opening (“the goal, roughly” → peaks); *athlete* = pull-up strip + beach push-up loop + gym story; stoic, warrior, poet as before; “That’s the goal.” + *stet*.
- **03 Desk:** `desk-me` (hotspots: headphones, PC) + `desk-close` (hotspots 3–10, incl. pegboard). A close-up panel shows his own photos (stickers by default; Mac mini; PC + Valorant MVP; pegboard); items without one keep the last on screen. Without JS all four close-ups are listed. Inventory below, lighter.
- **04 Say hello**, credits, uniquely_absurd mode, post-credits Ferrari, 404: unchanged.
- **Media pipeline** now reads `raw pics/` (flat), supports per-photo crops and per-clip crop/quality/MP4-only. `raw pics/` is git-ignored.
- **Tests:** 34 Playwright tests (desktop + mobile), incl. the spec links and the desk close-ups (default, swap, no-JS). `npm test` passes.

## 4. What is incomplete

- **Notes in his voice:** still mine (`CONTENT_REVIEW.md` §2). He hasn’t said whether he’ll hand-write them (recommended: red pen on white paper, shot flat, then traced to SVG).
- **Facts to confirm** (`CONTENT_REVIEW.md` §1): college name, Ravi start date, which headphones hang on the wall, walking-pad usage, the “Bangkok” label.
- **No public email**; `/linkedin` still 522 (the site uses `/li`).
- **Candidate assets not used yet** (see `ASSET_SELECTION.md`): “We are… Hiring!” note, KitKat movie posters, night desk pair, IMG_1034.
- **Equipment imagery:** his own close-ups now cover laptop, Mac mini, PC and pegboard; no manufacturer image is cleared (`EQUIPMENT_IMAGERY.md`).
- **The Ravix capture script** still records the full 12.5 s; the trim to 5.6 s was done by hand with ffmpeg (`-t 5.6`). Re-trim after `npm run capture:ravix`.
- **OG image** still uses the mountain portrait.
- **Not deployed.**

## 5. Known design weaknesses (candid)

- **The voice risk.** Now 9 pencil notes (was ~15). If they don’t sound like him, the site turns cute instead of personal. The notes are the biggest single risk to “this actually feels like you”.
- **The pencil “handwriting” is a typeface** (Fraunces italic, soft and wonky), not real handwriting. It reads as editorial and could still feel slightly literary. Real handwritten notes (scanned) are a possible upgrade, but that's a decision for him.
- **Ravix on phones:** even cropped to the thread and preview, a whole app UI at 390 px is small. The demo uses ravix.sh’s demo persona (“Sergey”, “Acme”). (Static tail trimmed 4 Dec.)
- **The dark product stage** is the only dark surface. It's intended as a “screen”, but someone could still read it as a second visual world.
- **The revision history** is now a compact list beside the café photo, but it is still the most résumé-like part of the page.
- **Desk interaction:** four items have his own close-ups; the other six only print a line. Hotspot positions were placed by eye.
- **Soft images:** the stoic chapter uses two 543 px frames, and the author photo and Bangkok are similar.
- **Athlete evidence** is now real (pull-ups, beach push-ups, the opening waveboard). Still no team sport. The opening clip is a 1024×576 export: soft on large screens.
- **Notes are positioned by % over photos.** That's fragile if crops change. Some notes are hidden on tablet or phone widths by design.
- **Long single page:** sticky nav (Ravix / The goal / Desk / Say hello) plus the four lines in the opening linking to their chapters.
- **Page weight** grew from 208 kB to 456 KiB (Lighthouse) because of the clips; Performance is still 99.
- **uniquely_absurd mode** is a light gimmick (headings go italic, photos tilt). Keep or cut is his call.
- **The OG image is static.** Run `npm run icons` after each birthday so “Draft N” stays right. The page itself updates automatically.
- **No dark mode** (intentional, single theme).

## 6. Pending creative decisions (unresolved; don't invent answers)

1. Does the revised version land? (Show 390 and 1440.)
2. Do the pencil notes sound like him? Will he hand-write them?
3. Use the “We are… Hiring!” note (e.g. in Say hello)? Only if still true.
4. The KitKat “Guess the movie” posters: an easter egg, or leave out?
5. OG image: keep the mountain or cut a frame from the opening clip?
6. Name places in captions? Keep uniquely_absurd mode and the Ferrari?
7. Launch timing; create the `/cal` redirect rule; www → apex 301.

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
| `/cal` | https://calendly.com/rushabh-ravi/30min: **rule not created yet** (15 Dec 2026). `/linkedin` dropped from the list. |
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
| Scenes | `src/components/{Hero,Ravix,Goal,Setup,Hello}.astro` |
| Shared pieces | `Note.astro` (pencil), `Loop.astro` (video), `Photo.astro`, `Draft.astro` |
| Page shell | `src/layouts/Base.astro`, `src/styles/global.css` |
| Scripts | `scripts/prepare-media.mjs`, `capture-ravix.mjs`, `make-icons.mjs`, `check-routes.mjs` |
| Tests | `tests/site.spec.ts`, `tests/shots.mjs`, `playwright.config.ts` |

## 10. Commands

```sh
npm install                 # Node 22+; then `npx playwright install chromium` for tests
npm run dev                 # dev server → http://localhost:4321
npm test                    # astro check + production build + route guard + 34 Playwright tests
npm run build               # → dist/
npx astro preview --background   # serve dist/ on :4321 (stop with: npx astro preview stop)
node tests/shots.mjs /tmp/shots http://localhost:4321 390,1440   # screenshots for visual review
npm run media               # needs raw pics/ (private, local only) + macOS sips + ffmpeg
npm run capture:ravix       # re-record the Ravix demo from ravix.sh
npm run icons               # favicons + og.jpg
npx wrangler deploy --dry-run   # validates Cloudflare config; NEVER `npm run deploy` without approval
```

**On a fresh clone:** `raw pics/` and `concepts/` won't exist. They live only on Rushabh’s Mac. The site still builds, because the processed masters are committed in `src/assets/photos/` and `public/media/`.

## 11. Plan for the next session (prioritised)

1. **Get Rushabh’s reaction to the revised version** at 390 and 1440; settle §6.1–2.
2. **Rewrite the notes with him** (or scan his handwriting). Highest impact, least code.
3. Confirm facts (`CONTENT_REVIEW.md` §1); add an email if wanted.
4. Decide on the hiring note / KitKat posters; regenerate the OG image if the opening changes it.
5. Polish: a phone-specific Ravix recording; check hotspot positions on real devices; consider a mobile-only placement for the opening pencil note (hidden below 900 px today).
6. Pre-launch: refresh docs, `npm test`, Lighthouse, his explicit approval, then `DEPLOYMENT.md` (preview URL first).
