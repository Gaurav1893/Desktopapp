const { test, expect } = require('../../src/fixtures/test-fixture');
const fs = require('fs');
const { By } = require('selenium-webdriver');
const { handleOpenInvystaCAPopup } = require('../../src/utils/winapp-popup');

/** Take a screenshot of the desktop app window only (not full screen) and attach to report. */
async function takeDesktopScreenshot(winAppDriver, testInfo, stepName) {
  if (!winAppDriver) return;
  const slug = stepName.replace(/\s+/g, '-').toLowerCase();
  const path = testInfo.outputPath(`desktop-${slug}.png`);
  let base64;
  try {
    const window = await winAppDriver.findElement(By.className('Window'));
    base64 = await window.takeScreenshot();
  } catch {
    base64 = await winAppDriver.takeScreenshot();
  }
  fs.writeFileSync(path, Buffer.from(base64, 'base64'));
  await testInfo.attach(`desktop: ${stepName}`, { path, contentType: 'image/png' });
}

  test('opens the app and takes a screenshot', async ({ winAppDriver }, testInfo) => {
    if (!winAppDriver) return;
    const path = testInfo.outputPath('desktop-screenshot.png');
    let base64;
    try {
      const window = await winAppDriver.findElement(By.className('Window'));
      base64 = await window.takeScreenshot();
    } catch {
      base64 = await winAppDriver.takeScreenshot();
    }
    fs.writeFileSync(path, Buffer.from(base64, 'base64'));
    await testInfo.attach('desktop-window', { path, contentType: 'image/png' });
  });

  test.describe('Use cases 1 complete flow', () => {

    test('Register Device with usecase 1', async ({ winAppDriver, winAppFormPage, readDataFile }, testInfo) => {
      if (!winAppDriver || !winAppFormPage) return;

      await winAppFormPage.waitForVisible('deviceName', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '1-registration-form');

      const { registerForm } = readDataFile('register-form.json');
      const formData = registerForm[0];

      await winAppFormPage.fill('deviceName', formData.deviceName);
      await winAppFormPage.fill('email', formData.email);
      await winAppFormPage.fill('password', formData.password);
      await winAppFormPage.fill('systemUrl', formData.systemUrl);
      await winAppFormPage.fill('launchCode', formData.launchCode);
      await winAppFormPage.fill('confirmLaunchCode', formData.confirmLaunchCode);
      await winAppFormPage.click('verifyMeButton');

      await winAppFormPage.waitForVisible('otpInput', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '2-otp-screen');
      await winAppFormPage.fill('otpInput', formData.otp || '123456');
      await winAppFormPage.click('otpVerifyButton');

      await winAppFormPage.waitForVisible('modalMessage', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '3-success-modal');
      const message = await winAppFormPage.getText('modalMessage');
      expect(message).toContain('Your device registered successfully');

      await winAppFormPage.click('modalOkButton');
      await takeDesktopScreenshot(winAppDriver, testInfo, '4-after-success');
    });

    test('Verify allthingsselfie with usecase 1', async ({ page, readDataFile, rootDriver, logger }) => {
      const siteUrl = 'https://allthingsselfie.com/';
      const { registerForm } = readDataFile('register-form.json');
      const formData = registerForm[0];

      logger.info({ siteUrl }, 'Navigating to AllThingsSelfie');
      await page.goto(siteUrl, { waitUntil: 'domcontentloaded', timeout: 30_000 });
      logger.info('Clicking Login with Invysta');
      await page.getByRole('link', { name: 'Login with Invysta' }).click();
      await page.waitForURL(/provider\.invysta-technical\.com.*/, { timeout: 15_000 });
      logger.info('Reached Invysta provider login page');

      logger.info({ email: formData.email }, 'Filling email, password and launch code');
      await page.getByPlaceholder('Enter an email').pressSequentially(formData.email);
      await page.getByPlaceholder('and password').pressSequentially(formData.password);
      await page.getByPlaceholder('Enter personal launch code').pressSequentially(formData.launchCode);
      await page.getByRole('button', { name: 'Sign-in' }).click();
      logger.info('Sign-in clicked, handling Invysta CA popup if present');

      await handleOpenInvystaCAPopup(rootDriver);
      await page.waitForTimeout(10_000);
      await expect(page).toHaveURL(/^https:\/\/allthingsselfie\.com\/?/, { timeout: 60_000 });
      logger.info('Redirected back to AllThingsSelfie successfully');
    });
  });

  test.describe('Use cases 2 complete flow', () => {
    test('Register Device with usecase 2', async ({ winAppDriver, winAppFormPage, readDataFile }, testInfo) => {
      if (!winAppDriver || !winAppFormPage) return;

      await winAppFormPage.waitForVisible('deviceName', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '1-registration-form');

      const { registerForm } = readDataFile('register-form.json');
      const formData = registerForm[1];

      await winAppFormPage.fill('deviceName', formData.deviceName);
      await winAppFormPage.fill('email', formData.email);
      await winAppFormPage.fill('password', formData.password);
      await winAppFormPage.fill('systemUrl', formData.systemUrl);
      await winAppFormPage.fill('launchCode', formData.launchCode);
      await winAppFormPage.fill('confirmLaunchCode', formData.confirmLaunchCode);
      await winAppFormPage.click('verifyMeButton');

      await winAppFormPage.waitForVisible('otpInput', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '2-otp-screen');
      await winAppFormPage.fill('otpInput', formData.otp || '123456');
      await winAppFormPage.click('otpVerifyButton');

      await winAppFormPage.waitForVisible('modalMessage', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '3-success-modal');
      const message = await winAppFormPage.getText('modalMessage');
      expect(message).toContain('Your device registered successfully');

      await winAppFormPage.click('modalOkButton');
      await takeDesktopScreenshot(winAppDriver, testInfo, '4-after-success');
    });

    test('Verify console with usecase 2', async ({ page, readDataFile, logger }) => {
      const siteUrl = 'https://provider-new-auth.invysta-technical.com/app/login';
      const { registerForm } = readDataFile('register-form.json');
      const formData = registerForm[1];

      logger.info({ siteUrl }, 'Navigating to provider console login');
      await page.goto(siteUrl, { waitUntil: 'domcontentloaded', timeout: 30_000 });
      logger.info('Clicking Login button');
      await page.getByRole('button', { name: 'Login' }).click({ delay: 100 });
      await page.waitForURL(/provider-new-auth\.invysta-technical\.com.*/, { timeout: 15_000 });
      logger.info('Reached Invysta sign-in page');

      const emailInput = page.locator('input[name="email"], input[type="email"]');
      const launchCodeInput = page.getByPlaceholder('Enter personal launch code');
      logger.info({ email: formData.email }, 'Filling email and launch code');
      await emailInput.fill(formData.email);
      await launchCodeInput.pressSequentially(formData.launchCode);
      await page.getByRole('button', { name: 'Sign-in' }).click();
      logger.info('Sign-in clicked, waiting for OTP page');

      await page.waitForURL(/provider-new-auth\.invysta-technical\.com\/interaction\/.*\/login/, { timeout: 30_000 });
      const otpCode = (formData.otp || '123456').toString();
      const otpInputs = page.locator('input[name="otp[]"]');
      logger.info('Filling OTP and clicking Verify');
      for (let i = 0; i < otpCode.length; i++) {
        await otpInputs.nth(i).fill(otpCode[i]);
      }
      await page.getByRole('button', { name: 'Verify' }).click();

      await expect(page).toHaveURL(/^https:\/\/provider-new-auth\.invysta-technical\.com\/app\/dashboard/, { timeout: 60_000 });
      logger.info('Landed on provider dashboard successfully');
    });

    test('Register Device with google for usecase 2', async ({ winAppDriver, winAppFormPage, readDataFile }, testInfo) => {
      if (!winAppDriver || !winAppFormPage) return;

      await winAppFormPage.waitForVisible('deviceName', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '1-registration-form');

      const { registerForm } = readDataFile('register-form.json');
      const formData = registerForm[2];

      await winAppFormPage.fill('deviceName', formData.deviceName);
      await winAppFormPage.fill('email', formData.email);
      await winAppFormPage.fill('password', formData.password);
      await winAppFormPage.fill('systemUrl', formData.systemUrl);
      await winAppFormPage.fill('launchCode', formData.launchCode);
      await winAppFormPage.fill('confirmLaunchCode', formData.confirmLaunchCode);
      await winAppFormPage.click('verifyMeButton');

      await winAppFormPage.waitForVisible('otpInput', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '2-otp-screen');
      await winAppFormPage.fill('otpInput', formData.otp || '123456');
      await winAppFormPage.click('otpVerifyButton');

      await winAppFormPage.waitForVisible('modalMessage', 15_000);
      await takeDesktopScreenshot(winAppDriver, testInfo, '3-success-modal');
      const message = await winAppFormPage.getText('modalMessage');
      expect(message).toContain('Your device registered successfully');

      await winAppFormPage.click('modalOkButton');
      await takeDesktopScreenshot(winAppDriver, testInfo, '4-after-success');
    });

    test.skip('Verify google with usecase 2', async ({ page, readDataFile, logger }) => {
      const siteUrl = 'https://google-auth-demo.invysta-technical.com';
      const { registerForm } = readDataFile('register-form.json');
      const formData = registerForm[2];

      logger.info({ siteUrl }, 'Navigating to Google auth demo');
      await page.goto(siteUrl, { waitUntil: 'domcontentloaded', timeout: 30_000 });
      await page.pause();
    });
});