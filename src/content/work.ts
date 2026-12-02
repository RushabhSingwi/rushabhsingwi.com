/** Proof 01 — the work. Everything in CONTENT_REVIEW.md marked (copy) is draft wording. */

export const work = {
  margin: 'where the four lines get tested daily.',
  title: 'Ravix: coding agents, now multiplayer.',
  body: [
    'I co-founded Ravi, where I’m President, and we’re building Ravix. A team joins the same Claude Code or Codex thread, steers the agent together, and tries the running app in one place — in the browser, on a cloud machine.',
    'We’re backed by South Park Commons.',
  ],
  cta: { label: 'ravix.sh', href: 'https://ravix.sh' },
  plateCaption: 'Plate 1 — the public demo on ravix.sh, one prompt in.',
};

/**
 * Revision history — the journey, as a draft's changelog.
 * `note` ids link to the footnotes below.
 */
export const revisions = [
  { when: '2021', as: 'student', where: 'RCOEM, Nagpur', note: 'rcoem' },
  { when: '2024', as: 'intern', where: 'Cloaked', note: 'cloaked' },
  { when: '2025', as: 'intern', where: 'Breath AI', note: 'breath' },
  { when: '2026', as: 'engineer', where: 'Anaira AI', note: 'anaira' },
  { when: 'now', as: 'founder', where: 'Ravi', note: 'ravi' },
] as const;

export const footnotes: { id: string; title: string; when: string; text: string }[] = [
  {
    id: 'rcoem',
    title: 'B.Tech, Computer Science & Engineering — Shri Ramdeobaba College of Engineering and Management, Nagpur',
    when: '2021–2025',
    text: 'Where the building started: an automatic timetable generator, a fitness tracker for myself, a Telegram bot that reminds me of things.',
  },
  {
    id: 'cloaked',
    title: 'Cloaked — backend engineering intern',
    when: 'May–Jun 2024',
    text: 'A New York privacy startup. I built their self-service account reset.',
  },
  {
    id: 'breath',
    title: 'Breath AI — software development intern',
    when: 'Jan–Jul 2025',
    text: 'Physiological signal processing, anomaly detection, visualisation, and automating the boring parts.',
  },
  {
    id: 'anaira',
    title: 'Anaira AI — software development engineer',
    when: 'Jan–Jun 2026',
    text: 'Backend and production AI infrastructure: RAG applications, async processing, distributed systems — mostly moving proofs of concept into production.',
  },
  {
    id: 'ravi',
    title: 'Ravi — co-founder & president',
    when: 'now',
    text: 'See above.',
  },
];

export const alsoBuilt = 'On the side: local AI agents, time-series processing, and whatever experiment is open in the other tab.';
export const tools = 'Usually written in Python (Django, DRF, FastAPI) and TypeScript (React), on Postgres, Redis and Docker.';
