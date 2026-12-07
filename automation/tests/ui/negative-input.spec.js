const { test, expect } = require('../../fixtures/test.fixture');
const { auth } = require('../../data/test-data.json');
test('UI-002 | Blank, malformed and overlong email input', async ({ authPage }) => {
  await test.step('Blank submission', async () => {
    await authPage.open();
    await authPage.submitEmail('');
    await authPage.expectEmailStep();
  });
  await test.step('Malformed email submission', async () => {
    await authPage.open();
    await authPage.submitEmail(auth.malformedEmail);
    await authPage.expectEmailStep();
  });
  await test.step('Overlong input remains manageable', async () => {
    await authPage.open();
    await authPage.email.fill(auth.overflowEmail);
    const entered = await authPage.email.inputValue();
    expect(entered.length).toBeGreaterThan(0);
    expect(entered.length).toBeLessThanOrEqual(auth.overflowEmail.length);
    await expect(authPage.email).toBeVisible();
  });
});
