/**
 * Home: his life as a film. Real shots in the order they were taken, one per screen.
 * No captions: each scene shows only its real capture date and time, and where it leads
 * (named with his own four lines, or the page it belongs to).
 */
import { photos, video, type Photo } from './photos';

export type Scene = {
  photo?: Photo;
  video?: keyof typeof video;
  /** Real capture time, 'dd.mm.yy · hh:mm'. */
  taken: string;
  href: string;
  to: string;
  /** Low-resolution sources are shown smaller rather than stretched. */
  maxw?: number;
};

const warrior = { href: '/about#l-warrior', to: 'Spirit of a warrior' };
const poet = { href: '/about#l-poet', to: 'Heart of a poet' };
const athlete = { href: '/about#l-athlete', to: 'Body of an athlete' };
const desk = { href: '/about#desk', to: 'The desk' };

export const film: Scene[] = [
  { photo: photos.motorcycle, taken: photos.motorcycle.taken!, ...warrior },
  { photo: photos.hill, taken: photos.hill.taken!, ...warrior },
  { photo: photos.paragliding, taken: photos.paragliding.taken!, ...warrior },
  { photo: photos.mountain, taken: photos.mountain.taken!, href: '/about#life', to: 'The goal' },
  { photo: photos.bangkok, taken: photos.bangkok.taken!, ...poet },
  { video: 'pushups', taken: video.pushups.taken!, ...athlete, maxw: 960 },
  { photo: photos.valorantMvp, taken: photos.valorantMvp.taken!, ...desk },
  { photo: photos.sky, taken: photos.sky.taken!, ...poet },
  { photo: photos.deskMe, taken: photos.deskMe.taken!, ...desk },
  { photo: photos.sundae, taken: photos.sundae.taken!, ...poet },
  { photo: photos.ravixCafe, taken: photos.ravixCafe.taken!, href: '/work', to: 'Work' },
];

/** '28.12.23 · 14:45' → '2023' */
export const yearOf = (taken: string) => `20${taken.slice(6, 8)}`;
