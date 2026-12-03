/**
 * The scenes, in order, and the words that open each one.
 * Pencil notes (`note`) are the red annotation layer — short, observational, never claims.
 */

export const hero = {
  first: 'Rushabh',
  last: 'Singwi',
  place: 'Pune · Bangalore',
  /** The four lines are the introduction. Each links to its chapter in scene 01. */
  specLabel: 'the goal',
  /** Pencil note on the opening clip (observational, true). */
  note: 'ball, phone, board. all at once.',
  caption: 'waveboard · basketball · phone',
};

/** Scene markers. `id` doubles as the anchor and the nav entry. */
export const scenes = [
  { id: 'life', n: '01', label: 'The goal', nav: 'The goal' },
  { id: 'work', n: '02', label: 'For work', nav: 'Work' },
  { id: 'desk', n: '03', label: 'The desk', nav: 'Desk' },
  { id: 'hello', n: '04', label: 'Say hello', nav: 'Say hello' },
] as const;

export const hello = {
  title: 'Say hello.',
  body: 'Building something interesting? Have something to share? Let’s talk.',
  author: 'The author, 00:53. Still up.',
  colophon: [
    'Set in Instrument Sans, Fraunces and IBM Plex Mono.',
    'Photographs mine. Built with Astro. No tracking.',
    'Made under the influence of iced coffee, Naruto, Jujutsu Kaisen, Demon Slayer, Solo Leveling, Marvel, and Valorant.',
  ],
  absurdHint: 'uniquely_absurd mode',
  postCredits: 'Not mine.',
};
