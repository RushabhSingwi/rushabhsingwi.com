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
  body: 'Me at the desk on 30 September, and the desk on its own on Diwali — hence the marigolds. Pick a number for a closer look.',
  /** Shown before anything is picked, so the close-ups are never hidden behind a click. */
  defaultItem: 'macbook',
  /** Permanent pencil notes on the close-up (no interaction needed). */
  notes: {
    clock: '5:48, Diwali evening',
  },
};

export const setup: SetupItem[] = [
  { id: 'macmini', name: 'Apple Mac mini M4 Pro', kind: 'Computer', detail: 'My development machine. Under the monitor riser, wearing a Claude sticker.', spot: { on: 'close', x: 43.5, y: 67.5 }, shots: [{ photo: photos.macmini, caption: '03.12.26 · 23:55' }] },
  { id: 'macbook', name: 'MacBook Air M1', kind: 'Computer', detail: 'The one with the stickers.', spot: { on: 'close', x: 88, y: 58 }, shots: [{ photo: photos.stickers, caption: '03.12.26 · 23:54' }] },
  { id: 'pc', name: 'Windows PC', kind: 'Computer', detail: 'Custom build: Intel Core i5-14400F, RTX 4060 Ti, 32 GB RAM. Valorant lives here.', spot: { on: 'room', x: 24, y: 47 }, shots: [{ photo: photos.pc, caption: '03.12.26 · 23:55' }, { photo: photos.valorantMvp, caption: '15.08.26 · 01:41 · Rush128, MVP' }] },
  { id: 'benq', name: 'BenQ PD3226G', kind: 'Display', detail: '32″ 4K.', spot: { on: 'close', x: 56, y: 40 } },
  { id: 'dualup', name: 'LG DualUp 28MQ780', kind: 'Display', detail: '27.6″ at 16:18 — taller than it is wide.', spot: { on: 'close', x: 21, y: 38 } },
  { id: 'keychron', name: 'Keychron keyboard', kind: 'Input', detail: 'With a wooden wrist rest.', spot: { on: 'close', x: 53, y: 75 } },
  { id: 'trackpad', name: 'Apple Magic Trackpad', kind: 'Input', detail: 'Black.', spot: { on: 'close', x: 31.5, y: 79 } },
  { id: 'mouse', name: 'Redragon Phaser M609', kind: 'Input', detail: 'For when the trackpad isn’t enough.', spot: { on: 'close', x: 82.5, y: 77.5 } },
  { id: 'cmf', name: 'CMF Headphone Pro by Nothing', kind: 'Audio', detail: 'On the wall hook.', spot: { on: 'room', x: 14, y: 25 } },
  { id: 'samsung', name: 'Samsung USB-C earphones', kind: 'Audio', detail: 'Wired. They never need charging.' },
  { id: 'skadis', name: 'IKEA SKÅDIS pegboard', kind: 'Desk', detail: 'Backlit, behind the monitors.', spot: { on: 'close', x: 16, y: 12 }, shots: [{ photo: photos.pegboard, caption: '03.12.26 · 23:55' }] },
  { id: 'walkpad', name: 'Cockatoo WP100 walking pad', kind: 'Desk', detail: 'Out of shot, under the standing desk.' },
];
