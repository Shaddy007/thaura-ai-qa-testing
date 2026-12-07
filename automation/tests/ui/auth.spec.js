const { test } = require('../../fixtures/test.fixture');
const { auth } = require('../../data/test-data.json');
test('UI-001 | D-002 regression: invalid email cannot advance to Name screen', async ({ authPage }) => {
  await authPage.open();
  await authPage.submitEmail(auth.invalidEmail);
  await authPage.expectEmailStep();
});
