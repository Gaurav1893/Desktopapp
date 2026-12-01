const { expect } = require('@playwright/test');
const { click } = require('../utils/helpers');

class DashboardPage {
  constructor(page, logger) {
    this.page = page;
    this.logger = logger;
    this.selectors = {
      header: 'h1',
      profileLink: 'a[href*="profile"]',
      accountSummaryCards: '.summary-card',
    };
  }

  async goto() {
    await this.page.goto('/dashboard');
    this.logger?.info('Navigated to /dashboard');
  }

  async openProfile() {
    await click(this.page, this.selectors.profileLink, this.logger);
  }

  async expectLoaded() {
    await expect(this.page.locator(this.selectors.header)).toBeVisible();
    await expect(this.page.locator(this.selectors.accountSummaryCards).first()).toBeVisible();
    this.logger?.info('Dashboard loaded successfully');
  }
}

module.exports = { DashboardPage };

