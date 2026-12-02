#!/usr/bin/env node
// Visual review: viewport + full-page screenshots at the four target widths.
// usage: node tests/shots.mjs <outDir> [baseUrl]
import { chromium } from '@playwright/test';
const out = process.argv[2] ?? 'test-results/shots';
const base = process.argv[3] ?? 'http://localhost:4321';
const sizes = [[390, 844, 'm390'], [768, 1024, 't768'], [1440, 900, 'd1440'], [1920, 1080, 'd1920']];
const b = await chromium.launch();
for (const [w, h, tag] of sizes) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `${out}/${tag}-cover.png` });
  // scroll through so lazy images load before the full-page capture
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
  await p.waitForTimeout(800);
  for (const id of ['work', 'setup', 'goal', 'hello']) {
    await p.locator('#' + id).scrollIntoViewIfNeeded();
    await p.evaluate((id) => document.getElementById(id).scrollIntoView({ block: 'start' }), id);
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}/${tag}-${id}.png` });
  }
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(tag, 'h-overflow px:', overflow);
  await p.close();
}
await b.close();
process.exit(0);
