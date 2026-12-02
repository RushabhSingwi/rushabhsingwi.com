# Assets needed

Photos and videos that would make the existing design better, in priority order. Nothing here blocks the current site. Each request is tied to something the design already uses; this is not a wishlist for new features.

**For every photo and video:**

- Send the **original files** straight from the phone or camera, not WhatsApp, Instagram or screenshot exports. The site shows real capture times, and exports strip them.
- Drop them into `raw-assets/` (private, git-ignored). They get processed with `npm run media`.
- **Keep screens, notifications and documents out of frame.** Avoid third-party faces unless that person has agreed.
- **Landscape vs portrait matters**, so follow the orientation given.

## P1: noticeably improves what's already there

| # | Asset | Angle and framing | Light | What it enables | Matching frames? |
|---|---|---|---|---|---|
| 1 | **The basketball-on-a-waveboard video**, if it exists | Whatever exists. If re-shooting: phone on a tripod or held by someone else, **portrait 9:16**, full body plus the hoop in frame, 10–20 s | Daylight or a well-lit court | Replaces or joins frame 01 of *Body of an athlete*. It's the single most "you" clip anywhere. | No |
| 2 | **Full-resolution original of the mural portrait** (`IMG_20240812_005315_907`, 12 Aug 2024, 00:53) | Same photo. Only the 647×809 version was provided. | — | “The author, 00:53. Still up.” in *Say hello* currently looks soft on retina screens | No |
| 3 | **Sticker-covered MacBook lid, close-up** | Lid closed on the desk, camera **directly above, parallel to the lid**, whole lid in frame with ~10% margin, landscape | Soft, even daylight; no reflections across the lid (avoid overhead point lights) | Detail view for hotspot “MacBook Air M1”, and a proper image for the pencil note “stickers: Claude, South Park Commons” | No |
| 4 | **Pegboard (SKÅDIS) close-up** | **Straight-on, square to the board**, whole board in frame, landscape, phone at board-centre height | LED strip **on**, room lights dim but not dark (the look of the 17:47 photo) | Detail view for hotspot “IKEA SKÅDIS pegboard”: what’s actually hung on it | No |
| 5 | **The custom gaming PC** | **3/4 view from the front-left** at case height, whole case in frame, portrait, side glass visible | Its own RGB on, plus a little room light so the case edges read | Detail view for hotspot “Windows PC” (custom build, so no manufacturer photo exists) | No |

## P2: fills gaps in the story

| # | Asset | Angle and framing | Light | What it enables | Matching frames? |
|---|---|---|---|---|---|
| 6 | **Strength training**: you mid-lift, not a mirror selfie | Side-on, **full body plus the bar**, portrait, someone else holding the phone | Gym light is fine. Avoid mirrors and other people. | *Body of an athlete* currently relies on an Instagram-story collage. This would be real evidence. | No |
| 7 | **Football, basketball or padel**: one action frame | Wide enough to show the sport, you identifiable, landscape | Daylight / floodlights | Same chapter. The note already mentions these sports with no photo to back them up. | No |
| 8 | **Full-resolution originals of the two misty-rock photos** (`motion_photo_5585…`, `motion_photo_2173…`) | Same photos. Only 543×965 Motion Photo frames were provided. | — | *Mind of a stoic* uses both; they're the softest images on the site | No |
| 9 | **Full-resolution original of the Bangkok photo** (`IMG_0860-1`, 627×836) | Same photo | — | *Heart of a poet*: “same pose as the mountain” | No |
| 10 | **Room wide shot showing the walking pad and the headphones wall** | **Same tripod position and focal length as `IMG_1296`** (standing at the room’s entrance corner), portrait, desk raised if you walk while working | Same as the 17:47 photo: LED on, daylight from the window | Lets the walking pad and the CMF headphones get real hotspots (one is “not pictured” today, the other is only pointed at from far away) | **Yes**, if it replaces the current wide shot: match framing so the existing hotspots can be re-measured quickly. Not needed if it's a separate image. |
| 11 | **Captions to confirm, no new photo needed**: where the misty rocks, the hill (2 Jul 2023), the mountain (31 Dec 2023) and the sea (17 Dec 2024) were | — | — | Real place names in captions (adventure reads stronger with places) | — |

## P3: nice to have

| # | Asset | Angle and framing | Light | What it enables | Matching frames? |
|---|---|---|---|---|---|
| 12 | **A recent portrait** that isn’t on a mountain. Candid, at eye level, you looking near the camera, **portrait 4:5**, head and shoulders plus some context | Daylight, open shade | Alternative opening portrait; lets the mountain photo move into *Spirit of a warrior* | No |
| 13 | **Iced coffee on the desk**, top-down or 45°, square | Window light | A small detail for the credits’ “made under the influence of iced coffee” | No |
| 14 | **Motorcycle on a mountain road**: wide, you small in the frame, landscape | Golden hour | *Spirit of a warrior* (the current ride photo is on a city road) | No |
| 15 | **Ravix recorded on a phone-width screen** (or permission to record a real, non-confidential team thread) | Screen recording, 9:16 or 1:1 | — | The product demo is hard to read on phones (see HANDOFF.md) | No |

## Equipment product photos (manufacturer images)

These come from manufacturer sources, not from you, so they're tracked separately in `EQUIPMENT_IMAGERY.md` along with their licensing status. Still needed from you to pick the right product images:

- **Keychron keyboard: exact model** (e.g. K2 / K8 / Q-series) and switch/keycap colourway.
- **MacBook Air M1: colour** (Space Grey, Silver or Gold).
- **Magic Trackpad: generation** (USB-C or Lightning). It's black.
- **CMF Headphone Pro: colour.**
- **Samsung USB-C earphones: model or product link.**
- **SKÅDIS: board size** (it looks black).
- **Redragon Phaser M609: a product link.** The M609 couldn't be found on redragonshop.com.
- Licensing research so far: **no manufacturer image is cleared for publication.** Your own close-ups (#3–5) are the realistic path for the laptop, pegboard and PC.
