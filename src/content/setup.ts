/**
 * Scene 04 — the desk. Only equipment Rushabh confirmed.
 * `spot` = hotspot on a photo: `on` picks the photo, x/y are % of its width/height.
 * Items without `spot` are listed as not pictured.
 */

export type SetupItem = {
  id: string;
  name: string;
  kind: 'Computer' | 'Display' | 'Input' | 'Audio' | 'Desk';
  detail: string;
  spot?: { on: 'close' | 'room'; x: number; y: number };
};

export const desk = {
  title: 'Where most of it happens.',
  body: 'The desk, photographed at 17:47 on Diwali — hence the marigolds. Tap anything numbered.',
  /** Permanent pencil notes on the close-up (no interaction needed). */
  notes: {
    clock: '5:48 — a minute after the wide shot',
    stickers: 'stickers: Claude, South Park Commons',
    marigolds: 'Diwali, 8 Nov 2026',
  },
};

export const setup: SetupItem[] = [
  { id: 'macmini', name: 'Apple Mac mini M4 Pro', kind: 'Computer', detail: 'My development machine. Hides under the monitor riser.', spot: { on: 'close', x: 43.5, y: 67.5 } },
  { id: 'macbook', name: 'MacBook Air M1', kind: 'Computer', detail: 'The one with the stickers.', spot: { on: 'close', x: 88, y: 58 } },
  { id: 'pc', name: 'Windows PC', kind: 'Computer', detail: 'Intel Core i5-14400F, RTX 4060 Ti, 32 GB RAM. Valorant lives here.', spot: { on: 'room', x: 25, y: 64 } },
  { id: 'benq', name: 'BenQ PD3226G', kind: 'Display', detail: '32″ 4K.', spot: { on: 'close', x: 56, y: 40 } },
  { id: 'dualup', name: 'LG DualUp 28MQ780', kind: 'Display', detail: '27.6″ at 16:18 — taller than it is wide.', spot: { on: 'close', x: 21, y: 38 } },
  { id: 'keychron', name: 'Keychron keyboard', kind: 'Input', detail: 'With a wooden wrist rest.', spot: { on: 'close', x: 53, y: 75 } },
  { id: 'trackpad', name: 'Apple Magic Trackpad', kind: 'Input', detail: 'Black.', spot: { on: 'close', x: 31.5, y: 79 } },
  { id: 'mouse', name: 'Redragon Phaser M609', kind: 'Input', detail: 'For when the trackpad isn’t enough.', spot: { on: 'close', x: 82.5, y: 77.5 } },
  { id: 'cmf', name: 'CMF Headphone Pro by Nothing', kind: 'Audio', detail: 'On the wall hooks.', spot: { on: 'room', x: 16, y: 38 } },
  { id: 'samsung', name: 'Samsung USB-C earphones', kind: 'Audio', detail: 'Wired. They never need charging.' },
  { id: 'skadis', name: 'IKEA SKÅDIS pegboard', kind: 'Desk', detail: 'Backlit, behind the monitors.', spot: { on: 'room', x: 31, y: 35 } },
  { id: 'walkpad', name: 'Cockatoo WP100 walking pad', kind: 'Desk', detail: 'Out of shot, under the standing desk.' },
];
