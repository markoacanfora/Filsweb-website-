// QA für die Filsweb-Website. Server vorher starten: npm run serve
// Neue Seiten in PAGES eintragen.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const BASE = 'http://localhost:8080';
const PAGES = ['/index.html', '/sichtbarkeit.html', '/ki-telefonassistent.html', '/komplettsystem.html', '/check.html', '/bewertungen.html', '/impressum.html', '/datenschutz.html'];
const WIDTHS = [360, 768, 1280, 1920];

for (const p of PAGES) {
  const name = p.replace(/\W+/g, '_');

  for (const w of WIDTHS) {
    test(`Screenshot ${p} @${w}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(BASE + p);
      await page.waitForTimeout(1500);
      // Einmal durchscrollen, damit die Scroll-Reveals (main.js) alles einblenden
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: `qa/shots/${name}-${w}.png`, fullPage: true });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow, 'kein horizontales Scrollen').toBe(false);
    });
  }

  test(`axe ${p}`, async ({ page }) => {
    await page.goto(BASE + p);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
    expect(r.violations.map(v => `${v.id}: ${v.help}`)).toEqual([]);
  });

  test(`reduced motion ${p}`, async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(BASE + p);
    await expect(page.locator('h1')).toBeVisible();
    const running = await page.evaluate(() =>
      document.getAnimations().filter(a => a.playState === 'running' && (a.effect?.getTiming().duration || 0) > 50).length);
    expect(running).toBe(0);
    await ctx.close();
  });

  test(`SEO-Grundlagen ${p}`, async ({ page }) => {
    await page.goto(BASE + p);
    await expect(page.locator('h1')).toHaveCount(1);
    expect((await page.title()).length).toBeGreaterThan(10);
    const blocks = await page.$$eval('script[type="application/ld+json"]', s => s.map(x => x.textContent));
    for (const b of blocks) expect(() => JSON.parse(b)).not.toThrow();
  });
}

test('keine Altlasten der alten Marke', async ({ page }) => {
  await page.goto(BASE + '/index.html');
  const html = await page.content();
  expect(html).not.toContain('brand-mark');
  expect(html).not.toContain('9A4220');
  expect(html.toLowerCase()).not.toContain('newsreader');
});
