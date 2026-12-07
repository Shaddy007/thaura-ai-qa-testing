const { test: base, expect } = require('@playwright/test');
const { AuthPage } = require('../pages/auth.page');
const { ContactPage } = require('../pages/contact.page');
const { PricingPage } = require('../pages/pricing.page');
const { ApiClient } = require('../utils/api-client');
const test = base.extend({
  authPage: async ({ page }, use) => { await use(new AuthPage(page)); },
  contactPage: async ({ page }, use) => { await use(new ContactPage(page)); },
  pricingPage: async ({ page }, use) => { await use(new PricingPage(page)); },
  api: async ({ request }, use) => { await use(new ApiClient(request)); }
});
module.exports = { test, expect };
