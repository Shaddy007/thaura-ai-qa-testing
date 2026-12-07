const { test, expect } = require('../../fixtures/test.fixture');
const { pricing } = require('../../data/test-data.json');
test.beforeEach(async ({ pricingPage }) => { await pricingPage.open(); });
test('UI-007 | Pricing tiers and recorded monthly price are displayed', async ({ pricingPage }) => {
  await expect(pricingPage.body).toContainText(/Free/i);
  await expect(pricingPage.body).toContainText(/Pro/i);
  await pricingPage.expectPrice(pricing.monthly);
});
test('UI-008 | Annual billing display and recorded discount math', async ({ pricingPage }) => {
  if (await pricingPage.toggle.isVisible()) await pricingPage.toggle.click();
  await pricingPage.expectPrice(pricing.annualMonthly);
  expect(pricing.annualMonthly * 12).toBe(pricing.annualTotal);
  expect((pricing.monthly - pricing.annualMonthly) / pricing.monthly * 100).toBe(pricing.discountPercent);
  // The arithmetic uses recorded values; this does not verify checkout billing.
});
test('UI-009 | Pricing call-to-action elements are available', async ({ pricingPage }) => {
  await expect(pricingPage.actions.first()).toBeVisible();
  const labels = await pricingPage.actions.evaluateAll(nodes => nodes.map(n => (n.textContent || n.getAttribute('aria-label') || '').trim()));
  expect(labels.some(Boolean)).toBe(true);
  // Do not click purchase or checkout actions.
});
