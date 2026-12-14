import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PROTECTED = ['/meets', '/insta', '/li', '/x', '/gh', '/yt'];
const PAGES = ['/', '/about', '/work'];

async function noConsoleErrors(page: Page, path: string) {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(path, { waitUntil: 'networkidle' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
}

test.describe('home', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('who he is, immediately: name, the four lines and the clip, no job title up front', async ({ page }) => {
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveText(/Rushabh\s+Singwi/);
    await expect(h1).toBeInViewport();
    await expect(page.locator('#opening-cartoon .room')).toBeInViewport({ ratio: 0.3 });
    await expect(page.locator('#top')).not.toContainText('Co-founder');
    const lines = page.locator('#top .spec a');
    await expect(lines).toHaveCount(4);
    await expect(lines.first()).toHaveAttribute('href', '/about#l-athlete');
  });

  test('at a glance, then two paths that lead to existing pages', async ({ page, request }) => {
    await expect(page.locator('#top .work-cue a')).toHaveAttribute('href', '/work');
    const links = page.locator('#explore a');
    await expect(links).toHaveCount(2);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
      const [path, hash] = href.split('#');
      const res = await request.get(path);
      expect(res.status(), href).toBe(200);
      if (hash) expect(await res.text(), href).toContain(`id="${hash}"`);
    }
  });

  test('the cartoon plays once and the original clip keeps looping while browsing Home', async ({ page }) => {
    const position = page.locator('#opening-cartoon .glide');
    await expect(position).toHaveCSS('animation-iteration-count', '1');
    await expect(page.getByRole('button', { name: 'Pause cartoon' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Original clip' }).click();
    const clip = page.locator('#top video');
    await expect(clip).toBeVisible();
    await expect(clip).toHaveAttribute('loop', '');
    await expect.poll(() => clip.evaluate((v) => !v.paused)).toBe(true);
    await page.locator('#hello').scrollIntoViewIfNeeded();
    await expect(clip).not.toBeInViewport();
    await expect.poll(() => clip.evaluate((v) => !v.paused)).toBe(true);
  });

  test('header nav reaches every page and contact', async ({ page }) => {
    await page.locator('header nav a', { hasText: 'About me' }).click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator('header nav a[aria-current="page"]')).toHaveText('About me');
    await page.locator('header nav a', { hasText: 'Work' }).click();
    await expect(page).toHaveURL(/\/work$/);
    await page.locator('header nav a', { hasText: 'Say hello' }).click();
    await expect(page.locator('#hello .marker')).toBeInViewport();
  });

  test('contact is direct: a call link, no password or form', async ({ page }) => {
    await expect(page.locator('#hello a.call').first()).toHaveAttribute('href', 'https://rushabhsingwi.com/meets');
    await expect(page.locator('#hello a.call[href="https://rushabhsingwi.com/cal"]')).toBeVisible();
    await expect(page.locator('#hello a[href="mailto:rushabh@ravi.id"]')).toBeVisible();
    await expect(page.locator('#hello .links svg')).toHaveCount(5);
    await expect(page.locator('input, textarea, form')).toHaveCount(0);
  });

  test('no footer credits', async ({ page }) => {
    await expect(page.locator('footer.credits, [data-absurd-toggle]')).toHaveCount(0);
  });
});

test.describe('about', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/about');
  });

  test('the four lines and their photos are on the page, no interaction needed', async ({ page }) => {
    for (const [id, shots] of Object.entries({ athlete: 2, stoic: 1, warrior: 3, poet: 1 })) {
      const line = page.locator(`#l-${id}`);
      await line.scrollIntoViewIfNeeded();
      await expect(line).toBeVisible();
      await expect(page.locator(`article[aria-labelledby="l-${id}"] .chapter-media > figure`)).toHaveCount(shots);
    }
    await expect(page.locator('.goal-end')).toHaveText(/That’s the goal\./);
    await expect(page.locator('#so-far li')).toHaveCount(5);
    await expect(page.locator('#desk')).toHaveCount(0);
  });

  test('the sher is readable text and its original image opens in place', async ({ page }) => {
    const poem = page.locator('.poem');
    await expect(poem.locator('blockquote span')).toHaveCount(4);
    await expect(poem.locator('blockquote')).toContainText('Bas unse mulaqat fir ek dafa ho jaye.');
    await poem.locator('summary').click();
    await expect(poem.locator('img')).toBeVisible();
    await expect(poem.getByRole('link', { name: '@rushabh_ki_rachnae' })).toHaveAttribute('href', 'https://www.instagram.com/rushabh_ki_rachnae/');
  });
});

