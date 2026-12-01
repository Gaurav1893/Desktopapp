const { expect } = require('@playwright/test');
const { click, fill } = require('../utils/helpers');

class ProfilePage {
  constructor(page, logger) {
    this.page = page;
    this.logger = logger;
    this.selectors = {
      header: 'h1',
      nameField: '[data-test="profile-name"]',
      emailField: '[data-test="profile-email"]',
      saveButton: 'button[type="submit"]',
      successToast: '[role="alert"]',
    };
  }

  async goto() {
    await this.page.goto('/profile');
    this.logger?.info('Navigated to /profile');
  }

  async updateName(name) {
    await fill(this.page, this.selectors.nameField, name, this.logger);
    await click(this.page, this.selectors.saveButton, this.logger);
    this.logger?.info(`Updated profile name to ${name}`);
  }

  async expectName(name) {
    await expect(this.page.locator(this.selectors.nameField)).toHaveValue(name);
    this.logger?.info(`Verified profile name: ${name}`);
  }

  async expectSuccessToast(message) {
    await expect(this.page.locator(this.selectors.successToast)).toContainText(message);
    this.logger?.info(`Verified success toast: ${message}`);
  }
}

module.exports = { ProfilePage };

