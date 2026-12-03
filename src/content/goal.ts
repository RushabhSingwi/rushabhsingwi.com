/**
 * Scene 03 — the goal. His Instagram bio, one line per chapter, each with its photographs in view.
 * Evidence of trying, not of arriving.
 */
import { photos, type Photo } from './photos';

export type Shot = { photo?: Photo; video?: 'pullups' | 'pushups'; caption: string };
export type Chapter = {
  id: 'athlete' | 'stoic' | 'warrior' | 'poet';
  lead: string;
  word: string;
  note: string;
  /** Red-pencil annotation on one of the shots: x/y in % of that shot, arrow direction from the text. */
  pencil?: { on: number; text: string; x: number; y: number; to: 'left' | 'right' | 'up' | 'down' };
  shots: Shot[];
};

export const goalIntro = 'My Instagram bio, for years. A direction, not a description.';

/** The act opens on the mountain: the setup for “That’s the goal.” at the end of the scene. */
export const goalOpening = {
  photo: photos.mountain,
  notes: { peaks: 'the goal, roughly', me: 'me, last morning of 2023' },
};

export const chapters: Chapter[] = [
  {
    id: 'athlete',
    lead: 'Body of an',
    word: 'athlete.',
    note: 'Strength training. Football, basketball, padel. Anything with a board.',
    pencil: { on: 2, text: 'my caption, sadly accurate', x: 8, y: 101, to: 'up' },
    shots: [
      { video: 'pullups', caption: 'pull-ups' },
      { video: 'pushups', caption: '15.12.24 · 16:53' },
      { photo: photos.gymStory, caption: 'an Instagram story' },
    ],
  },
  {
    id: 'stoic',
    lead: 'Mind of a',
    word: 'stoic.',
    note: 'Stoicism and philosophy. Reading it is easier than practising it.',
    shots: [
      { photo: photos.mistyRockWide, caption: 'fog, a rock' },
      { photo: photos.mistyRock, caption: 'same rock, closer' },
    ],
  },
  {
    id: 'warrior',
    lead: 'Spirit of a',
    word: 'warrior.',
    note: 'Paragliding, mountain roads, water. Saying yes before thinking it through.',
    shots: [
      { photo: photos.paragliding, caption: '28.12.23 · 14:45 · off a hill, on purpose' },
      { photo: photos.motorcycle, caption: '01.05.23 · 05:24' },
      { photo: photos.hill, caption: '02.07.23 · 09:27' },
    ],
  },
  {
    id: 'poet',
    lead: 'Heart of a',
    word: 'poet.',
    note: 'Poetry, and ordinary things seen from a slightly odd angle.',
    pencil: { on: 1, text: 'same pose as the mountain', x: 8, y: 101, to: 'up' },
    shots: [
      { photo: photos.sky, caption: '15.09.26 · 18:15 · nothing happened' },
      { photo: photos.bangkok, caption: '12.12.24 · 13:09 · Bangkok' },
      { photo: photos.sundae, caption: '27.10.26 · 21:33 · birthday' },
    ],
  },
];

export const goalEnd = 'That’s the goal.';
