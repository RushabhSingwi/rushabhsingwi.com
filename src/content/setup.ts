/**
 * Proof 02 — the desk, itemised. Only equipment Rushabh confirmed.
 * `spot` is the hotspot position on photos.deskClose, as % of width/height.
 * Items without `spot` are listed but not pointed at (not in frame).
 */

export type SetupItem = {
  id: string;
  name: string;
  kind: 'Computer' | 'Display' | 'Input' | 'Audio' | 'Desk';
  detail: string;
  note?: string;
  spot?: { x: number; y: number };
  /** Where it is if not in this photo. */
  elsewhere?: string;
};

export const setupMargin = '8 Nov 2026 — Diwali. hence the marigolds.';
export const setupTitle = 'The desk, itemised.';

export const setup: SetupItem[] = [
  { id: 'dualup', name: 'LG DualUp 28MQ780', kind: 'Display', detail: '27.6″, 16:18 — a monitor that’s taller than it is wide.', spot: { x: 21, y: 38 } },
  { id: 'benq', name: 'BenQ PD3226G', kind: 'Display', detail: '32″ 4K.', note: 'Locked. The password prompt is on page 04.', spot: { x: 56, y: 40 } },
  { id: 'macmini', name: 'Apple Mac mini M4 Pro', kind: 'Computer', detail: 'My development machine. Small enough to hide under the monitor riser.', spot: { x: 43.5, y: 67.5 } },
  { id: 'keychron', name: 'Keychron keyboard', kind: 'Input', detail: 'With a wooden wrist rest.', spot: { x: 53, y: 75 } },
  { id: 'trackpad', name: 'Apple Magic Trackpad', kind: 'Input', detail: 'Black.', spot: { x: 31.5, y: 79 } },
  { id: 'mouse', name: 'Redragon Phaser M609', kind: 'Input', detail: 'For when the trackpad isn’t enough.', spot: { x: 82.5, y: 77.5 } },
  { id: 'macbook', name: 'MacBook Air M1', kind: 'Computer', detail: 'The one with the stickers.', note: 'See page 01.', spot: { x: 88, y: 58 } },
  { id: 'skadis', name: 'IKEA SKÅDIS pegboard', kind: 'Desk', detail: 'Backlit, behind the monitors.', note: 'What it holds up is on page 03.', spot: { x: 12, y: 17 } },
  { id: 'pc', name: 'Windows PC', kind: 'Computer', detail: 'Intel Core i5-14400F, RTX 4060 Ti, 32 GB RAM. Valorant lives here.', elsewhere: 'under the desk, left' },
  { id: 'cmf', name: 'CMF Headphone Pro by Nothing', kind: 'Audio', detail: 'On the wall hooks.', elsewhere: 'on the wall, left' },
  { id: 'samsung', name: 'Samsung USB-C earphones', kind: 'Audio', detail: 'Wired. They don’t need charging.', elsewhere: 'in a pocket' },
  { id: 'walkpad', name: 'Cockatoo WP100 walking pad', kind: 'Desk', detail: 'Under the standing desk, when it’s standing.', elsewhere: 'out of shot' },
];
