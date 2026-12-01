const { test: base, expect } = require('@playwright/test');
const { loadEnvironmentConfig } = require('../config/environment');
const { createTestLogger } = require('../utils/logger');
const { ApiClient } = require('../utils/api-client');
const { DatabaseClient } = require('../utils/db-client');
const { LoginPage } = require('../pages/login-page');
const { DashboardPage } = require('../pages/dashboard-page');
const { ProfilePage } = require('../pages/profile-page');
const { DesktopFormPage } = require('../pages/desktop-form-page');
const { WinAppFormPage } = require('../pages/winapp-form-page');
const { getCredentials, readDataFile } = require('../utils/helpers');
const { faker, fakeData } = require('../utils/faker');
const { createWinAppDriverSession, createRootWinAppDriverSession } = require('../utils/winappdriver-client');

const envConfig = loadEnvironmentConfig();

// Playwright's experimental Electron support (for desktop app automation)
const getElectron = () => {
  try {
    return require('playwright')._electron;
  } catch (e) {
    return null;
  }
};

const test = base.extend({
  logger: [async ({}, use, testInfo) => {
    const { logger, filePath } = createTestLogger(testInfo);
    logger.info({ test: testInfo.title }, 'Test start');
    await use(logger);
    logger.info({ test: testInfo.title, status: testInfo.status }, 'Test end');
    
    // Flush logger to ensure file is written
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Attach log file if it exists
    const fs = require('fs');
    if (fs.existsSync(filePath)) {
      try {
        await testInfo.attach('log', { path: filePath, contentType: 'text/plain' });
      } catch (error) {
        // Log attachment failed, but don't fail the test
        console.warn(`Failed to attach log file: ${error.message}`);
      }
    }
  }, { auto: true }],
  apiClient: async ({}, use) => {
    const client = new ApiClient(envConfig);
    await client.init();
    await use(client);
    await client.dispose();
  },
  database: async ({}, use) => {
    if (!envConfig.database) {
      await use(null);
      return;
    }
    const dbClient = new DatabaseClient(envConfig.database);
    await dbClient.connect();
    try {
      await use(dbClient);
    } finally {
      await dbClient.close();
    }
  },
  env: async ({}, use) => {
    await use(envConfig);
  },
  loginPage: async ({ page, logger }, use) => {
    await use(new LoginPage(page, logger));
  },
  dashboardPage: async ({ page, logger }, use) => {
    await use(new DashboardPage(page, logger));
  },
  profilePage: async ({ page, logger }, use) => {
    await use(new ProfilePage(page, logger));
  },
  faker: async ({}, use) => {
    await use(faker);
  },
  fakeData: async ({}, use) => {
    await use(fakeData);
  },
  getCredentials: async ({}, use) => {
    await use(getCredentials);
  },
  readDataFile: async ({}, use) => {
    await use(readDataFile);
  },
  // --- Desktop (Electron) app fixtures - only created when test uses them and env has desktop config ---
  desktopApp: [async ({}, use) => {
    if (!envConfig.desktop) {
      await use(null);
      return;
    }
    const electron = getElectron();
    if (!electron) {
      await use(null);
      return;
    }
    const isPackagedExe = envConfig.desktop.executablePath.toLowerCase().endsWith('.exe');
    // Packaged .exe must not get main.js or Electron inject args; dev uses main.js
    const args = isPackagedExe ? [] : (envConfig.desktop.args?.length ? envConfig.desktop.args : ['main.js']);
    const launchTimeout = envConfig.desktop.timeout ?? 60_000;
    const electronApp = await electron.launch({
      executablePath: envConfig.desktop.executablePath,
      args,
      cwd: envConfig.desktop.cwd,
      timeout: launchTimeout,
    });
    try {
      await use(electronApp);
    } finally {
      await electronApp.close().catch(() => {});
    }
  }, { scope: 'test' }],
  desktopPage: [async ({ desktopApp }, use) => {
    if (!desktopApp) {
      await use(null);
      return;
    }
    const window = await desktopApp.firstWindow();
    await use(window);
  }, { scope: 'test' }],
  desktopFormPage: [async ({ desktopPage, logger }, use) => {
    if (!desktopPage) {
      await use(null);
      return;
    }
    await use(new DesktopFormPage(desktopPage, logger));
  }, { scope: 'test' }],
  // --- WinAppDriver (native Windows app) - use with Playwright in the same test ---
  winAppDriver: [async ({}, use) => {
    if (!envConfig.desktop?.executablePath) {
      await use(null);
      return;
    }
    const serverUrl = envConfig.desktop.winAppDriverUrl || 'http://127.0.0.1:4723';
    let driver;
    try {
      driver = await createWinAppDriverSession({
        serverUrl,
        appPath: envConfig.desktop.executablePath,
        workingDir: envConfig.desktop.cwd,
      });
      await use(driver);
    } catch (err) {
      console.warn('WinAppDriver not available:', err.message);
      await use(null);
    } finally {
      if (driver) {
        await driver.quit().catch(() => {});
      }
    }
  }, { scope: 'test' }],
  winAppFormPage: [async ({ winAppDriver, logger }, use) => {
    if (!winAppDriver) {
      await use(null);
      return;
    }
    await use(new WinAppFormPage(winAppDriver, logger));
  }, { scope: 'test' }],
  // Root session for handling system dialogs like "Open InvystaCA?"
  rootDriver: [async ({}, use) => {
    if (!envConfig.desktop?.executablePath) {
      await use(null);
      return;
    }
    const serverUrl = envConfig.desktop.winAppDriverUrl || 'http://127.0.0.1:4723';
    let driver;
    try {
      driver = await createRootWinAppDriverSession({ serverUrl });
      await use(driver);
    } catch (err) {
      console.warn('Root WinAppDriver not available:', err.message);
      await use(null);
    } finally {
      if (driver) {
        await driver.quit().catch(() => {});
      }
    }
  }, { scope: 'test' }],
});

module.exports = { test, expect };

