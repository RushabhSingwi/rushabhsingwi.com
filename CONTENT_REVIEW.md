# Content review

Private checklist for Rushabh. Nothing here blocks the build; everything here should be looked at before going public. Each item points at the file where the text lives.

Already approved (3 Dec 2026): the sundae captioned *27.10.26 · birthday*, the *Diwali* label on 8 Nov 2026, the public Ravix demo screenshot, and "backed by South Park Commons".
Approved 4 Dec 2026: **rushabh@ravi.id shown publicly** in Say hello (his request), and one video call button (not separate work and personal). Note: the live `/meets` redirect still points at `meet.google.com/xph-surc-sdn`; he wants `vus-gqkt-zoj` (a Cloudflare change, his to make or approve).

Added 15 Dec 2026 (his request): a “30 min with Rushabh” button in Say hello, linking to `rushabhsingwi.com/cal` (`/cal` is a page the site builds that forwards to `https://calendly.com/rushabh-ravi/30min`).
Also approved 4 Dec 2026: the revised direction (cold open on the waveboard clip, scenes 01–04), and **IMG_1035 (him at the desk) used as is**, screens included.

## 1. Facts to confirm

| What the site says | Where | Why it needs a look |
|---|---|---|
| Degree from **Shri Ramdeobaba College of Engineering and Management, Nagpur** | `src/content/work.ts`, structured data in `src/layouts/Base.astro` | To my knowledge RCOEM was granted university status as **Ramdeobaba University** around 2024, which I couldn’t verify against an official source here. Use the exact name printed on your degree certificate. |
| **Cloaked**, “a New York privacy startup”, *May–Jun 2024* | `work.ts` | From your brief. Confirm you’re comfortable naming them. |
| **Breath AI** *Jan–Jul 2025*, **Anaira AI** *Jan–Jun 2026* | `work.ts` | From your brief. |
| Ravi: **co-founder & president**, shown as *now* (no start date) | `work.ts`, `profile.ts` | Add a start year if you want one. |
| “Between Pune and Bangalore” | `src/content/story.ts` | From your brief. |
| Hotspot positions on the desk close-up | `setup.ts` (`spot`) | Checked by eye against the photo. Nudge any that feel off: they’re % of width/height. |

## 2. Copy I wrote in your voice (please read and rewrite freely)

- **Home** (`src/content/explore.ts`): “in short” rows, *plays* “Lifting, football, basketball, padel, waveboards”, *also* “Motorcycles, Valorant, anime”, *works on* “Ravix, as co-founder of Ravi” (from your own list); the doors’ lines “Athlete, stoic, warrior, poet, in photos.”, “Ravix, and the real demo.”, “The setup, with close-ups.”, “From a CS degree to Ravi, by year.” Still mine: the café caption on /work and the desk close-up lines in `setup.ts`.

The red-pencil notes are the site’s personality, and they’re mine until you change them. Every one should be something you’d actually scribble. (Revised 4 Dec 2026: fewer notes.)

- **Cold open** (`story.ts`):
  - Meta description: “Rushabh Singwi. Body of an athlete, mind of a stoic, spirit of a warrior, heart of a poet. That’s the goal.” (his four lines)
- **Ravix** (`work.ts`):
  - The body paragraph, “Invite-only for now.”
  - Demo notes: “one thread, the whole team”, “the app, running”.
- **Revision history** (`work.ts`):
  - Row descriptions, including “Built an automatic timetable generator, a fitness tracker for myself, and a Telegram bot that reminds me of things”, “and automating the boring parts”, “mostly moving proofs of concept into production”.
  - “← you are here”.
- **The goal** (`goal.ts`):
  - Opening photo notes: “the goal, roughly” (the peaks), “me, last morning of 2023”.
  - Under each line: athlete “Strength training. Football, basketball, padel. Anything with a board.”; stoic “Reading it is easier than practising it.”; warrior “Saying yes before thinking it through.”
  - Pencil notes: “my caption, sadly accurate” (gym story), “same pose as the mountain” (Bangkok).
  - Captions: “pull-ups”, “off a hill, on purpose”, “nothing happened”, “fog, a rock”, “same rock, closer”.
