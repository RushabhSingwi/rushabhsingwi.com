/**
 * Who, and how to reach him. Edit freely — every page reads from here.
 *
 * PROTECTED SHORT LINKS: the rushabhsingwi.com/<x> URLs below are Cloudflare
 * Redirect Rules, not pages. Never create a page at those paths.
 * The list is enforced at build time by scripts/check-routes.mjs.
 */

export const profile = {
  name: 'Rushabh Singwi',
  shortName: 'Rushabh',
  role: 'Co-founder & President',
  company: 'Ravi',
  product: { name: 'Ravix', url: 'https://ravix.sh' },
  based: 'Pune ⇄ Bangalore, India',
  /** Used only to compute the draft number (= age) on the page. Approved for publication. */
  birthday: { year: 2003, month: 10, day: 27 },
  site: 'https://rushabhsingwi.com',
  description:
    'Rushabh Singwi. Draft 23, not final: builds things (Ravix, lately), lifts, rides, plays Valorant, reads the stoics. Still working on all of it.',
} as const;

/** Short links already live on Cloudflare (verified 2 Dec 2026). */
export const PROTECTED_ROUTES = ['/meets', '/insta', '/li', '/x', '/gh', '/yt', '/linkedin'] as const;

export type Link = { label: string; href: string; short?: string; note?: string };

/** Order matters: this is the order on the "Say hello" page. */
export const links: Link[] = [
  { label: 'Video call', href: 'https://rushabhsingwi.com/meets', short: '/meets', note: 'my Meet room' },
  { label: 'LinkedIn', href: 'https://rushabhsingwi.com/li', short: '/li' },
  { label: 'X', href: 'https://rushabhsingwi.com/x', short: '/x' },
  { label: 'Instagram', href: 'https://rushabhsingwi.com/insta', short: '/insta', note: '@uniquely_absurd' },
  { label: 'GitHub', href: 'https://rushabhsingwi.com/gh', short: '/gh' },
  { label: 'YouTube', href: 'https://rushabhsingwi.com/yt', short: '/yt', note: 'old experiments' },
];

/** Public email — not provided yet. Set a string to show a copy-email button. */
export const email: string | null = null;

/** Profiles for structured data (canonical destinations, not short links). */
export const sameAs = [
  'https://www.linkedin.com/in/rushabh-singwi/',
  'https://x.com/RushabhSingwi',
  'https://www.instagram.com/uniquely_absurd/',
  'https://github.com/RushabhSingwi',
  'https://www.youtube.com/@rushabhsingwi8875',
];
