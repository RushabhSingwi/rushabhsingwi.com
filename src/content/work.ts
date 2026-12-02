/** Scene 01 (Ravix) and scene 02 (changelog). Ravix wording follows ravix.sh’s own public positioning. */
import { profile } from './profile';

export const ravix = {
  title: 'Coding agents, now multiplayer.',
  body:
    'I co-founded Ravi, where I’m President, and we’re building Ravix. Share a Claude Code or Codex thread with your team: teammates join, guide the agent, and try the running app together — in the browser, on a cloud machine.',
  backed: 'Backed by South Park Commons.',
  invite: 'Invite-only for now.',
  cta: { label: 'ravix.sh', href: 'https://ravix.sh' },
  caption: 'The public demo on ravix.sh, recorded as-is: one prompt, one running app.',
  /** Pencil notes on the product demo (positions are % of the video box). */
  notes: {
    thread: 'one thread, the whole team',
    preview: 'the app, running',
    env: 'a cloud machine, not a laptop',
  },
};

/** Draft number = age at the start of each chapter. */
function draftAt(year: number, month: number) {
  const b = profile.birthday;
  return year - b.year - (month < b.month ? 1 : 0);
}

export type Change = {
  draft: number | 'now';
  when: string;
  phase: 'Student' | 'Engineer' | 'Founder';
  role: string;
  where: string;
  text: string;
};

export const changelog: Change[] = [
  {
    draft: draftAt(2021, 8),
    when: '2021',
    phase: 'Student',
    role: 'B.Tech, Computer Science',
    where: 'Shri Ramdeobaba College of Engineering and Management, Nagpur',
    text: 'Built an automatic timetable generator, a fitness tracker for myself, and a Telegram bot that reminds me of things.',
  },
  {
    draft: draftAt(2024, 5),
    when: 'May 2024',
    phase: 'Engineer',
    role: 'Backend engineering intern',
    where: 'Cloaked · New York',
    text: 'A privacy startup. I built their self-service account reset.',
  },
  {
    draft: draftAt(2025, 1),
    when: 'Jan 2025',
    phase: 'Engineer',
    role: 'Software development intern',
    where: 'Breath AI',
    text: 'Physiological signal processing, anomaly detection, visualisation, and automating the boring parts.',
  },
  {
    draft: draftAt(2026, 1),
    when: 'Jan 2026',
    phase: 'Engineer',
    role: 'Software development engineer',
    where: 'Anaira AI',
    text: 'Production AI infrastructure — RAG, async processing, distributed systems — mostly moving proofs of concept into production.',
  },
  {
    draft: 'now',
    when: 'Now',
    phase: 'Founder',
    role: 'Co-founder & President',
    where: 'Ravi',
    text: 'Building Ravix.',
  },
];

export const toolbox =
  'Usually in Python (Django, DRF, FastAPI) and TypeScript (React), on Postgres, Redis and Docker. On the side: local AI agents and time-series experiments.';
