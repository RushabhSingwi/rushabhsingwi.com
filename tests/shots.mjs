// Review screenshots: one full-page shot per page and width (scrolls slowly first so reveals and lazy media settle).
// usage: node tests/shots.mjs <outDir> [baseUrl] [widths e.g. 390,1440]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const out = process.argv[2] ?? 'test-results/shots';
const base = process.argv[3] ?? 'http://localhost:4321';
const only = process.argv[4]?.split(',').map(Number);
const sizes = [[390, 844], [768, 1024], [1440, 900], [1920, 1080]].filter(([w]) => !only || only.includes(w));
const pages = { home: '/', about: '/about', work: '/work' };
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
for (const [w, h] of sizes) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  for (const [name, path] of Object.entries(pages)) {
    await p.goto(base + path, { waitUntil: 'networkidle' });
    await p.screenshot({ path: `${out}/${w}-${name}-top.png` });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 250) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
    await p.waitForTimeout(600);
    await p.screenshot({ path: `${out}/${w}-${name}.png`, fullPage: true });
  }
  await p.close();
}
await b.close();
