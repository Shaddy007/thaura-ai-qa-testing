const { expect } = require('@playwright/test');
class PricingPage {
  constructor(page) {
    this.page = page;
    this.body = page.locator('body');
    this.toggle = page.locator('button, [role="switch"]').filter({ hasText: /annual|monthly|yearly|billed/i }).first();
    this.actions = page.locator('main a, main button, section a, section button');
  }
  async open() { await this.page.goto('/pricing', { waitUntil: 'domcontentloaded' }); }
  async expectPrice(amount) {
    await expect(this.body).toContainText(new RegExp('(?:\\$\\s*|USD\\s*)' + amount + '(?:\\.00)?(?![\\d.])', 'i'));
  }
}
module.exports = { PricingPage };
