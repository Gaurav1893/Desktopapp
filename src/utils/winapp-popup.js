/**
 * Single place for "Open InvystaCA?" browser dialog handling.
 * Uses WinAppDriver Root session to find and click the Open button (same logic as working Playwright flow).
 */

const { By, until } = require('selenium-webdriver');

/**
 * Handle the browser-level "Open InvystaCA?" native popup via WinAppDriver Root.
 * @param {import('selenium-webdriver').WebDriver|null} rootDriver - Root session from fixture
 * @param {number} timeoutMs
 */
async function handleOpenInvystaCAPopup(rootDriver, timeoutMs = 15_000) {
  if (!rootDriver) return;
  try {
    let openButton;
    try {
      openButton = await rootDriver.wait(
        until.elementLocated(By.name('Open InvystaCA')),
        timeoutMs,
      );
    } catch {
      openButton = await rootDriver.wait(
        until.elementLocated(By.name('Open')),
        timeoutMs,
      );
    }
    await openButton.click();
  } catch {
    // Dialog not found or already dismissed; continue
  }
}

/**
 * Assert Invysta desktop app window is open (deviceName field visible).
 * @param {import('../pages/winapp-form-page')|null} winAppFormPage
 * @param {number} timeoutMs
 */
async function assertInvystaAppIsOpen(winAppFormPage, timeoutMs = 30_000) {
  if (!winAppFormPage) return;
  await winAppFormPage.waitForVisible('deviceName', timeoutMs);
}

module.exports = { handleOpenInvystaCAPopup, assertInvystaAppIsOpen };
