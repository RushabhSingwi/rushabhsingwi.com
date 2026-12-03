/**
 * Home: glimpses of his life. Each is one real photo or clip, one short line, and where it leads.
 * Captions use real capture times only (omitted when unknown).
 */
import { photos, video, type Photo } from './photos';

export type Glimpse = {
  photo?: Photo;
  video?: keyof typeof video;
  line: string;
  taken?: string;
  href: string;
  to: string;
};

export const glimpsesLabel = 'A few glimpses. Each one leads somewhere.';

export const glimpses: Glimpse[] = [
  { photo: photos.paragliding, line: 'Off a hill, on purpose.', taken: photos.paragliding.taken, href: '/about#l-warrior', to: 'About me' },
  { video: 'pullups', line: 'Pull-ups.', href: '/about#l-athlete', to: 'About me' },
  { photo: photos.valorantMvp, line: 'Rush128, MVP.', taken: photos.valorantMvp.taken, href: '/about#desk', to: 'The desk' },
  { photo: photos.ravixCafe, line: 'Lately: Ravix.', taken: photos.ravixCafe.taken, href: '/work', to: 'Work' },
  { photo: photos.sundae, line: 'Birthday.', taken: photos.sundae.taken, href: '/about#l-poet', to: 'About me' },
  { photo: photos.deskMe, line: 'Where most of it happens.', taken: photos.deskMe.taken, href: '/about#desk', to: 'The desk' },
  { photo: photos.mountain, line: 'The last morning of 2023.', taken: photos.mountain.taken, href: '/about#life', to: 'The goal' },
];
