> **4 Dec 2026, later:** the “Draft 23 / not final” framing is retired (no draft numbers, “not final”, revisions or *stet*). Opening = name + “Pune · Bangalore” + the four lines + the clip, no paragraph. Ravix is “02 For work”, after The goal. Header right: @uniquely_absurd. Read the rest of this file with that in mind.
>
> **4 Dec 2026, latest:** the one-page story is split into three pages. `/` = name, four lines, clip, then his life as a film (one shot per screen, in capture order, no captions), then Say hello. `/about` = The goal, The desk (no gear list), So far. `/work` = Ravix. Scene numbering restarts per page.

# Design — “Draft 23”

## The idea

A person who is still developing, presented like a working draft: **Draft 23 — not final**. The draft number is his age, and it increments on his birthday. Over the draft runs one layer of **red-pencil annotation**, short handwritten notes, like a reviewer marking up a design or a pull request. That layer appears on the portrait, the product, the photographs and the desk, and it holds the whole site together.

The desk is the **signature interaction**, not the interface. (The earlier “Desk, in Draft” prototype is tagged `prototype-bc` in git.)

**The test:** swap in another founder’s name and photos and it stops making sense. They don’t open on themselves waveboarding across a living room with a basketball and a phone, have “the goal, roughly” pointing at real Himalayan peaks, a Valorant MVP behind the PC hotspot, or “Crazy pump, bad story” annotated *my caption, sadly accurate*.

## How it unfolds

Revised 4 Dec 2026 (approved direction): open on the character, not a postcard; fold the résumé into the product scene; let the four lines be the spine. The job title is part of his life, not the headline: The goal comes before Ravix.

| # | Scene | Job | Notes |
|---|---|---|---|
| — | **Cold open** | Establish the main character in three seconds | Huge name; one sentence about the person (building things, Ravix lately, then his own list: lifting, football, basketball, padel, waveboards, motorcycles, Valorant, anime, stoicism, poetry); the four lines set small as **the spec** (“the goal”), each linking to its chapter. Beside it the character beat: a silent loop of him riding a waveboard indoors, spinning a basketball, reading his phone. Pencil: circles *not final*; “ball, phone, board. all at once.” |
| 01 | **The goal** | The emotional centre | Opens on the mountain, full width: “the goal, roughly” → the peaks. Four chapters, each with its own composition. *Athlete* is now real training: a tall pull-up strip beside a wide beach push-up loop, plus his own “Crazy pump, bad story”. Ends on **That’s the goal.** with *stet*. |
| 02 | **Currently building** | Ravix as an exciting product, then how he got here | Dark *screen* with the real public demo, trimmed to the 5.6 s where something happens. Back on paper: Ravix on his own laptop in a café (24.11.26), beside the **revision history** (Draft 17 RCOEM → Draft 23 Ravi, “← you are here”). |
| 03 | **The desk** | Signature interaction, with him in it | Him leaning on the desk (30.09.26) + the desk alone on Diwali (08.11.26). Numbered hotspots open his own close-ups: sticker lid, Mac mini (Claude sticker), the PC **and a Valorant MVP screen** (Rush128, 24/9/8), the pegboard. The sticker lid is shown from the start; inventory listed below. |
| 04 | **Say hello** | Contact, plainly | Header “Say hello” is always visible in red. Video call button and five links. The author photo (00:53, still up). |
| — | Credits / post-credits | Reward for reaching the end | Colophon, uniquely_absurd mode, then the Ferrari: *Not mine.* |

## Setups and payoffs

- **The four lines** are stated in the cold open as a spec (small, a table of contents) and paid off in scene 02, which saves “That’s the goal.” for its last frame.
- **“the goal, roughly”** points at the peaks at the start of scene 02; the scene ends on “That’s the goal.”
- **Balance:** the cold open (ball, phone, board) is the thesis: company, body, mind, all at once, mostly upright.
- **Ravix twice:** the demo on a screen, then the same landing page on his own laptop in a café; the Claude and South Park Commons stickers come back on the desk.
- **Valorant:** “Valorant lives here” on the PC hotspot opens the proof: Rush128, MVP.
- **Arms open:** the mountain (opening), Bangkok (“same pose as the mountain”), the blank wall (404: “a dead end. arms open anyway.”).
- **Draft numbers:** the header, the opening, every changelog row (computed from age at each step) and the credits (“Next revision: next birthday.”).
- **Time:** every photo carries its real capture time; the close-up’s note reads the lock screen: “5:48, Diwali evening” (the photo is 17:48).
- **The pencil circle** around *not final* is the same stroke as the favicon’s circle.

## Easter eggs

- **uniquely_absurd mode:** type `absurd` anywhere, or press the dashed button in the credits. Headings switch to the soft, wonky pencil face and photos tilt. It lasts for the tab.
- The post-credits Ferrari.

## Removed on purpose

The fake password input (contact is now direct), proof-sheet overlays, the dark-room / cream-paper split, tabs hiding the four lines, footnote-only career details, the roman serif. On 4 Dec 2026: the mountain as the opening portrait (moved to open scene 02), the hero buttons, the standalone changelog scene, the night waveboard clip, and three pencil notes (“sitting still. rare.”, “front seat, feet up”, the Diwali label). One page and a 404.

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
- **Mobile load:** LCP 2.2s, CLS 0. Page weight 456 KiB in Lighthouse (was 208 kB): the opening clip (~160 kB) starts after `load`; the rest is lazy media inside Chrome's look-ahead. Lighthouse 4 Dec: mobile 99 / 100 / 100 / 100.
- **axe (WCAG 2.2 AA tags):** 0 violations on desktop and mobile.
- **Playwright:** 34 tests, covering interactions, keyboard, reduced motion, no-JS, 404 and metadata.
