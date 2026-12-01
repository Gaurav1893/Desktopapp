/**
 * WinAppDriver client for native Windows desktop app automation.
 * Requires WinAppDriver server running (e.g. WinAppDriver.exe on port 4723).
 * Creates the session with a direct HTTP POST so we can send the "app" capability
 * (Selenium 4 strips non-W3C capabilities like "app", so we bypass it for new session).
 */

const { WebDriver } = require('selenium-webdriver');
const { Session } = require('selenium-webdriver');
const { Executor, HttpClient } = require('selenium-webdriver/http');

/**
 * Create a WebDriver session connected to WinAppDriver that launches the given app.
 * @param {Object} options
 * @param {string} options.serverUrl - WinAppDriver server URL (e.g. 'http://127.0.0.1:4723')
 * @param {string} options.appPath - Full path to the desktop .exe
 * @param {string} [options.workingDir] - Working directory for the app
 * @param {number} [options.implicitWaitMs] - Implicit wait in ms
 * @returns {Promise<import('selenium-webdriver').WebDriver>}
 */
async function createWinAppDriverSession({ serverUrl, appPath, workingDir, implicitWaitMs = 5000 }) {
  const url = serverUrl.replace(/\/$/, '') + '/session';
  // WinAppDriver follows JSON Wire Protocol: it expects desiredCapabilities, not W3C capabilities.alwaysMatch
  const desiredCapabilities = {
    app: appPath,
    platformName: 'Windows',
  };
  if (workingDir) {
    desiredCapabilities.appWorkingDir = workingDir;
  }
  const body = {
    desiredCapabilities,
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });

  const data = await response.json();
  if (!response.ok) {
    const err = data?.value || data;
    const msg = err?.message || JSON.stringify(err);
    throw new Error(`WinAppDriver session failed (${response.status}): ${msg}`);
  }

  // JSON Wire: { sessionId, status, value }; W3C: { value: { sessionId, capabilities } }
  const sessionId = data.sessionId || (data.value && data.value.sessionId);
  const capabilities = data.value || data.capabilities || data;
  if (!sessionId) {
    throw new Error('WinAppDriver did not return a session ID');
  }

  const session = new Session(sessionId, capabilities);
  const client = new HttpClient(serverUrl);
  const executor = new Executor(client);
  const driver = new WebDriver(Promise.resolve(session), executor);

  await driver.manage().setTimeouts({ implicit: implicitWaitMs });
  return driver;
}

/**
 * Create a WinAppDriver session attached to the Windows "Root" window.
 * This is useful for automating top-level system dialogs like "Open InvystaCA?".
 * @param {Object} options
 * @param {string} options.serverUrl
 * @param {number} [options.implicitWaitMs]
 * @returns {Promise<import('selenium-webdriver').WebDriver>}
 */
async function createRootWinAppDriverSession({ serverUrl, implicitWaitMs = 5000 }) {
  return createWinAppDriverSession({ serverUrl, appPath: 'Root', implicitWaitMs });
}

module.exports = { createWinAppDriverSession, createRootWinAppDriverSession };
