# rushabhsingwi.com

Rushabh Singwi’s corner of the internet: one real room, four proof sheets. Static Astro site, no backend, no tracking. See `DESIGN.md` for the idea.

## Run it

```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # → dist/, then checks that no page shadows a short link
npm run preview      # serve dist/
npm test             # type check + build + Playwright (desktop & mobile, incl. axe)
```

Requires Node 22+. Media scripts also need macOS `sips` and `ffmpeg`.

## Change something

| To change… | Edit |
|---|---|
| Name, role, links, email | `src/content/profile.ts` |
| Cover text, chapter list, contact & colophon copy | `src/content/room.ts` |
| Ravix text, revision history, footnotes | `src/content/work.ts` |
| Equipment and hotspot positions | `src/content/setup.ts` (`spot` = % of the close-up photo) |
| The four lines, their photos and notes | `src/content/goal.ts` |
| Photo alt text, capture times, crops | `src/content/photos.ts` |

You never need to touch a component to change a sentence or swap a photo.

## Photos and video

Originals live in `raw-assets/`, which is git-ignored and never deployed.

1. Add the original there, and a line to `MANIFEST` in `scripts/prepare-media.mjs`.
2. Run `npm run media`. This writes metadata-free masters to `src/assets/photos/` and the video to `public/media/`.
3. Register the photo in `src/content/photos.ts` with alt text and its **real** capture time.

Other scripts:

- `npm run capture:ravix` refreshes the Ravix product screenshot from the public demo on ravix.sh.
- `npm run icons` regenerates the favicon set and `og.jpg`. Run it after each birthday: the OG image shows the draft number.

## Deploy

Cloudflare Workers static assets (`wrangler.jsonc`). **Read `DEPLOYMENT.md` first.** It covers the protected short links (`/meets`, `/insta`, `/li`, `/x`, `/gh`, `/yt`) and the DNS step.

```sh
npm run deploy   # build + wrangler deploy
```

## Other docs

- `DESIGN.md`: concept, scenes, callbacks, type, colour, motion
- `ASSET_SELECTION.md`: every photo, where it goes and why; what was left out
- `CONTENT_REVIEW.md`: facts and copy for Rushabh to confirm
- `DEPLOYMENT.md`: hosting, redirects, go-live and rollback
- `CLAUDE.md`: notes for AI-assisted editing
- `concepts/` (local only, git-ignored): the three original creative directions and storyboards