test.describe('work desk', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/work#desk');
  });
  test('desk: no gear list; hotspots open his own close-ups, one shown from the start', async ({ page }) => {
    await expect(page.locator('#desk .inv, #desk .row')).toHaveCount(0);
    const stickers = page.locator('#desk [data-cu="macbook"]');
    await stickers.scrollIntoViewIfNeeded();
    await expect(stickers).toBeVisible();
    const pc = page.locator('#desk .hs[data-item="pc"]');
    await pc.click();
    await expect(pc).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#desk [data-readout]')).toContainText('Valorant');
    await expect(page.locator('#desk [data-cu="pc"] img')).toHaveCount(2);
    await expect(stickers).toBeHidden();
    if ((page.viewportSize()?.width ?? 0) < 900) {
      await expect(page.locator('#desk .room + #desk-detail')).toHaveCount(1);
    }
    await expect(page.locator('#desk')).not.toContainText('RTX');
  });

  test('desk hotspots work from the keyboard', async ({ page }) => {
    const hs = page.locator('#desk .hs[data-item="macmini"]');
    await hs.focus();
    await page.keyboard.press('Enter');
    await expect(hs).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#desk [data-cu="macmini"]')).toBeVisible();
  });
});

test('work: Ravix lives on its own page; the demo plays only in view and can be paused', async ({ page }) => {
  await page.goto('/work');
  await expect(page.locator('h1')).toHaveText('Work');
  await expect(page.locator('#work')).toContainText('I co-founded Ravi');
  const demo = page.locator('#work video');
  await demo.scrollIntoViewIfNeeded();
  await expect.poll(() => demo.evaluate((v: HTMLVideoElement) => !v.paused)).toBe(true);
  await page.locator('#work .stage .ctl').click();
  await expect.poll(() => demo.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

for (const path of PAGES) {
  test.describe(`every page: ${path}`, () => {
    test('loads cleanly: no console errors, no horizontal scroll', async ({ page }) => {
      await noConsoleErrors(page, path);
    });

    test('every image loads', async ({ page }) => {
      await page.goto(path);
      const broken = await page.evaluate(async () => {
        document.querySelectorAll('details').forEach((details) => { details.open = true; });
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

    test('in-page anchors have targets and outbound links use approved destinations', async ({ page, request }) => {
      await page.goto(path);
      const missing = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].map((a) => a.getAttribute('href')!.slice(1)).filter((id) => id && !document.getElementById(id)),
      );
      expect(missing).toEqual([]);
      const hrefs = await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')].map((a) => a.href));
      for (const h of hrefs) {
        const u = new URL(h);
        expect(['rushabhsingwi.com', 'ravix.sh', 'www.instagram.com']).toContain(u.hostname);
        if (u.hostname === 'rushabhsingwi.com') expect([...PROTECTED, '/cal']).toContain(u.pathname);
        if (u.hostname === 'www.instagram.com') expect(u.pathname).toBe('/rushabh_ki_rachnae/');
      }
      if (path === '/') {
        const cal = await request.get('/cal', { maxRedirects: 0 });
        expect(await cal.text()).toContain('https://calendly.com/rushabh-ravi/30min');
        for (const p of PROTECTED) {
          const res = await request.get(p, { maxRedirects: 0 });
          expect(res.status(), `${p} must not exist as a page`).toBe(404);
        }
      }
    });

    test('no automatically detectable accessibility violations', async ({ page }) => {
      await page.goto(path);
      // Let the one-time reveal transitions finish, so contrast is measured on settled text.
      await page.waitForTimeout(1200);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length}: ${v.nodes[0]?.target}`);
      expect(summary).toEqual([]);
    });

    test('no em dashes and no draft wording in published copy', async ({ page }) => {
      await page.goto(path);
      const html = await page.content();
      expect(html).not.toContain('—');
      expect(html.toLowerCase()).not.toMatch(/\bdraft \d|not final/);
    });
  });
}

test('reduced motion: nothing autoplays, everything is visible', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', baseURL: 'http://localhost:4321' });
  const page = await ctx.newPage();
  await page.goto('/work');
  const demo = page.locator('#work video');
  await demo.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  expect(await demo.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  await expect(page.locator('#work .stage .ctl')).toHaveText('play');
  await page.goto('/about');
  await expect(page.locator('#l-poet')).toHaveCSS('opacity', '1');
  await ctx.close();
});

test('works without JavaScript: everything is readable', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL: 'http://localhost:4321' });
  const page = await ctx.newPage();
  await page.goto('/');
  for (const a of await page.locator('#hello a.call').all()) await expect(a).toBeVisible();
  await expect(page.locator('#explore a').first()).toBeVisible();
  await page.goto('/about');
  for (const id of ['athlete', 'stoic', 'warrior', 'poet']) await expect(page.locator(`#l-${id}`)).toHaveCSS('opacity', '1');
  await page.goto('/work#desk');
  await expect(page.locator('#desk [data-cu]')).toHaveCount(4);
  await expect(page.locator('#desk .hs:visible')).toHaveCount(0);
  for (const cu of await page.locator('#desk [data-cu]').all()) await expect(cu).toBeVisible();
  await ctx.close();
});

test('404', async ({ page }) => {
  const res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('Nothing here');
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
  await page.goto('/about');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://rushabhsingwi.com/about');
});
