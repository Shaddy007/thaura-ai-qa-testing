const { test, expect } = require('../../fixtures/test.fixture');
const { contact } = require('../../data/test-data.json');
test.beforeEach(async ({ contactPage }) => { await contactPage.open(); await contactPage.requireForm(); });
test('UI-003 | Blank required email has invalid client-side validity', async ({ contactPage }) => {
  await contactPage.email.fill('');
  expect(await contactPage.isEmailValid()).toBe(false);
});
test('UI-004 | Malformed email is invalid', async ({ contactPage }) => {
  await contactPage.email.fill(contact.invalidEmail);
  expect(await contactPage.isEmailValid()).toBe(false);
});
test('UI-005 | Script-like text and long message can be handled as field values', async ({ contactPage }) => {
  await expect(contactPage.name).toBeVisible();
  await expect(contactPage.message).toBeVisible();
  await contactPage.name.fill(contact.scriptLikeText);
  await expect(contactPage.name).toHaveValue(contact.scriptLikeText);
  const longText = contact.overflowUnit.repeat(contact.repeatCount);
  await contactPage.message.fill(longText);
  const actual = await contactPage.message.inputValue();
  expect(actual.length).toBeGreaterThan(0);
  expect(longText.startsWith(actual)).toBe(true);
  // No message is submitted; this is not a backend sanitization test.
});
