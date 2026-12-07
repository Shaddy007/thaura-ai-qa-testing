const { expect } = require('@playwright/test');
function expectTokenAccounting(usage) {
  for (const field of ['prompt_tokens', 'completion_tokens', 'total_tokens']) {
    expect(Number.isInteger(usage[field]), `${field} must be an integer`).toBe(true);
    expect(usage[field]).toBeGreaterThanOrEqual(0);
  }
  expect(usage.total_tokens).toBe(usage.prompt_tokens + usage.completion_tokens);
}
function expectCompletion(body) {
  expect(typeof body.id).toBe('string');
  expect(body.id.length).toBeGreaterThan(0);
  expect(body.object).toBe('chat.completion');
  expect(Array.isArray(body.choices)).toBe(true);
  expect(body.choices.length).toBeGreaterThan(0);
  expect(body.choices[0].message.role).toBe('assistant');
  expectTokenAccounting(body.usage);
}
module.exports = { expectCompletion, expectTokenAccounting };
