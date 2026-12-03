#!/usr/bin/env node
/**
 * Renders the favicon set and the Open Graph image from HTML, with the site's own fonts.
 *   npm run icons
 * Monogram: "rs" in Fraunces italic, circled in red pencil — the same circle as proof 03.
 */
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const pub = root + 'public/';
// Fonts inlined as data URLs: pages created with setContent can't load file:// URLs.
const f64 = (name) => 'data:font/woff2;base64,' + readFileSync(pub + 'fonts/' + name).toString('base64');
const font = `
  @font-face { font-family: S; src: url(${f64('instrument-sans.woff2')}); font-weight: 400 700; font-stretch: 75% 100%; }
  @font-face { font-family: P; src: url(${f64('fraunces-pencil.woff2')}); }
  @font-face { font-family: M; src: url(${f64('plex-mono-400.woff2')}); }
  * { margin: 0; box-sizing: border-box; } body { -webkit-font-smoothing: antialiased; }`;

const circle = `<svg viewBox="0 0 120 120" style="position:absolute;inset:6%;width:88%;height:88%;overflow:visible"><path d="M62 8 C 98 6, 114 34, 112 62 C 110 96, 86 114, 58 112 C 24 110, 8 88, 9 58 C 10 28, 34 10, 70 11" fill="none" stroke="#c8361a" stroke-width="7" stroke-linecap="round"/></svg>`;
const mono = (size) => `<html><head><style>${font}
  body { width: ${size}px; height: ${size}px; background: #f1efea; position: relative; display: grid; place-items: center; overflow: hidden; }
  b { font: 400 ${size * 0.5}px/1 P; font-variation-settings: 'opsz' 144; letter-spacing: -0.05em; color: #121110; margin-top: -${size * 0.06}px; margin-left: -${size * 0.03}px; }
</style></head><body>${circle}<b>rs</b></body></html>`;

// Draft number = age today (same rule as the page). Re-run `npm run icons` after each birthday.
const born = { y: 2003, m: 10, d: 27 };
const now = new Date();
const draft = now.getFullYear() - born.y - (now.getMonth() + 1 < born.m || (now.getMonth() + 1 === born.m && now.getDate() < born.d) ? 1 : 0);
const portrait = root + 'src/assets/photos/mountain.jpg';
const pm = await sharp(portrait).metadata();
const cw = Math.round(pm.height * 0.8);
const left = Math.round(Math.min(pm.width - cw, Math.max(0, 0.58 * pm.width - cw / 2)));
const pB64 = (await sharp(portrait).extract({ left, top: 0, width: cw, height: pm.height }).resize(440).jpeg({ quality: 84 }).toBuffer()).toString('base64');
const og = `<html><head><style>${font}
  body { width: 1200px; height: 630px; background: #f1efea; color: #121110; display: grid; grid-template-columns: 1fr 440px; gap: 56px; padding: 56px 64px; font-family: S; }
  .t { display: flex; flex-direction: column; justify-content: space-between; }
  .k { font: 400 20px M; color: #6b665e; }
  .k b { font-weight: 400; color: #c8361a; position: relative; }
  .k svg { position: absolute; left: -4%; top: -48%; width: 110%; height: 196%; overflow: visible; }
  h1 { font-weight: 600; font-stretch: 80%; font-size: 150px; line-height: .84; letter-spacing: -0.05em; }
  p { font-size: 27px; line-height: 1.3; color: #3a3732; max-width: 22ch; }
  .u { font: 400 18px M; color: #6b665e; }
  img { width: 440px; height: 518px; object-fit: cover; border-radius: 2px; }
</style></head><body><div class="t">
  <div class="k">Draft ${draft} · <b>not final<svg viewBox="0 0 120 40" preserveAspectRatio="none"><path d="M64 4 C 100 2, 117 12, 114 22 C 110 34, 70 38, 40 36 C 12 34, 3 26, 6 17 C 9 8, 34 3, 72 5" fill="none" stroke="#c8361a" stroke-width="2" stroke-linecap="round"/></svg></b></div>
  <h1>Rushabh<br>Singwi</h1>
  <p>Body of an athlete.<br>Mind of a stoic.<br>Spirit of a warrior.<br>Heart of a poet.</p>
  <div class="u">rushabhsingwi.com</div></div>
  <img src="data:image/jpeg;base64,${pB64}"></body></html>`;

const browser = await chromium.launch();
async function render(html, w, h, out) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  const buf = await page.screenshot({ type: 'png' });
  await page.close();
  if (out) writeFileSync(out, buf);
  return buf;
}
const big = await render(mono(512), 512, 512, pub + 'icon-512.png');
await sharp(big).resize(192).png().toFile(pub + 'icon-192.png');
await sharp(await render(mono(180), 180, 180)).png().toFile(pub + 'apple-touch-icon.png');
// 32px favicon rendered at 32 directly reads better than a downscale.
const fav = await render(mono(64), 64, 64);
await sharp(fav).resize(32).png().toFile(pub + 'favicon-32.png');
// ICO containing a single 32px PNG (valid since Vista; every modern browser accepts it).
const png32 = await sharp(fav).resize(32).png().toBuffer();
const ico = Buffer.alloc(22);
ico.writeUInt16LE(0, 0); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4);
ico.writeUInt8(32, 6); ico.writeUInt8(32, 7); ico.writeUInt8(0, 8); ico.writeUInt8(0, 9);
ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12); ico.writeUInt32LE(png32.length, 14); ico.writeUInt32LE(22, 18);
writeFileSync(pub + 'favicon.ico', Buffer.concat([ico, png32]));
// SVG favicon: embeds the 512 render so the italic Fraunces shape is preserved without shipping the font.
const b64 = (await sharp(big).resize(128).png().toBuffer()).toString('base64');
writeFileSync(pub + 'icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><image width="128" height="128" href="data:image/png;base64,${b64}"/></svg>`);
await sharp(await render(og, 1200, 630)).jpeg({ quality: 86, mozjpeg: true }).toFile(pub + 'og.jpg');
await browser.close();
console.log('icons + og.jpg written to public/');
process.exit(0);
