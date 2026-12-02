# Design — “Draft 23”

## The idea

A person who is still developing, presented like a working draft: **Draft 23 — not final**. The draft number is his age, and it increments on his birthday. Over the draft runs one layer of **red-pencil annotation**, short handwritten notes, like a reviewer marking up a design or a pull request. That layer appears on the portrait, the product, the photographs and the desk, and it holds the whole site together.

The desk is the **signature interaction**, not the interface. (The earlier “Desk, in Draft” prototype is tagged `prototype-bc` in git.)

**The test:** swap in another founder’s name and photos and it stops making sense. They don’t have “the goal, roughly” pointing at real Himalayan peaks, a monitor reading 5:48 a minute after the wide shot, or “Crazy pump, bad story” annotated *my caption, sadly accurate*.

## How it unfolds

| # | Scene | Job | Notes |
|---|---|---|---|
| — | **Opening** | Establish the main character in five seconds | Huge name, his face (31.12.23, 09:37), one sentence: role, Ravix, engineer, where, still working on the rest. Pencil: circles *not final*; “me, last morning of 2023”; “the goal, roughly” → the peaks. |
| 01 | **Currently building** | Ravix as an exciting product | The page’s one dark surface is a *screen*: the real public demo recorded playing (prompt → Claude Code builds → game running). The pencil crosses onto it: “one thread, the whole team”, “the app, running”, “a cloud machine, not a laptop”. |
| 02 | **Changelog** | The professional story at a glance | Releases of a person: Draft 17 (RCOEM) → Draft 23 (Ravi). Student → Engineer → Founder. Pencil: “← you are here”. |
| 03 | **The goal** | Personality, the emotional centre | Each of the four lines is its own chapter with its photos in plain view. Every chapter has its own composition: tall and staggered (athlete), quiet with air (stoic), the widest frame on the page (warrior), an ordinary sky made big (poet). Ends on **That’s the goal.** with *stet — let it stand*. |
| 04 | **The desk** | Signature interaction | Wide and close-up photos, 10 numbered hotspots, the full inventory always visible. Pencil marks the clock, the stickers and the marigolds. |
| 05 | **Say hello** | Contact, plainly | One big “Video call” button and five links. The author photo (00:53, still up). |
| — | Credits / post-credits | Reward for reaching the end | Colophon, the uniquely_absurd mode button, then “· · ·” and the Ferrari: *Not mine.* |

## Setups and payoffs

- **“the goal, roughly”** points at the peaks in the opening photo. Scene 03 ends on “That’s the goal.”
- **Arms open:** the mountain (opening), Bangkok (“same pose as the mountain”), the blank wall (404: “a dead end. arms open anyway.”).
- **Draft numbers:** the header, the opening, every changelog row (computed from age at each step) and the credits (“Next revision: next birthday.”).
- **Time:** the desk caption says 17:47, the close-up’s note says the monitor shows “5:48 — a minute after the wide shot”, and both photos carry their real timestamps.
- **The pencil circle** around *not final* is the same stroke as the favicon’s circle.

## Easter eggs

- **uniquely_absurd mode:** type `absurd` anywhere, or press the dashed button in the credits. Headings switch to the soft, wonky pencil face and photos tilt. It lasts for the tab.
- The post-credits Ferrari.

## Removed on purpose

The fake password input (contact is now direct), proof-sheet overlays, the dark-room / cream-paper split, tabs hiding the four lines, footnote-only career details, the roman serif. One page and a 404.

## Visual system

**One ground, one ink, one pencil.**

| Token | Value | Use |
|---|---|---|
| `--ground` | `#f1efea` | the page: a warm working-draft white |
| `--ink` / `--ink-2` / `--muted` | `#121110` / `#3a3732` / `#6b665e` | text |
| `--rule` | `#d8d3c9` | hairlines |
| `--pencil` | `#c8361a` | annotations, emphasis, focus, the one accent (~5:1 on ground) |
| `--stage` | `#141311` | the product screen only |
| `--pencil-on-stage` | `#ff7a52` | annotations on the stage |

**Type, by role:**

- **Instrument Sans** (variable wdth/wght, OFL): the person in the present tense. Name and headings at 600 weight, condensed to 80–84% width, tight tracking. Body text at 400.
- **Fraunces Italic, instanced soft and wonky** (OFL): the pencil, used for notes and the last word of each line (“Body of an *athlete.*”). Nowhere else.
- **IBM Plex Mono** (OFL): the record. Timestamps, draft numbers, scene markers, captions.
- **Budget:** 102 kB total (54 + 36 + 12), all subset to Latin and preloaded.

**Layout:**

- 12-column grid; container `clamp(1360px, 80vw, 1600px)`.
- Every scene opens with the same thin rule and mono marker (`01 — Currently building`).
- Photos share one treatment: square corners, a mono timestamp caption, and no frames or shadows except the product screen.

**Motion:** restrained and always skippable.

- Text and photos settle 18px into place once, as they enter.
- Pencil arrows draw in, and their text follows.
- The circle around *not final* draws once on load.
- Loops play only while visible and have pause controls.
- `prefers-reduced-motion` turns all of it off.
- Without JS, everything is visible.

## Accessibility and performance (measured 3 Dec 2026)

- **Lighthouse (local, simulated):** mobile Performance 98–99, Accessibility 100, Best Practices 100, SEO 100; desktop 100 across all four.
- **Mobile load:** LCP 2.2s, CLS 0, page weight 208 kB.
- **axe (WCAG 2.2 AA tags):** 0 violations on desktop and mobile.
- **Playwright:** 32 tests, covering interactions, keyboard, reduced motion, no-JS, 404 and metadata.
