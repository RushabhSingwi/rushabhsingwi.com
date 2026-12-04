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
};

/** Site navigation: home is who he is, then where to go, the rest are pages. */
export const nav = [
  { href: '/about', label: 'About me' },
  { href: '/work', label: 'Work' },
  { href: '/#hello', label: 'Say hello', hi: true },
] as const;

/** Section markers (number + label) per page. */
export const markers = {
  life: { n: '01', label: 'The goal', aside: 'in progress' },
  desk: { label: 'The desk' },
  history: { n: '02', label: 'So far' },
  hello: { n: '', label: 'Say hello', aside: 'no forms, just links' },
} as const;

export const pages = {
  about: { title: 'About me', description: 'Rushabh Singwi: the four things he’s working towards and how he got here.' },
  work: { title: 'Work', description: 'What Rushabh Singwi is building at Ravi, and a look around the desk where he works.' },
};

export const hello = {
  title: 'Say hello.',
  body: 'Building something interesting? Have something to share? Let’s talk.',
  author: 'The author, 00:53. Still up.',
};
