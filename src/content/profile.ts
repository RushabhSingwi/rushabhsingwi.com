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
  role: 'Co-founder',
  company: 'Ravi',
  product: { name: 'Ravix', url: 'https://ravix.sh' },
  based: 'Pune ⇄ Bangalore, India',
  /** Not shown on the page. Approved for publication; kept for reference. */
  birthday: { year: 2003, month: 10, day: 27 },
  site: 'https://rushabhsingwi.com',
  description:
    'Rushabh Singwi. Body of an athlete, mind of a stoic, spirit of a warrior, heart of a poet. That’s the goal.',
} as const;

/** Short links on Cloudflare (verified 2 Dec 2026). /cal is not one: it's built by the site (astro.config.mjs `redirects`). */
export const PROTECTED_ROUTES = ['/meets', '/insta', '/li', '/x', '/gh', '/yt'] as const;

export type Link = { label: string; href: string; short?: string; note?: string; action?: boolean; icon: 'video' | 'calendar' | 'linkedin' | 'x' | 'instagram' | 'github' | 'youtube' };

/** Order matters: this is the order on the "Say hello" page. `action` links are buttons; the first is the solid one. */
export const links: Link[] = [
  { label: 'Video call', href: 'https://rushabhsingwi.com/meets', short: '/meets', note: 'my Meet room', action: true, icon: 'video' },
  { label: '30 min with Rushabh', href: 'https://rushabhsingwi.com/cal', short: '/cal', action: true, icon: 'calendar' },
  { label: 'LinkedIn', href: 'https://rushabhsingwi.com/li', short: '/li', icon: 'linkedin' },
  { label: 'X', href: 'https://rushabhsingwi.com/x', short: '/x', icon: 'x' },
  { label: 'Instagram', href: 'https://rushabhsingwi.com/insta', short: '/insta', note: '@uniquely_absurd', icon: 'instagram' },
  { label: 'GitHub', href: 'https://rushabhsingwi.com/gh', short: '/gh', icon: 'github' },
  { label: 'YouTube', href: 'https://rushabhsingwi.com/yt', short: '/yt', note: 'old experiments', icon: 'youtube' },
];

/** Public email, shown as a button next to the video call (approved by him, 4 Dec 2026). */
export const email: string | null = 'rushabh@ravi.id';

/** Profiles for structured data (canonical destinations, not short links). */
export const sameAs = [
  'https://www.linkedin.com/in/rushabh-singwi/',
  'https://x.com/RushabhSingwi',
  'https://www.instagram.com/uniquely_absurd/',
  'https://github.com/RushabhSingwi',
  'https://www.youtube.com/@rushabhsingwi8875',
];
