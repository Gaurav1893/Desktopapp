import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import { loadEnvironmentConfig } from './src/config/environment';

const envConfig = loadEnvironmentConfig();
const chromeUserDataDir = path.resolve(__dirname, '.chrome-profile');

process.env.ALLURE_RESULTS_DIR =
  process.env.ALLURE_RESULTS_DIR || 'reports/allure-results';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000, // Increased timeout for network issues
  expect: {
    timeout: 10_000, // Increased expect timeout
  },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['allure-playwright'],
  ],
  outputDir: 'reports/test-results',
  use: {
    baseURL: envConfig.baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'on',
    launchOptions: {
      headless: process.env.HEADLESS !== 'false',
    },
    // Increase navigation timeout
    navigationTimeout: 60_000,
    storageState: 'test-data/invysta-storage-state.json',
  },
  projects: [
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        userDataDir: chromeUserDataDir,
      },
    },
  ],
});

