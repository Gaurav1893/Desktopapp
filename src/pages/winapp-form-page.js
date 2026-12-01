/**
 * Form interaction helper for WinAppDriver (native Windows app).
 * Use this to fill fields, click buttons, and read text in your desktop app.
 * Locators: use src/locators/winappLocators.js (By.id, By.name, By.className, By.xpath).
 */

const { By } = require('selenium-webdriver');

class WinAppFormPage {
  /**
   * @param {import('selenium-webdriver').WebDriver} driver - WinAppDriver session (from winAppDriver fixture)
   * @param {Object} [logger] - Optional logger
   * @param {Object} [locators] - Optional map of key → By locator (defaults to winappLocators)
   */
  constructor(driver, logger = null, locators = null) {
    this.driver = driver;
    this.logger = logger;
    this.locators = locators || require('../locators/winappLocators');
  }

  /** Find element by a locator key (e.g. 'username') or by a By locator directly */
  async find(keyOrLocator) {
    const locator = typeof keyOrLocator === 'string' ? this.locators[keyOrLocator] : keyOrLocator;
    if (!locator) throw new Error(`Unknown locator key: ${keyOrLocator}`);
    return this.driver.findElement(locator);
  }

  /** Type text into a field (clears it first) */
  async fill(keyOrLocator, value) {
    const el = await this.find(keyOrLocator);
    await el.clear();
    await el.sendKeys(value);
    this.logger?.info?.(`Filled field with "${value}"`);
  }

  /** Click a button or element */
  async click(keyOrLocator) {
    const el = await this.find(keyOrLocator);
    await el.click();
    this.logger?.info?.(`Clicked element`);
  }

  /** Get visible text from an element */
  async getText(keyOrLocator) {
    const el = await this.find(keyOrLocator);
    const text = await el.getText();
    this.logger?.info?.(`Got text: "${text}"`);
    return text;
  }

  /** Check if element is displayed */
  async isDisplayed(keyOrLocator) {
    const el = await this.find(keyOrLocator);
    return el.isDisplayed();
  }

  /** Wait for element to be present. Avoids elementIsVisible (uses execute/sync which WinAppDriver does not support). */
  async waitForVisible(keyOrLocator, timeoutMs = 5000) {
    const locator = typeof keyOrLocator === 'string' ? this.locators[keyOrLocator] : keyOrLocator;
    const { until } = require('selenium-webdriver');
    await this.driver.wait(until.elementLocated(locator), timeoutMs);
    return this.driver.findElement(locator);
  }

  /** Example: fill login form and submit */
  async login(credentials) {
    await this.fill('username', credentials.username);
    await this.fill('password', credentials.password);
    await this.click('submitButton');
    this.logger?.info?.('Login form submitted');
  }
}

module.exports = { WinAppFormPage };