- **Desk** (`setup.ts`): “Me at the desk on 30 September, and the desk on its own on Diwali — hence the marigolds. Pick a number for a closer look.”, “5:48, Diwali evening”, “Valorant lives here.”, “Custom build:”, “wearing a Claude sticker”, “For when the trackpad isn’t enough.”, “Wired. They never need charging.”
- **Hello & credits** (`story.ts`):
  - “no forms, just links”
  - “The author, 00:53. Still up.”
  - The influences line (iced coffee, Naruto, JJK, Demon Slayer, Solo Leveling, Marvel, Valorant)
- **404:** “Nothing here.” / “Wrong turn, or a page that never existed. The short links (/meets, /li, /x) still work.”

## 3. Photographs needing your approval

| Photo | Concern |
|---|---|
| `paragliding` | The tandem pilot is a third party. Face mostly hidden by helmet and angle, but recognisable to people who know them. |
| `mountain`, `hill`, `sea`, `misty-rock*`, `bangkok` | Locations are not named, except “Bangkok” (inferred from the Grand Palace). Confirm you’re happy naming it. |
| `motorcycle` | Check the number plate isn’t legible at full size. It’s shown small (contact-sheet thumbnail). |
| `gym-story` | Your own Instagram story, published with its caption “Crazy pump, bad story”. |
| `desk-room` | Shown in the desk scene. The room shows a wallet on a shelf, an air purifier, a power strip. Nothing sensitive that I found; the lock screen shows only the name “Rushabh”. |
| Ravix demo video | A recording of the public demo on ravix.sh (demo persona “Sergey”, demo workspace “Acme”). |
| `mural` | Author photo in “Say hello”. |
| `balance` clip (cold open) | Filmed at home. The used 3.2 s avoid the framed portrait on the wall; furniture is visible. |
| `pullups` clip | A narrow crop; a person standing behind is partly visible (no face). |
| `pushups` clip | Distant swimmers in the background, unidentifiable. |
| `valorant-mvp` | Only your MVP card; your in-game name **Rush128** is published. |
| `ravix-cafe` | A café interior; cropped so no customers are in frame. Café not named. |
| `mountain` | Opens scene 02 and is still the **OG image** (`npm run icons`). |

**Added to the animation branch:** The selected `CD50AC9E…png` appears on About. Rushabh confirmed the portrait is real and its background was edited with AI. He approved using `IMG_0717.HEIC` on Work with the screens visible.

**Deliberately not used:**

- **`file_00000000fa9471fa9654427346b07116.png`** — named like a ChatGPT export, with no provenance data. Treated as possibly AI-edited.
- Family photos (`IMG_3357`, `IMG_3360`, `IMG_3367`), group photos with third parties (`G1190728` snorkelling, `IMG_6473` Jewel Changi, `IMG-20190322-WA0003` school group).

## 4. Missing information

- **A public email address.** Set `email` in `src/content/profile.ts` and the contact list gains an Email row.
- **`rushabhsingwi.com/linkedin`** was dropped from the site's protected list (15 Dec 2026); the site uses `/li`.
- **Project links.** The timetable generator, fitness tracker and Telegram bot are mentioned without links. If any are public, they can become links in the footnote.
- **Instagram and YouTube.** Not researched beyond public metadata: Instagram requires login, and YouTube didn’t list videos to an unauthenticated fetch. Nothing on the site claims anything about either beyond the links.
- **The waveboard video doesn’t show basketball.** It’s night waveboarding only, so the site describes it that way. If the basketball-on-waveboard clip exists, it would make a better frame 02 for *athlete*.

## 5. Optional, later

- **Notes / writing:** if they come, add them as a scene in the same system (marker, sans headings, pencil notes), not as a separate blog design.
- **More timestamped photos.** Every caption shows real capture times, so new photos should come from the camera, not from WhatsApp, which strips times.
- **A photo of the walking pad, or the iced coffee,** if you want them pointed at instead of listed.
- **`/now`** was deliberately cut. If you want it back, it fits best as one line in the opening (“This week: …”).
