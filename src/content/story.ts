/**
 * The scenes, in order, and the words that open each one.
 * Pencil notes (`note`) are the red annotation layer — short, observational, never claims.
 */

export const hero = {
  kicker: 'Draft 23',
  notFinal: 'not final',
  first: 'Rushabh',
  last: 'Singwi',
  intro:
    'Co-founder & President at Ravi, building Ravix — coding agents, now multiplayer. An engineer before that. Based between Pune and Bangalore. Still working on the rest.',
  /** The four lines, stated up front as the spec. Each links to its chapter in scene 02. */
  specLabel: 'the goal',
  /** Pencil note on the opening clip (observational, true). */
  note: 'ball, phone, board. all at once.',
  caption: 'waveboard · basketball · phone',
};

/** Scene markers. `id` doubles as the anchor and the nav entry. */
export const scenes = [
  { id: 'work', n: '01', label: 'Currently building', nav: 'Ravix' },
  { id: 'life', n: '02', label: 'The goal', nav: 'The goal' },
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
  revision: 'Next revision: next birthday.',
  absurdHint: 'uniquely_absurd mode',
  postCredits: 'Not mine.',
};
