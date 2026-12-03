/**
 * Pages, markers and the words that open each one.
 * Pencil notes (`note`) are the red annotation layer: short, observational, never claims.
 */

export const hero = {
  first: 'Rushabh',
  last: 'Singwi',
  place: 'Pune · Bangalore',
  /** The four lines are the introduction. Each links to its chapter on /about. */
  specLabel: 'the goal',
  /** Pencil note on the opening clip (observational, true). */
  note: 'ball, phone, board. all at once.',
  caption: 'waveboard · basketball · phone',
};

/** Site navigation: home is glimpses, the rest are pages. */
export const nav = [
  { href: '/about', label: 'About me' },
  { href: '/work', label: 'Work' },
  { href: '/#hello', label: 'Say hello', hi: true },
] as const;

/** Section markers (number + label) per page. */
export const markers = {
  life: { n: '01', label: 'The goal', aside: 'in progress' },
  desk: { n: '02', label: 'The desk' },
  history: { n: '03', label: 'So far' },
  work: { n: '01', label: 'Currently building', aside: 'Ravix' },
  hello: { n: '', label: 'Say hello', aside: 'no forms, just links' },
} as const;

export const pages = {
  about: { title: 'About me', description: 'Rushabh Singwi: the four lines, the desk, and how he got here.' },
  work: { title: 'Work', description: 'Rushabh Singwi is co-founder and President at Ravi, building Ravix: coding agents, now multiplayer.' },
};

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
