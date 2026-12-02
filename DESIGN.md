# Design: “The Desk, in Draft”

## The idea

The website is one real room: Rushabh’s desk, photographed at 17:47 on Diwali, 8 Nov 2026. Everything about him is somewhere in that room. Four objects lead to four **proof sheets**, paper laid on the desk, in the voice of a manuscript still being edited. The version number is his age: **Draft 23 · not final**.

Two ideas, chosen from three directions (see `concepts/` for the storyboards):

- **The Desk** (place): a real interface made of objects he owns. Nothing staged.
- **Draft 23** (words): his bio treated as copy under revision, never as a claim of arrival.

The rejected direction was **One Long Day**: a single day built from photo timestamps. Its best idea survives: every caption shows the real capture time.

**The test:** swap in another founder’s name and photos and the site stops making sense. They don’t have a monitor reading 5:47 in a photo taken at 17:47, marigolds on the keyboard, a waveboard at 23:22, or “Crazy pump, bad story”.

## The story, in scenes

| Scene | Object | What it does |
|---|---|---|
| Cover | the room | Name, Ravix and the premise in five seconds. The pegboard LED glows, and the photo fades up as if the lights came on. |
| 01 | the laptop (stickers: Claude, South Park Commons) | Ravix in one sentence, with the real product as Plate 1. The journey sits in the margin as a **revision history**, details in footnotes: depth without clutter. |
| 02 | the Mac mini | The desk itemised. Hotspots and the inventory are one control. |
| 03 | the pegboard | The emotional centre: the four lines, set huge. Each word opens a contact sheet of evidence, one frame circled in red pencil. “That’s the goal.” gets the proofreader’s mark *stet*: let it stand. |
| 04 | the locked screen | Contact, then a colophon with the author photo (00:53, still up) and the Ferrari (“not mine”). |
| 404 | — | A struck proof, with the photo of him standing arms open at a blank wall. |

## Callbacks (the connective tissue)

- **5:47 / 17:47:** the cover caption reads 17:47 and the monitor in the photo reads 5:47. Nobody points it out.
- **BenQ** (proof 02): “Locked. The password prompt is on page 04.” Page 04 has the lock screen, clock at 5:48 to match the close-up taken a minute later.
- **MacBook** (02) → “See page 01”. **Pegboard** (02) → “What it holds up is on page 03.”
- **Proof 01’s margin**, “where the four lines get tested daily”, foreshadows proof 03 before the lines are shown.
- **The pencil circle** in the favicon is the same stroke that circles frames in proof 03.
- **“Draft 23”** appears on the cover, on every sheet header and in the colophon (“next revision: next birthday”). It increments on 27 Oct, by itself.

## Easter eggs

- **The lock screen accepts any password** and offers a video call instead.
- **A password containing `absurd`** (as in `uniquely_absurd`) unlocks the **Absurd Edition**: every heading goes soft and wonky (Fraunces’ SOFT/WONK axes) and the sheets tilt. It’s per tab; type it again to restore sanity.
- “Exhibit: the Ferrari.”

## Deliberately excluded

Navigation menu, command palette, theme switcher, skills, logos, counters, a hobbies list, an /about, /work, /now or /notes page, the AI-generated portrait, and any photo without a story. One page and a 404.

## Materials and colour

| Token | Value | Use |
|---|---|---|
| `--night` | `#13100d` | the room (background) |
| `--cream` / `--cream-soft` | `#efe5d3` / `#a89880` | text in the room |
| `--lamp` | `#f2a23a` | the pegboard LED and the marigolds: hotspots, index numbers, focus rings in the room |
| `--paper` | `#f4f0e8` | proof sheets |
| `--ink` / `--graphite` | `#15130f` / `#655e54` | text on paper |
| `--pencil` | `#c2371a` | the red pencil: edits, margin notes, selection, the circle (≈5:1 on paper) |

Two accents, each tied to its material: the lamp belongs to the room, the pencil to the paper.

## Type

- **Fraunces** (variable, OFL): display and body. `opsz` 144 for display, auto for text. Roman is instanced with SOFT=0 and WONK=0, weights 300–460, Latin subset: 55 kB. **Italic** keeps SOFT and WONK, because it’s the pencil voice; it loads after the page loads.
- **IBM Plex Mono** (OFL): timestamps, labels, captions; the machine voice. 400 and 500, 12 kB each.
- Licences ship in `public/fonts/*-OFL.txt`.

Scale: display `clamp(40px → 100px)`, h2 `clamp(32px → 60px)`, body ~17–19px, mono 12px.

## Layout

- **Desktop:** the room is `position: sticky`, so the sheets slide over it like paper on a desk, and the room dims as you scroll (CSS scroll-driven animation, with a static fallback). Each sheet has three columns, like a manuscript proof: **margin** (pencil) · **main** · **notes** (mono).
- **Phones:** the statement comes first, then the room, then the sheets as a straight scroll. The room isn’t sticky; margins become lines above the text. The Ravix plate crops to the thread and live preview. Contact sheets go to two columns with the circled frame full width.
- **No horizontal scroll** at any tested width (390, 768, 1440, 1920).

## Motion

Three moments, all disabled under `prefers-reduced-motion`:

1. The room’s lights come on (1.6s brightness fade) and the LED glow rises.
2. The red pencil draws its circle when a contact sheet appears.
3. The lock screen shakes on a wrong password.

Hover states are colour and short shifts only. The waveboard clip plays only while visible, never under reduced motion, and has a pause button.

## Interaction and accessibility

- The cover index is the keyboard path. The hotspots are pointer shortcuts to the same links, and hovering either lights the other (CSS `:has`, no JS).
- **Setup:** hotspots and list rows are `aria-pressed` buttons; the readout is a polite live region.
- **Goal:** words are an ARIA tablist (arrows, Home/End).
- **Without JS:** every sheet and every detail is visible.
- axe (WCAG 2.2 AA tags): 0 violations on desktop and mobile. Lighthouse Accessibility: 100.

## References looked at

Screenshots taken 2 Dec 2026: rauno.me, paco.me, emilkowal.ski, patrickcollison.com, bruno-simon.com, joshwcomeau.com, brittanychiang.com, leerob.com, robinsloan.com, maggieappleton.com, craigmod.com, frankchimero.com.

The lesson taken: the memorable ones commit to **one** idea (Rauno’s disc, Bruno’s car, Craig Mod’s walks) and keep everything else quiet. Principles borrowed, not identities: Patrick Collison’s plainness, Robin Sloan’s voice, Craig Mod’s respect for paper.
