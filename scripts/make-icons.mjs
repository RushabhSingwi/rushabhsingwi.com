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
  @font-face { font-family: F; src: url(${f64('fraunces-normal.woff2')}); font-weight: 300 460; }
  @font-face { font-family: F; src: url(${f64('fraunces-italic.woff2')}); font-weight: 300 460; font-style: italic; }
  @font-face { font-family: M; src: url(${f64('plex-mono-400.woff2')}); }
  * { margin: 0; box-sizing: border-box; } body { -webkit-font-smoothing: antialiased; }`;

const circle = `<svg viewBox="0 0 120 120" style="position:absolute;inset:6%;width:88%;height:88%;overflow:visible"><path d="M62 8 C 98 6, 114 34, 112 62 C 110 96, 86 114, 58 112 C 24 110, 8 88, 9 58 C 10 28, 34 10, 70 11" fill="none" stroke="#c2371a" stroke-width="7" stroke-linecap="round"/></svg>`;
const mono = (size) => `<html><head><style>${font}
  body { width: ${size}px; height: ${size}px; background: #f4f0e8; position: relative; display: grid; place-items: center; overflow: hidden; }
  b { font: italic 400 ${size * 0.5}px/1 F; font-variation-settings: 'opsz' 144, 'SOFT' 100, 'WONK' 1; letter-spacing: -0.05em; color: #15130f; margin-top: -${size * 0.06}px; margin-left: -${size * 0.03}px; }
</style></head><body>${circle}<b>rs</b></body></html>`;

// Draft number = age today (same rule as the page). Re-run `npm run icons` after each birthday.
const born = { y: 2003, m: 10, d: 27 };
const now = new Date();
const draft = now.getFullYear() - born.y - (now.getMonth() + 1 < born.m || (now.getMonth() + 1 === born.m && now.getDate() < born.d) ? 1 : 0);
const deskImg = root + 'src/assets/photos/desk-room.jpg';
const deskB64 = (await sharp(deskImg).resize(520).jpeg({ quality: 82 }).toBuffer()).toString('base64');
const og = `<html><head><style>${font}
  body { width: 1200px; height: 630px; background: #13100d; color: #efe5d3; display: grid; grid-template-columns: 420px 1fr; gap: 64px; padding: 44px 64px 44px 44px; font-family: F; }
  img { width: 420px; height: 542px; object-fit: cover; filter: brightness(.85); }
  .t { display: flex; flex-direction: column; justify-content: space-between; padding: 8px 0; }
  .top { font: 400 17px M; color: #a89880; display: flex; justify-content: space-between; border-bottom: 1px solid #3a3128; padding-bottom: 14px; }
  .top b { color: #f2a23a; font-weight: 400; }
  h1 { font-weight: 320; font-size: 76px; line-height: 1; letter-spacing: -0.03em; font-variation-settings: 'opsz' 144; }
  h1 span { display: block; color: #a89880; font-size: 44px; line-height: 1.1; margin-top: 18px; letter-spacing: -0.02em; }
  .foot { font: 400 17px M; color: #a89880; }
</style></head><body><img src="data:image/jpeg;base64,${deskB64}"><div class="t">
  <div class="top"><span>Rushabh Singwi</span><b>Draft ${draft} · not final</b></div>
  <h1>This is where I build Ravix.<span>Everything else is somewhere in this room.</span></h1>
  <div class="foot">rushabhsingwi.com</div></div></body></html>`;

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
