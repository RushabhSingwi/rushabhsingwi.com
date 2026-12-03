# Asset selection

All originals stay in `raw pics/` (git-ignored, never deployed). `npm run media` reads **only** the files listed in `scripts/prepare-media.mjs`, strips all metadata (EXIF, GPS, camera serials, C2PA), bakes in orientation, and writes clean masters to `src/assets/photos/`. Astro then builds responsive WebP + JPEG fallbacks at the widths each placement needs.

Verified on the built site: 165 published images, **0** with EXIF/XMP/IPTC. Video exported with `-map_metadata -1` and no audio.

Times below are the real capture times from the originals; the site prints them as-is.

## Used

| Original | Optimised master | Taken | Placement | Crop / treatment | Why |
|---|---|---|---|---|---|
| `IMG_1296.HEIC` | `desk-room.jpg` (1800×2400) | 08.11.26 17:47 | **Not shown since 4 Dec 2026** (replaced by `desk-me`); master kept in case it returns | 3:4 | — |
| `workspace/IMG_1299.HEIC` | `desk-close.jpg` (2800×2100) | 08.11.26 17:48 | **04 Desk**: close-up, 7 hotspots, pencil notes on clock, stickers, marigolds | Full frame | Every confirmed device visible and sharp. |
| (recording of the ravix.sh public demo) | `public/media/ravix-demo.{mp4,webm}` (1136×710, 12.5 s, 86 kB) + poster | 3 Dec 2026 | **01 Ravix**: the product screen | Full window on desktop; square crop on thread + preview on phones | Real product, really running: prompt → Claude Code → live preview. Captured by `npm run capture:ravix`. No mock-ups. |
| `1000182363.webp` | `gym-story.jpg` | — | **03**, *athlete*, pencil: “my caption, sadly accurate” | 9:16 | Your own joke, “Crazy pump, bad story”: effort without pretending. |
| `20240328_232223.mp4` (s 11.2–15.8) | `public/media/waveboard.{mp4,webm}` + `-poster.webp` | 28.03.24 23:22 | **03**, *athlete*, first frame | 540×960, rotated upright, silent 4.6 s loop | Real, imperfect, at night: honest evidence of the athlete line. |
| `20241217_082104.jpg` | `sea.jpg` | 17.12.24 08:21 | *athlete* | 4:5 | Water sports, tiny figure, big sea. |
| `motion_photo_5585959403112102796.jpg` | `misty-rock.jpg` | — | *stoic* | 4:5 | Stillness. Low-res (543×965), fine at thumbnail size. |
| `IMG_6224.HEIC` | `hill.jpg` | 02.07.23 09:27 | *stoic* | 4:5 | Alone on a hillside under a grey sky. |
| `motion_photo_2173165617765568261.jpg` | `misty-rock-wide.jpg` | — | *stoic* | 4:5 | Same rock, further back: the size of a person in the frame. |
| `DSC_0063.JPG` | `paragliding.jpg` | 28.12.23 14:45 | *warrior*, widest frame on the page | 4:5, focus 45/45 | Literally stepping off a hill. |
| `20231231_093738.jpg` | `mountain.jpg` | 31.12.23 09:37 | **Opening portrait** + OG image | 4:5, focus 64% (face centred, peaks behind) | The strongest photo of you: smiling, real, adventurous. The peaks become “the goal, roughly”. |
| `20230501_052429.jpg` | `motorcycle.jpg` | 01.05.23 05:24 | *warrior* | 4:5 | Dawn ride. |
| `IMG_0828.HEIC` | `sky.jpg` | 15.09.26 18:15 | *poet*, largest frame in the chapter | 4:5 | An ordinary sky, looked at properly. |
| `IMG_0860-1.jpg` | `bangkok.jpg` | 12.12.24 13:09 | *poet* | 4:5 | Arms open to a palace. Low-res, fine small. |
| `IMG_1237.HEIC` | `sundae.jpg` | 27.10.26 21:33 | *poet* | 4:5 | A birthday sundae (approved). |
| `IMG_20240812_005315_907.jpg` | `mural.jpg` | 12.08.24 00:53 | **05 Say hello**: “The author, 00:53. Still up.” | 4:5 | Your warmest real portrait, as the closing face. Low-res (647×809), shown at ≤300 px. |
| `20260325_233059.jpg` | `ferrari.jpg` | 25.03.26 23:31 | **Post-credits**: “Not mine.” | 4:3, tilted | A small reward for scrolling to the very end. |
| `20260325_090850.jpg` | `wall.jpg` | 25.03.26 09:08 | **404** | 3:4 | Arms open at a blank wall: a dead end, cheerfully. |
| `3e8d6292-…mov` (s 12.0–15.2) | `public/media/balance.{mp4,webm}` + poster | — (export; no reliable time) | **Cold open** | 4:5, 480 px, silent | The character beat: board, ball, phone, all at once. The segment avoids the framed family portrait visible elsewhere in the clip. |
| `IMG_2658.MOV` (s 6.0–9.6) | `public/media/pullups.*` | — (no date in file) | *athlete*, tall strip | Narrow crop around him only | Real strength training. People watching are outside the crop. |
| `IMG_1044.MOV` (s 2.0–5.2) | `public/media/pushups.mp4` + poster | 15.12.24 16:53 (local) | *athlete*, wide | 16:9, MP4 only (VP9 was larger) | Push-ups at the water’s edge. Distant swimmers are unidentifiable. |
| `IMG_1035.HEIC` | `desk-me.jpg` | 30.09.26 12:33 | **03 Desk**, left plate, hotspots 1–2 | 3:4 | Him in the workspace: the desk belongs to a person. Screens show some text: **approved as is** by Rushabh, 4 Dec 2026. |
| `IMG_1428.HEIC` | `ravix-cafe.jpg` | 24.11.26 14:34 | **01 Ravix**, beside the revision history | Cropped above the tables (no customers in frame) | The product in the wild, on his own laptop. |
| `IMG_1531.HEIC` | `stickers.jpg` | 03.12.26 23:54 | Desk close-up (MacBook Air), shown by default | Full frame | Claude, SPC, OpenAI, Anthropic, Tech Week stickers. |
| `IMG_1532.HEIC` | `pegboard.jpg` | 03.12.26 23:55 | Desk close-up (SKÅDIS) | Full frame | What’s actually on the pegboard. |
| `IMG_1533.HEIC` | `macmini.jpg` | 03.12.26 23:55 | Desk close-up (Mac mini) | Full frame | The Claude sticker on the Mac mini. |
| `IMG_1534.HEIC` | `pc.jpg` | 03.12.26 23:55 | Desk close-up (PC) | Full frame | The custom build. |
| `IMG_0600.HEIC` | `valorant-mvp.jpg` | 15.08.26 01:41 | Desk close-up (PC), next to the case | Only his MVP card (other players’ names cropped out) | “Valorant lives here”, proved. |

