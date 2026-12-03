/**
 * Home: who he is at a glance, then where to go next.
 * The “in short” rows use his own list from the brief; the paths describe what is behind each door, nothing more.
 */
import { photos, type Photo } from './photos';

export const inShort: { label: string; text: string; href?: string }[] = [
  { label: 'plays', text: 'Lifting, football, basketball, padel, waveboards' },
  { label: 'also', text: 'Motorcycles, Valorant, anime' },
  { label: 'works on', text: 'Ravix, as co-founder of Ravi', href: '/work' },
];

export type Path = { title: string; text: string; href: string; photo?: Photo };

export const exploreLabel = 'Explore';

export const paths: Path[] = [
  { title: 'The goal', text: 'Athlete, stoic, warrior, poet, in photos.', href: '/about#life', photo: photos.mountain },
  { title: 'Work', text: 'Ravix, and the real demo.', href: '/work', photo: photos.ravixCafe },
  { title: 'The desk', text: 'The setup, with close-ups.', href: '/about#desk', photo: photos.deskRoom },
  { title: 'So far', text: 'From a CS degree to Ravi, by year.', href: '/about#so-far' },
];
