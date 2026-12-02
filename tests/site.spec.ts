import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PROTECTED = ['/meets', '/insta', '/li', '/x', '/gh', '/yt'];

test.describe('home', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads cleanly: one h1, no console errors, no horizontal scroll', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('This is where I build Ravix.');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  test('every rendered image loads (hidden tabs load on demand)', async ({ page }) => {
    const broken = await page.evaluate(async () => {
      const bad: string[] = [];
      for (const img of [...document.images].filter((i) => i.getClientRects().length > 0)) {
        img.scrollIntoView({ block: 'center' });
        try { await img.decode(); } catch { /* reported below */ }
        if (img.naturalWidth === 0) bad.push(img.currentSrc || img.src);
      }
      return bad;
    });
    expect(broken).toEqual([]);
  });

  test('every in-page link has a target', async ({ page }) => {
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
        .map((a) => a.getAttribute('href')!.slice(1))
        .filter((id) => id && !document.getElementById(id)),
    );
    expect(missing).toEqual([]);
  });

  test('outbound links are short links or ravix.sh, never shadowed locally', async ({ page, request }) => {
    const hrefs = await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')].map((a) => a.href));
    for (const h of hrefs) {
      const u = new URL(h);
      expect(['rushabhsingwi.com', 'ravix.sh']).toContain(u.hostname);
      if (u.hostname === 'rushabhsingwi.com') expect(PROTECTED).toContain(u.pathname);
    }
    for (const p of PROTECTED) {
      const res = await request.get(p, { maxRedirects: 0 });
      expect(res.status(), `${p} must not exist as a page`).toBe(404);
    }
  });

  test('index links jump to their proofs', async ({ page }) => {
    for (const id of ['work', 'setup', 'goal', 'hello']) {
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await page.locator(`.index a[href="#${id}"]`).click();
      await expect(page.locator(`#${id}`)).toBeInViewport();
    }
  });

  test('setup: hotspots and list are one control', async ({ page }) => {
    const row = page.locator('#setup .row[data-item="macmini"]');
    await row.click();
    await expect(row).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#setup .hs[data-item="macmini"]')).toHaveClass(/on/);
    await expect(page.locator('#setup [data-readout]')).toContainText('Mac mini M4 Pro');
    await page.locator('#setup .hs[data-item="benq"]').click();
    await expect(page.locator('#setup [data-readout]')).toContainText('page 04');
    await expect(row).toHaveAttribute('aria-pressed', 'false');
  });

  test('goal: words are tabs, mouse and keyboard', async ({ page }) => {
    await expect(page.locator('#sheet-athlete')).toBeVisible();
    await expect(page.locator('#sheet-stoic')).toBeHidden();
    await page.locator('#tab-stoic').click();
    await expect(page.locator('#sheet-stoic')).toBeVisible();
    await expect(page.locator('#sheet-athlete')).toBeHidden();
    await page.locator('#tab-stoic').press('ArrowRight');
    await expect(page.locator('#tab-warrior')).toBeFocused();
    await expect(page.locator('#sheet-warrior')).toBeVisible();
    await page.keyboard.press('End');
    await expect(page.locator('#sheet-poet')).toBeVisible();
  });

  test('lock screen: any password offers a call; "absurd" toggles the absurd edition', async ({ page }) => {
    const input = page.locator('#lock-pw');
    await input.fill('hunter2');
    await input.press('Enter');
    await expect(page.locator('[data-reply] a')).toHaveAttribute('href', 'https://rushabhsingwi.com/meets');
    await input.fill('uniquely_absurd');
    await input.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('data-absurd', '');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-absurd', ''); // persists for the tab
    await input.fill('absurd');
    await input.press('Enter');
    await expect(page.locator('html')).not.toHaveAttribute('data-absurd');
  });

  test('draft number is the current age', async ({ page }) => {
    const n = Number(await page.locator('[data-draft]').first().textContent());
    const now = new Date();
    let age = now.getFullYear() - 2003;
    if (now.getMonth() + 1 < 10 || (now.getMonth() + 1 === 10 && now.getDate() < 27)) age--;
    expect(n).toBe(age);
  });

  test('waveboard clip plays only in view, and can be paused', async ({ page }) => {
    const video = page.locator('[data-wb] video');
    expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await video.scrollIntoViewIfNeeded();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused)).toBe(true);
    await page.locator('[data-wb] .wb-btn').click();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });

  test('no automatically detectable accessibility violations', async ({ page }) => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} — ${v.nodes[0]?.target}`);
    expect(summary).toEqual([]);
  });
});

test('reduced motion: clip never autoplays', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', baseURL: 'http://localhost:4321' });
  const page = await ctx.newPage();
  await page.goto('/');
  const video = page.locator('[data-wb] video');
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await expect(page.locator('[data-wb] .wb-btn')).toHaveText('play');
  await ctx.close();
});

test('works without JavaScript: every proof sheet is readable', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://localhost:4321' });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const id of ['athlete', 'stoic', 'warrior', 'poet']) await expect(page.locator(`#sheet-${id}`)).toBeVisible();
  await expect(page.locator('#setup .dt').first()).toBeVisible();
  await ctx.close();
});

test('404 is a proof struck from the draft', async ({ page }) => {
  const res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('This page');
  await expect(page.locator('a[href="/"]')).toBeVisible();
  expect(await page.locator('meta[name="robots"]').getAttribute('content')).toBe('noindex');
});

test('metadata: canonical, OG, structured data', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rushabhsingwi.com/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://rushabhsingwi.com/og.jpg');
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(ld['@type']).toBe('Person');
  expect(ld.name).toBe('Rushabh Singwi');
  expect(JSON.stringify(ld)).not.toContain('2003'); // no birth date in structured data
});
