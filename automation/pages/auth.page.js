const { expect } = require('@playwright/test');
class AuthPage {
  constructor(page) {
    this.page = page;
    this.tryButton = page.getByRole('button', { name: 'Try Thaura', exact: true });
    this.email = page.locator('input[type="email"], input[placeholder="your@email.com"]');
    this.name = page.getByPlaceholder('Enter your name');
    this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
  }
  async open() {
    await this.page.goto('/');
    // Either the modal is already visible, or it must be opened.
    await expect(this.email.or(this.tryButton).first()).toBeVisible();
    if (!(await this.email.isVisible())) await this.tryButton.click();
    await expect(this.email).toBeVisible();
  }
  async submitEmail(value) {
    await this.email.fill(value);
    if (await this.continueButton.isEnabled()) await this.continueButton.click();
  }
  async expectEmailStep() {
    await expect(this.email).toBeVisible();
    await expect(this.name).not.toBeVisible();
  }
}
module.exports = { AuthPage };
