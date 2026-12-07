const { test, expect } = require('../../fixtures/test.fixture');
const { routes } = require('../../data/test-data.json');
test('UI-006 | Original public route inventory returns HTTP 200', async ({ request }) => {
  for (const route of routes) {
    await test.step(route, async () => {
      const response = await request.get(route, { timeout: 15000 });
      expect.soft(response.status(), route).toBe(200);
    });
  }
});
