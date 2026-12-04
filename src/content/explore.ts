/**
 * Home: who he is at a glance, then where to go next.
 * The “in short” rows use his own list from the brief; the paths describe what is behind each door, nothing more.
 */
import { photos, type Photo } from './photos';

export const inShort = [
  { label: 'plays', text: 'Lifting, football, basketball, padel, waveboards' },
  { label: 'also', text: 'Motorcycles, Valorant, anime' },
];

export type Path = { title: string; text: string; href: string; photo: Photo };

export const exploreLabel = 'Explore';

export const paths: Path[] = [
  { title: 'About me', text: 'Four things I’m working towards, and how I got here.', href: '/about', photo: photos.mountain },
  { title: 'Work', text: 'See Ravix in action and look around my desk.', href: '/work', photo: photos.ravix },
];
