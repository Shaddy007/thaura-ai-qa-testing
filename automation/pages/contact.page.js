const { expect } = require('@playwright/test');
class ContactPage {
  constructor(page) {
    this.page = page;
    this.email = page.locator('input[type="email"], input[name*="email"], input[placeholder*="email" i]').first();
    this.name = page.locator('input[name*="name"], input[placeholder*="name" i]').first();
    this.message = page.locator('textarea, input[name*="message"], input[placeholder*="message" i]').first();
    this.submit = page.getByRole('button', { name: /send|submit|contact|message/i }).first();
  }
  async open() { await this.page.goto('/contact', { waitUntil: 'domcontentloaded' }); }
  async requireForm() {
    await expect(this.email).toBeVisible();
    await expect(this.submit).toBeVisible();
  }
  async isEmailValid() { return this.email.evaluate(el => el.checkValidity()); }
}
module.exports = { ContactPage };
