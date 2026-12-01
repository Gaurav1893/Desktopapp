import { expect } from '@playwright/test';
import { click, fill } from '../utils/helpers';
import { loginLocators } from '../locators/locators';
class LoginPage {
  constructor(page, logger) {
    this.page = page;
    this.logger = logger;
    this.selectors = {
      ...loginLocators,
    };
  }

  async login(credentials) {
    await fill(this.page, this.selectors.username, credentials.username, this.logger);
    await fill(this.page, this.selectors.password, credentials.password, this.logger);
    await click(this.page, this.selectors.submit, this.logger);
  }

  async expectSuccess(message) {
    await expect(this.page.locator(this.selectors.flash)).toContainText(message);
    this.logger?.info(`Verified success message: ${message}`);
  }

  async expectError(message) {
    await expect(this.page.locator(this.selectors.flash)).toContainText(message);
    this.logger?.info(`Verified error message: ${message}`);
  }
}

module.exports = { LoginPage };

