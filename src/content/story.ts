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
  cta: [
    { label: 'What I’m building', href: '#work' },
    { label: 'Say hello', href: '#hello' },
  ],
  /** Pencil notes on the portrait (positions are % of the photo box). */
  notes: {
    me: 'me, last morning of 2023',
    peaks: 'the goal, roughly',
  },
};

/** Scene markers. `id` doubles as the anchor and the nav entry. */
export const scenes = [
  { id: 'work', n: '01', label: 'Currently building', nav: 'Work' },
  { id: 'changelog', n: '02', label: 'Changelog', nav: null },
  { id: 'life', n: '03', label: 'The goal', nav: 'Life' },
  { id: 'desk', n: '04', label: 'The desk', nav: 'Desk' },
  { id: 'hello', n: '05', label: 'Say hello', nav: 'Hello' },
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
