const { test, expect } = require('../../fixtures/test.fixture');
test('UI-010 | HTTP navigation finishes on the HTTPS origin', async ({ page }) => {
  await page.goto('http://thaura.ai/', { waitUntil: 'domcontentloaded' });
  expect(new URL(page.url()).origin).toBe('https://thaura.ai');
});
test('UI-011 | Baseline security headers are present', async ({ request }) => {
  const response = await request.get('/');
  expect(response.status()).toBe(200);
  const headers = response.headers();
  for (const name of ['strict-transport-security', 'content-security-policy', 'x-frame-options', 'x-content-type-options', 'referrer-policy']) {
    expect.soft(headers[name], name).toBeTruthy();
  }
});
