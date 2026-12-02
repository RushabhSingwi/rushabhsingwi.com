// Renders storyboard frames: each listed scene of each prototype, at desktop and mobile.
// node concepts/shoot.mjs
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const dir = process.cwd() + '/concepts/';
mkdirSync(dir + 'frames', { recursive: true });
const plan = {
  a: ['s0524', 's0937', 's1445', 's1747', 's2322', 's0053'],
  b: ['b-open', 'b-explore', 'b-lock', 'b-end'],
  c: ['c-open', 'c-proof', 'c-work', 'c-end'],
};
const files = { a: 'a-one-long-day.html', b: 'b-the-desk.html', c: 'c-draft-23.html' };
const only = process.argv[2];
const browser = await chromium.launch();
for (const [k, scenes] of Object.entries(plan)) {
  if (only && only !== k) continue;
  for (const [vw, vh, tag] of [[1440, 900, 'd'], [390, 844, 'm']]) {
    const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1 });
    await page.goto('file://' + dir + files[k]);
    await page.evaluate(() => document.fonts.ready);
    for (const id of scenes) {
      const ok = await page.evaluate((id) => { const el = document.getElementById(id); if (!el) return false; el.scrollIntoView({ block: 'start' }); if (window.__scene) window.__scene(id); return true; }, id);
      if (!ok) { console.warn('missing', k, id); continue; }
      await page.waitForTimeout(1400);
      await page.screenshot({ path: `${dir}frames/${k}-${id}-${tag}.jpg`, quality: 80, type: 'jpeg' });
    }
    await page.close();
  }
  console.log('shot', k);
}
await browser.close();
process.exit(0);
