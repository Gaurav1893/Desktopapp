const { expect } = require('@playwright/test');
const { click, fill, getText, isVisible } = require('../utils/helpers');

/**
 * Base page for desktop (Electron) app form automation.
 * Uses the same helpers as web pages; the Electron window is Playwright "Page"-like.
 * Use this for desktop-only tests or combine with web pages in integration tests.
 */
class DesktopFormPage {
  constructor(desktopPage, logger) {
    this.window = desktopPage; // Electron first window (Playwright Page API)
    this.logger = logger;
    this.selectors = {
      // Default to desktop locators; override in subclass or pass selectors
      ...require('../locators/desktopLocators'),
    };
  }

  /** Set custom selectors (e.g. from a dedicated desktop locator file). */
  setSelectors(selectors) {
    this.selectors = { ...this.selectors, ...selectors };
  }

  async fillField(fieldKey, value) {
    const selector = this.selectors[fieldKey];
    if (!selector) throw new Error(`Unknown field: ${fieldKey}`);
    await fill(this.window, selector, value, this.logger);
  }

  async clickButton(buttonKey) {
    const selector = this.selectors[buttonKey];
    if (!selector) throw new Error(`Unknown button: ${buttonKey}`);
    await click(this.window, selector, this.logger);
  }

  async getText(selectorKey) {
    const selector = this.selectors[selectorKey];
    if (!selector) throw new Error(`Unknown selector: ${selectorKey}`);
    return getText(this.window, selector, this.logger);
  }

  async isVisible(selectorKey) {
    const selector = this.selectors[selectorKey];
    if (!selector) throw new Error(`Unknown selector: ${selectorKey}`);
    return isVisible(this.window, selector, this.logger);
  }

  /** Example: login form on desktop app. */
  async login(credentials) {
    await this.fillField('username', credentials.username);
    await this.fillField('password', credentials.password);
    await this.clickButton('submit');
    this.logger?.info('Desktop login submitted');
  }

  /** Wait for and assert text in the desktop window. */
  async expectContainsText(text) {
    await expect(this.window.getByText(text)).toBeVisible({ timeout: 10_000 });
    this.logger?.info(`Desktop window contains: ${text}`);
  }

  /** Screenshot of the desktop window (for debugging or reports). */
  async screenshot(path) {
    await this.window.screenshot({ path });
    this.logger?.info(`Desktop screenshot saved: ${path}`);
  }
}

module.exports = { DesktopFormPage };
