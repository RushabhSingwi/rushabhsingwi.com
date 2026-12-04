/**
 * Scene 03 — the goal. His Instagram bio, one line per chapter, each with its photographs in view.
 * Evidence of trying, not of arriving.
 */
import { photos, type Photo } from './photos';

export type Shot = { photo?: Photo; video?: 'pullups' | 'pushups' | 'nightWaveboard'; caption: string };
export type Chapter = {
  id: 'athlete' | 'stoic' | 'warrior' | 'poet';
  lead: string;
  word: string;
  note: string;
  shots: Shot[];
};

export const goalIntro = 'My Instagram bio, for years. A direction, not a description.';

/** The act opens on the mountain: the setup for “That’s the goal.” at the end of the scene. */
export const goalOpening = {
  photo: photos.mountain,
  note: 'the goal, roughly',
  caption: 'The last morning of 2023',
};

export const sher = {
  lines: [
    'Chahe meri raat rahat se khafa ho jaye,',
    'Bas unse mulaqat fir ek dafa ho jaye.',
    'Chahe sunaale mujhe wo baatein hazaar,',
    'Khuda... kaash mujhe dobara usi se pyaar ho jaye',
  ],
  author: 'Rushabh Singwi',
  handle: '@rushabh_ki_rachnae',
  url: 'https://www.instagram.com/rushabh_ki_rachnae/',
  photo: photos.sher,
};

export const chapters: Chapter[] = [
  {
    id: 'athlete',
    lead: 'Body of an',
    word: 'athlete.',
    note: 'Strength training. Football, basketball, padel. Anything with a board.',
    shots: [
      { video: 'pushups', caption: 'Push-ups at the water’s edge' },
      { video: 'pullups', caption: 'Pull-ups' },
      { video: 'nightWaveboard', caption: 'Waveboarding at night' },
    ],
  },
  {
    id: 'stoic',
    lead: 'Mind of a',
    word: 'stoic.',
    note: 'Stoicism and philosophy. Reading it is easier than practising it.',
    shots: [
      { photo: photos.mistyRockWide, caption: 'Sitting in the fog' },
    ],
  },
  {
    id: 'warrior',
    lead: 'Spirit of a',
    word: 'warrior.',
    note: 'Paragliding, mountain roads, water. Saying yes before thinking it through.',
    shots: [
      { photo: photos.paragliding, caption: 'Off a hill, on purpose' },
      { photo: photos.motorcycle, caption: 'Out at dawn' },
      { photo: photos.sea, caption: 'A morning on the water' },
    ],
  },
  {
    id: 'poet',
    lead: 'Heart of a',
    word: 'poet.',
    note: 'I write sher and share them on Instagram.',
    shots: [
      { photo: photos.sky, caption: 'Nothing happened' },
    ],
  },
];

export const goalEnd = 'That’s the goal.';
