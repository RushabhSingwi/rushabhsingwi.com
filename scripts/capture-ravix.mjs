#!/usr/bin/env node
/**
 * Captures real product footage from the public ravix.sh interactive demo.
 *
 *   npm run capture:ravix
 *
 * Writes:
 *   src/assets/ravix/demo-running.png   still of the app after one prompt
 *   public/media/ravix-demo.{mp4,webm}  the demo playing: prompt sent → agent builds → live preview
 *   public/media/ravix-demo-poster.webp
 *
 * Only the demo's own guided-tour tooltips are hidden; the product UI is untouched.
 * Selectors depend on ravix.sh's public markup — re-run and eyeball after site changes.
 */
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const STILL = join(root, 'src/assets/ravix/');
const MEDIA = join(root, 'public/media/');
mkdirSync(STILL, { recursive: true });
mkdirSync(MEDIA, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'ravix-'));

const VIEW = { width: 1440, height: 1000 };
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: VIEW, recordVideo: { dir: tmp, size: VIEW } });
const t0 = Date.now();
const page = await context.newPage();
await page.goto('https://ravix.sh', { waitUntil: 'networkidle' });

const demo = page.locator('figure.story-workspace').first();
const win = demo.locator('.workspace.ravix-studio').first();
await page.addStyleTag({
  content: `.story-tip { display: none !important; }
            .story-hint { outline: none !important; box-shadow: none !important; }
            .rv-demo-chip { visibility: hidden !important; }
            html { scroll-behavior: auto !important; }`,
});
await win.evaluate((el) => el.scrollIntoView({ block: 'center' }));
await page.waitForTimeout(1200);
const box = await win.boundingBox();
if (!box) throw new Error('Ravix demo window not found — the public markup changed.');

const tStart = (Date.now() - t0) / 1000;
await page.waitForTimeout(900);
const send = demo.getByRole('button', { name: /send/i }).first();
if (!(await send.count())) throw new Error('Send button not found in the public demo.');
await send.click();
await page.waitForTimeout(9500);
await page.screenshot({ path: STILL + 'demo-running.png', clip: box });
await page.waitForTimeout(1600);
const tEnd = (Date.now() - t0) / 1000;

const videoPath = await page.video().path();
await context.close();
await browser.close();

// Crop to the app window, trim to the demo, encode small.
const crop = `crop=${Math.round(box.width) & ~1}:${Math.round(box.height) & ~1}:${Math.round(box.x)}:${Math.round(box.y)}`;
const common = ['-y', '-v', 'error', '-ss', tStart.toFixed(2), '-to', tEnd.toFixed(2), '-i', videoPath, '-an', '-map_metadata', '-1'];
execFileSync('ffmpeg', [...common, '-vf', `${crop},fps=30`, '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', MEDIA + 'ravix-demo.mp4']);
execFileSync('ffmpeg', [...common, '-vf', `${crop},fps=30`, '-c:v', 'libvpx-vp9', '-crf', '36', '-b:v', '0', '-row-mt', '1', MEDIA + 'ravix-demo.webm']);
await sharp(STILL + 'demo-running.png').resize({ width: Math.round(box.width) }).webp({ quality: 80 }).toFile(MEDIA + 'ravix-demo-poster.webp');
rmSync(tmp, { recursive: true, force: true });
console.log(`captured ${(tEnd - tStart).toFixed(1)}s of the demo -> public/media/ravix-demo.*`);
