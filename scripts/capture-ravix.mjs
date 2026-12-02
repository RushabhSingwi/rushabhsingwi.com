#!/usr/bin/env node
/**
 * Captures fresh product imagery from the public ravix.sh demo.
 *
 *   npm run capture:ravix
 *
 * Writes src/assets/ravix/demo-idle.png and demo-running.png (element screenshots
 * of the public interactive demo). Re-run whenever ravix.sh changes, then eyeball
 * the result — the selectors depend on the public site's markup.
 */
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const OUT = new URL('../src/assets/ravix/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 2 });
await page.goto('https://ravix.sh', { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);

// The app window inside the public demo figure.
const demo = page.locator('figure.story-workspace').first();
const win = demo.locator('.workspace.ravix-studio').first();
// Hide the guided-walkthrough coach marks and tooltips so only the product UI shows.
const hideCoachMarks = () =>
  page.addStyleTag({
    content: `.story-tip { display: none !important; } .story-hint { outline: none !important; box-shadow: none !important; }
              .rv-demo-chip { visibility: hidden !important; }
              figure.story-workspace :focus-visible, figure.story-workspace [class*="is-target"] { outline: none !important; box-shadow: none !important; }`,
  });
async function shoot(name) {
  await win.scrollIntoViewIfNeeded();
  const box = await win.boundingBox();
  if (!box) throw new Error('Ravix demo window not found — the public markup changed.');
  await page.screenshot({ path: OUT + name, clip: box, animations: 'disabled' });
}
await win.scrollIntoViewIfNeeded();
let style = await hideCoachMarks();
await shoot('demo-idle.png');
await style.evaluate((n) => n.remove());

// Press the demo's own Send button and let the guided walkthrough build the app.
const send = demo.getByRole('button', { name: /send/i }).first();
if (!(await send.count())) console.warn('Send button not found; skipped demo-running.png');
else {
  await send.click();
  await page.waitForTimeout(9000);
  style = await hideCoachMarks();
  await shoot('demo-running.png');
}
await browser.close();
console.log('captured ->', OUT);
