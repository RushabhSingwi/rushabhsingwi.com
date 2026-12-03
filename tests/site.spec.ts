import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PROTECTED = ['/meets', '/insta', '/li', '/x', '/gh', '/yt'];

test.describe('home', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('who he is, immediately: name, face and role above the fold', async ({ page }) => {
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText(/Rushabh\s+Singwi/);
    await expect(h1).toBeInViewport();
    await expect(page.locator('#top .intro')).toContainText('Co-founder & President at Ravi');
    await expect(page.locator('#top figure img')).toBeInViewport({ ratio: 0.3 });
    // The four lines are stated up front and link to their chapters.
    await expect(page.locator('#top .spec a')).toHaveCount(4);
  });

  test('loads cleanly: no console errors, no horizontal scroll', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.reload({ waitUntil: 'networkidle' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });

  test('every image loads', async ({ page }) => {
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

  test('the main story needs no interaction: four lines and their photos are in the page', async ({ page }) => {
    for (const id of ['athlete', 'stoic', 'warrior', 'poet']) {
      const line = page.locator(`#l-${id}`);
      await line.scrollIntoViewIfNeeded();
      await expect(line).toBeVisible();
    }
    await expect(page.locator('#life figure')).toHaveCount(12);
    await expect(page.locator('#changelog li')).toHaveCount(5);
    await expect(page.locator('.goal-end')).toHaveText(/That’s the goal\./);
  });

  test('every in-page link has a target, nav jumps to scenes', async ({ page }) => {
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].map((a) => a.getAttribute('href')!.slice(1)).filter((id) => id && !document.getElementById(id)),
    );
    expect(missing).toEqual([]);
    for (const id of ['work', 'life', 'desk', 'hello']) {
      await page.locator(`header nav a[href="#${id}"]`).click();
      await expect(page.locator(`#${id} .marker`)).toBeInViewport();
    }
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

  test('contact is direct: a call link, no password or form', async ({ page }) => {
    await expect(page.locator('#hello a.call').first()).toHaveAttribute('href', 'https://rushabhsingwi.com/meets');
    await expect(page.locator('input, textarea, form')).toHaveCount(0);
  });

  test('desk: hotspots and inventory are one control', async ({ page }) => {
    const row = page.locator('#desk .row[data-item="macmini"]');
    await row.scrollIntoViewIfNeeded();
    await row.click();
    await expect(row).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#desk .hs[data-item="macmini"]')).toHaveClass(/on/);
    await expect(page.locator('#desk [data-readout]')).toContainText('Mac mini M4 Pro');
    await page.locator('#desk .hs[data-item="pc"]').click();
    await expect(page.locator('#desk [data-readout]')).toContainText('RTX 4060 Ti');
    await expect(row).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#desk .dt').first()).toBeVisible();
  });

  test('desk: one close-up is shown from the start, and picking an item swaps it', async ({ page }) => {
    const stickers = page.locator('#desk [data-cu="macbook"]');
    await stickers.scrollIntoViewIfNeeded();
    await expect(stickers).toBeVisible();
    await page.locator('#desk .hs[data-item="pc"]').click();
    await expect(page.locator('#desk [data-cu="pc"]')).toBeVisible();
    await expect(page.locator('#desk [data-cu="pc"] img')).toHaveCount(2);
    await expect(stickers).toBeHidden();
    // Items without a close-up keep the last one on screen.
    await page.locator('#desk .hs[data-item="keychron"]').click();
    await expect(page.locator('#desk [data-cu="pc"]')).toBeVisible();
  });

  test('uniquely_absurd mode: footer button and typing “absurd”', async ({ page }) => {
    const btn = page.locator('[data-absurd-toggle]');
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await expect(page.locator('html')).toHaveAttribute('data-absurd', '');
    await expect(btn).toHaveAttribute('aria-pressed', 'true');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-absurd', '');
    await page.keyboard.type('absurd');
    await expect(page.locator('html')).not.toHaveAttribute('data-absurd');
  });

  test('draft number is the current age', async ({ page }) => {
    const n = Number(await page.locator('[data-draft]').first().textContent());
    const now = new Date();
    let age = now.getFullYear() - 2003;
    if (now.getMonth() + 1 < 10 || (now.getMonth() + 1 === 10 && now.getDate() < 27)) age--;
    expect(n).toBe(age);
  });

  test('loops play only in view, and can be paused', async ({ page }) => {
    const demo = page.locator('#work video');
    expect(await demo.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await demo.scrollIntoViewIfNeeded();
    await expect.poll(() => demo.evaluate((v: HTMLVideoElement) => !v.paused)).toBe(true);
    await page.locator('#work .ctl').click();
    await expect.poll(() => demo.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });

  test('no automatically detectable accessibility violations', async ({ page }) => {
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} — ${v.nodes[0]?.target}`);
    expect(summary).toEqual([]);
  });
});

test('reduced motion: nothing autoplays, everything is visible', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', baseURL: 'http://localhost:4321' });
  const page = await ctx.newPage();
  await page.goto('/');
  const demo = page.locator('#work video');
  await demo.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  expect(await demo.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await expect(page.locator('#work .ctl')).toHaveText('play');
  await expect(page.locator('#l-poet')).toHaveCSS('opacity', '1');
  await ctx.close();
});

test('works without JavaScript: the whole story is readable', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://localhost:4321' });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const id of ['athlete', 'stoic', 'warrior', 'poet']) await expect(page.locator(`#l-${id}`)).toHaveCSS('opacity', '1');
  await expect(page.locator('#desk .dt').first()).toBeVisible();
  await expect(page.locator('#desk [data-cu]')).toHaveCount(4);
  for (const cu of await page.locator('#desk [data-cu]').all()) await expect(cu).toBeVisible();
  await expect(page.locator('#hello a.call')).toBeVisible();
  await ctx.close();
});

test('404 is not in this draft', async ({ page }) => {
  const res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('isn’t in this draft');
  await expect(page.locator('main a[href="/"]')).toBeVisible();
  expect(await page.locator('meta[name="robots"]').getAttribute('content')).toBe('noindex');
});

test('metadata: canonical, OG, structured data', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rushabhsingwi.com/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://rushabhsingwi.com/og.jpg');
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(ld['@type']).toBe('Person');
  expect(ld.name).toBe('Rushabh Singwi');
  expect(JSON.stringify(ld)).not.toContain('2003');
});
