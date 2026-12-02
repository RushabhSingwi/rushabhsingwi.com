#!/usr/bin/env node
// Visual review: the opening viewport, each scene, and a full-page capture, at the four target widths.
// usage: node tests/shots.mjs <outDir> [baseUrl] [widths e.g. 390,1440]
import { chromium } from '@playwright/test';
const out = process.argv[2] ?? 'test-results/shots';
const base = process.argv[3] ?? 'http://localhost:4321';
const only = process.argv[4]?.split(',').map(Number);
const sizes = [[390, 844], [768, 1024], [1440, 900], [1920, 1080]].filter(([w]) => !only || only.includes(w));
const b = await chromium.launch();
for (const [w, h] of sizes) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1800);
  await p.screenshot({ path: `${out}/${w}-0-top.png` });
  // Walk the page so lazy media loads and reveals fire.
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); } });
  await p.waitForTimeout(1200);
  for (const id of ['work', 'changelog', 'life', 'l-stoic', 'l-warrior', 'l-poet', 'desk', 'hello']) {
    await p.evaluate((id) => { const el = document.getElementById(id); scrollTo(0, el.getBoundingClientRect().top + scrollY - 60); }, id);
    await p.waitForTimeout(900);
    await p.screenshot({ path: `${out}/${w}-${id}.png` });
  }
  await p.screenshot({ path: `${out}/${w}-full.png`, fullPage: true });
  console.log(w, 'h-overflow px:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await p.close();
}
await b.close();
process.exit(0);
