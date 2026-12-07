const { test, expect } = require('../../fixtures/test.fixture');
const { seoRoutes } = require('../../data/test-data.json');
for (const [index, route] of seoRoutes.entries()) {
  const id = `UI-${String(index + 12).padStart(3, '0')}`;
  test(`${id} | Required SEO metadata on ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect((await page.title()).trim().length).toBeGreaterThan(0);
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute('content', /\S/);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', /^https:\/\/thaura\.ai(?:\/|$)/);
    for (const name of ['og:title', 'og:image']) {
      await expect(page.locator(`meta[property="${name}"]`)).toHaveAttribute('content', /\S/);
    }
  });
}