## Not used, and why

Added 4 Dec 2026 and not used (yet): `IMG_1034` (near-duplicate of IMG_1035), `IMG_1166`/`IMG_1167` (night desk, monitors off: no matching frame for a day→night transition), `EA49C5E9…jpg` (scoreboard shows other players’ names), `IMG_1276` (gaming café, not his), `IMG_0964` (“We are… Hiring!” note: needs his OK and a current date), `IMG_0602`/`IMG_0603` (“Guess the movie / Win a KitKat” posters: candidate easter egg, needs context), `20240328_232223.mp4` (night waveboard clip, superseded by the indoor one).


| Original | Reason |
|---|---|
| `CD50AC9E-B621-4191-B44B-04D86BE0D7C4.png` | **AI-generated** (OpenAI C2PA manifest, `trainedAlgorithmicMedia`). Never use as a portrait. |
| `file_00000000fa9471fa9654427346b07116.png` | ChatGPT-export filename, no provenance. Possibly AI-edited. |
| `IMG_3357.heif`, `IMG_3360.heif`, `IMG_3367.heif` | Family. |
| `G1190728.JPG`, `IMG_6473.HEIC`, `IMG-20190322-WA0003.jpg` | Identifiable third parties. |
| `workspace/IMG_0717.HEIC` | Screens show code and app content. |
| `workspace/IMG_1298.HEIC` | Near-duplicate of IMG_1296. |
| `IMG_20240812_005315_831.jpg` | Near-duplicate of the mural photo (looking away). |
| `IMG_20240418_141907_491.jpg`, `IMG_6179.heif` | Singapore skyline: no person, no story the site needs. |
| `20260316_105924.jpg`, `Photo on 30-09-26 at 12.34 pm.jpg` | Home interiors / webcam selfie. Weaker than what’s used, and more private. |

## Photos that would make the site better

- **The basketball-on-a-waveboard video**, if it exists. It would be the best frame on the site.
- **A wider shot of the room** showing the walking pad.
- **Anything with a real timestamp.** The captions rely on capture times, so send originals from the camera roll, not WhatsApp exports.

## Replacing or adding a photo

1. Put the original in `raw pics/`.
2. Add a row to `MANIFEST` in `scripts/prepare-media.mjs`, then run `npm run media`.
3. Add it to `src/content/photos.ts` with alt text and its real `taken` time.
4. Reference it where it belongs, e.g. a frame in `src/content/goal.ts`.
