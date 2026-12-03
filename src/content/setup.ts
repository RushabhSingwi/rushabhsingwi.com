/**
 * Scene 04 — the desk. Only equipment Rushabh confirmed.
 * `spot` = hotspot on a photo: `on` picks the photo, x/y are % of its width/height.
 * Items without `spot` are listed as not pictured.
 */

import { photos, type Photo } from './photos';

export type SetupItem = {
  id: string;
  name: string;
  kind: 'Computer' | 'Display' | 'Input' | 'Audio' | 'Desk';
  detail: string;
  spot?: { on: 'close' | 'room'; x: number; y: number };
  /** His own close-ups, shown when the item is picked (never manufacturer images unless cleared). */
  shots?: { photo: Photo; caption: string }[];
};

export const desk = {
  title: 'Where most of it happens.',
  body: 'Me at the desk on 30 September, and the desk on its own on Diwali, hence the marigolds. Pick a number for a closer look.',
  /** Shown before anything is picked, so the close-ups are never hidden behind a click. */
  defaultItem: 'macbook',
  /** Permanent pencil notes on the close-up (no interaction needed). */
  notes: {
    clock: '5:48, Diwali evening',
  },
};

/** Only the things that say something about him, each with his own close-up. No gear list, no specs. */
export const setup: SetupItem[] = [
  { id: 'pc', name: 'The gaming PC', kind: 'Computer', detail: 'Custom build. Valorant lives here.', spot: { on: 'room', x: 24, y: 47 }, shots: [{ photo: photos.pc, caption: '03.12.26 · 23:55' }, { photo: photos.valorantMvp, caption: '15.08.26 · 01:41 · Rush128, MVP' }] },
  { id: 'skadis', name: 'The pegboard', kind: 'Desk', detail: 'Backlit, behind the monitors.', spot: { on: 'close', x: 16, y: 12 }, shots: [{ photo: photos.pegboard, caption: '03.12.26 · 23:55' }] },
  { id: 'macmini', name: 'Mac mini', kind: 'Computer', detail: 'My development machine, wearing a Claude sticker.', spot: { on: 'close', x: 43.5, y: 67.5 }, shots: [{ photo: photos.macmini, caption: '03.12.26 · 23:55' }] },
  { id: 'macbook', name: 'MacBook Air', kind: 'Computer', detail: 'The one with the stickers.', spot: { on: 'close', x: 88, y: 58 }, shots: [{ photo: photos.stickers, caption: '03.12.26 · 23:54' }] },
];
