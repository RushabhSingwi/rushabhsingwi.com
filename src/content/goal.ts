/**
 * Proof 03 — the goal. His Instagram bio, set as a proof.
 * Each word opens a contact sheet of photographs: evidence of trying, not of arriving.
 * `pick` is the frame circled in red pencil.
 */
import { photos, type Photo } from './photos';

export type Frame = { photo?: Photo; video?: 'waveboard'; caption: string };

export type Line = {
  id: 'athlete' | 'stoic' | 'warrior' | 'poet';
  lead: string;
  word: string;
  note: string;
  pick: number;
  frames: Frame[];
};

export const goalMargin = ['my Instagram bio, for years.', 'a direction, not a description.'];

export const lines: Line[] = [
  {
    id: 'athlete',
    lead: 'Body of an',
    word: 'athlete.',
    note: 'Strength training. Football, basketball, padel. Waveboarding — apparently at night.',
    pick: 0,
    frames: [
      { photo: photos.gymStory, caption: '“crazy pump, bad story”' },
      { video: 'waveboard', caption: '28.03.24 · 23:22 · one hand on the camera' },
      { photo: photos.sea, caption: '17.12.24 · 08:21' },
    ],
  },
  {
    id: 'stoic',
    lead: 'Mind of a',
    word: 'stoic.',
    note: 'Stoicism and philosophy — reading it is easier than practising it.',
    pick: 0,
    frames: [
      { photo: photos.mistyRock, caption: 'sitting still, for once' },
      { photo: photos.hill, caption: '02.07.23 · 09:27' },
      { photo: photos.mistyRockWide, caption: 'same rock, further back' },
    ],
  },
  {
    id: 'warrior',
    lead: 'Spirit of a',
    word: 'warrior.',
    note: 'Paragliding, mountain roads, water. Saying yes before thinking it through.',
    pick: 0,
    frames: [
      { photo: photos.paragliding, caption: '28.12.23 · 14:45 · off a hill, on purpose' },
      { photo: photos.mountain, caption: '31.12.23 · 09:37 · last morning of the year' },
      { photo: photos.motorcycle, caption: '01.05.23 · 05:24' },
    ],
  },
  {
    id: 'poet',
    lead: 'Heart of a',
    word: 'poet.',
    note: 'Poetry, and ordinary things seen from a slightly odd angle.',
    pick: 0,
    frames: [
      { photo: photos.sky, caption: '15.09.26 · 18:15 · nothing happened' },
      { photo: photos.bangkok, caption: '12.12.24 · 13:09 · Bangkok' },
      { photo: photos.sundae, caption: '27.10.26 · 21:33 · birthday' },
    ],
  },
];

export const goalEnd = 'That’s the goal.';
