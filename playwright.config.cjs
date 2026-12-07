const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './automation/tests',
  globalSetup: './automation/global-setup.cjs',
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  forbidOnly: Boolean(process.env.CI),
  outputDir: './test-results',
  reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: {
    baseURL: 'https://thaura.ai',
    actionTimeout: 15000,
    navigationTimeout: 30000,
    trace: 'off', screenshot: 'off', video: 'off'
  },
  projects: [
    { name: 'chromium', testMatch: '**/ui/*.spec.js', use: devices['Desktop Chrome'] },
    { name: 'firefox', testMatch: '**/ui/*.spec.js', use: devices['Desktop Firefox'] },
    { name: 'webkit', testMatch: '**/ui/*.spec.js', use: devices['Desktop Safari'] },
    { name: 'api', testMatch: '**/api/*.spec.js' }
  ]
});
