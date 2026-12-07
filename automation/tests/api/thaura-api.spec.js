const { test, expect } = require('../../fixtures/test.fixture');
const { api: data } = require('../../data/test-data.json');
const { expectCompletion, expectTokenAccounting } = require('../../utils/response-assertions');
const payload = data.payload;
const validation = [
  ['API-001', 'Missing messages', { model: payload.model }],
  ['API-002', 'Stream string instead of boolean', { ...payload, stream: 'true' }],
  ['API-003', 'Temperature outside supported range', { ...payload, temperature: data.temperatureOutOfRange }],
  ['API-004', 'Completion token cap exceeded', { ...payload, max_completion_tokens: data.tokenCap + 1 }]
];
for (const [id, title, body] of validation) {
  test(`${id} | ${title}`, async ({ api }) => {
    const response = await api.post(body);
    expect(response.status()).toBe(400);
  });
}
test('API-005 | Token precedence scenario: upper bound and token accounting', async ({ api }) => {
  const response = await api.post({ ...payload, max_tokens: 5, max_completion_tokens: 15 });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.usage.completion_tokens).toBeLessThanOrEqual(15);
  expectTokenAccounting(body.usage);
  // A short completion cannot conclusively establish parameter precedence.
});
test('API-006 | Request with user parameter is accepted', async ({ api }) => {
  const response = await api.post({ ...payload, user: 'test-user-id-123' });
  expect(response.status()).toBe(200);
  // Acceptance does not establish that the parameter is ignored internally.
});
test('API-007 | Unsupported function_call parameter', async ({ api }) => {
  const response = await api.post({ ...payload, function_call: 'auto' });
  expect(response.status()).toBe(400);
});
for (const [id, title, auth, expected] of [
  ['API-008', 'Missing API key', 'missing', 401],
  ['API-009', 'Malformed Authorization header', 'malformed', 401],
  ['API-010', 'Invalid API key', 'invalid', 401],
  ['API-011', 'Zero-balance key', 'zeroBalance', 402]
]) {
  test(`${id} | ${title}`, async ({ api }) => {
    const response = await api.post(payload, auth);
    expect(response.status()).toBe(expected);
  });
}
test('API-012 | Concurrent requests include HTTP 429', async ({ api }) => {
  // Additional guard if a future authorized run deliberately unlocks global setup.
  test.skip(process.env.THAURA_ALLOW_CONCURRENCY !== '1', 'Separate load authorization required');
  const responses = await Promise.all(Array.from({ length: data.concurrentRequests }, () => api.post(payload)));
  expect(responses.some(r => r.status() === 429)).toBe(true);
});
test('API-013 | Non-streaming completion and token accounting', async ({ api }) => {
  const response = await api.post({ ...payload, stream: false });
  expect(response.status()).toBe(200);
  expectCompletion(await response.json());
});
test('API-014 | Streaming SSE data and completion marker', async ({ api }) => {
  const response = await api.post({ ...payload, stream: true });
  expect(response.status()).toBe(200);
  const text = await response.text();
  expect(text).toContain('data: {');
  expect(text).toContain('data: [DONE]');
});
