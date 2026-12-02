# Content review

Private checklist for Rushabh. Nothing here blocks the build; everything here should be looked at before going public. Each item points at the file where the text lives.

Already approved (3 Dec 2026): the sundae captioned *27.10.26 · birthday*, the *Diwali* label on 8 Nov 2026, the public Ravix demo screenshot, and "backed by South Park Commons".

## 1. Facts to confirm

| What the site says | Where | Why it needs a look |
|---|---|---|
| Degree from **Shri Ramdeobaba College of Engineering and Management, Nagpur** | `src/content/work.ts`, structured data in `src/layouts/Base.astro` | To my knowledge RCOEM was granted university status as **Ramdeobaba University** around 2024, which I couldn’t verify against an official source here. Use the exact name printed on your degree certificate. |
| **Cloaked**, “a New York privacy startup”, *May–Jun 2024* | `work.ts` | From your brief. Confirm you’re comfortable naming them. |
| **Breath AI** *Jan–Jul 2025*, **Anaira AI** *Jan–Jun 2026* | `work.ts` | From your brief. |
| Ravi: **co-founder & president**, shown as *now* (no start date) | `work.ts`, `profile.ts` | Add a start year if you want one. |
| “Between Pune and Bangalore” | `src/content/room.ts` | From your brief. |
| **CMF Headphone Pro** is the pair on the wall hooks | `src/content/setup.ts` | Two pairs hang on the wall in the room photo. I didn’t label which is which. |
| Walking pad sits “under the standing desk, when it’s standing” | `setup.ts` | My wording. Confirm it’s used that way. |
| Mac mini, “small enough to hide under the monitor riser” | `setup.ts` | Visible in the photo, but confirm. |
| Hotspot positions on the desk close-up | `setup.ts` (`spot`) | Checked by eye against the photo. Nudge any that feel off: they’re % of width/height. |

## 2. Copy I wrote in your voice (please read and rewrite freely)

Margin notes and captions are the site’s personality. They’re mine until you change them.

- **Cover:** “This is where I build Ravix. Everything else is somewhere in this room.” / “I’m Rushabh — an engineer who became a co-founder, now President at Ravi… Still working out the rest.” (`room.ts`)
- **Proof 01 margin:** “where the four lines get tested daily.” (`work.ts`)
- **Footnote, RCOEM:** “Where the building started: an automatic timetable generator, a fitness tracker for myself, a Telegram bot that reminds me of things.” (`work.ts`)
- **Footnote, Breath AI:** “…and automating the boring parts.”
- **“On the side”** and **“Usually written in…”** lines (`work.ts`)
- **Proof 02:** “Valorant lives here.”, “For when the trackpad isn’t enough.”, “Wired. They don’t need charging.” (`setup.ts`)
- **Proof 03 margin:** “my Instagram bio, for years. / a direction, not a description.” (`goal.ts`)
- **Notes under each word** (`goal.ts`), especially:
  - stoic: “reading it is easier than practising it.”
  - warrior: “Saying yes before thinking it through.”
- **Captions:** “sitting still, for once”, “off a hill, on purpose”, “last morning of the year”, “nothing happened”, “one hand on the camera” (`goal.ts`)
- **Proof 04:** “corrections welcome.”, the lock-screen replies, “Photographs mine. The Ferrari isn’t.”, “Made under the influence of iced coffee, Naruto, Jujutsu Kaisen, Demon Slayer, Solo Leveling, Marvel, and Valorant.” (`room.ts` → `colophon`)
- **404:** “cut in an earlier revision. or never written.” / “a dead end. arms open anyway.” (`src/pages/404.astro`)

## 3. Photographs needing your approval

| Photo | Concern |
|---|---|
| `paragliding` | The tandem pilot is a third party. Face mostly hidden by helmet and angle, but recognisable to people who know them. |
| `mountain`, `hill`, `sea`, `misty-rock*`, `bangkok` | Locations are not named, except “Bangkok” (inferred from the Grand Palace). Confirm you’re happy naming it. |
| `motorcycle` | Check the number plate isn’t legible at full size. It’s shown small (contact-sheet thumbnail). |
| `gym-story` | Your own Instagram story, published with its caption “Crazy pump, bad story”. |
| `desk-room` | The room shows a wallet on a shelf, an air purifier, a power strip. Nothing sensitive that I found; the lock screen shows only the name “Rushabh”. |
| `mural` | Used as the author photo in the colophon. |

**Deliberately not used:**

- **`CD50AC9E-B621-4191-B44B-04D86BE0D7C4.png`** — **AI-generated.** It carries an OpenAI C2PA manifest marking it as `trainedAlgorithmicMedia` (gpt-image).
- **`file_00000000fa9471fa9654427346b07116.png`** — named like a ChatGPT export, with no provenance data. Treated as possibly AI-edited.
- Family photos (`IMG_3357`, `IMG_3360`, `IMG_3367`), group photos with third parties (`G1190728` snorkelling, `IMG_6473` Jewel Changi, `IMG-20190322-WA0003` school group).
- `IMG_0717`: its screens show code and app content.

## 4. Missing information

- **A public email address.** Set `email` in `src/content/profile.ts` and the contact list gains an Email row.
- **`rushabhsingwi.com/linkedin` is broken today** (returns Cloudflare error 522). The site uses `/li`, which works. Fix or delete the `/linkedin` rule (see DEPLOYMENT.md).
- **Project links.** The timetable generator, fitness tracker and Telegram bot are mentioned without links. If any are public, they can become links in the footnote.
- **Instagram and YouTube.** Not researched beyond public metadata: Instagram requires login, and YouTube didn’t list videos to an unauthenticated fetch. Nothing on the site claims anything about either beyond the links.
- **The waveboard video doesn’t show basketball.** It’s night waveboarding only, so the site describes it that way. If the basketball-on-waveboard clip exists, it would make a better frame 02 for *athlete*.

## 5. Optional, later

- **Notes / writing:** add them as new proof sheets (a 05 on the desk: the notebook?), not a separate blog design.
- **More timestamped photos.** Every caption shows real capture times, so new photos should come from the camera, not from WhatsApp, which strips times.
- **A photo of the walking pad, or the iced coffee,** if you want them pointed at instead of listed.
- **`/now`** was deliberately cut. If you want it back, it fits best as a single line on the cover (“This week: …”).
