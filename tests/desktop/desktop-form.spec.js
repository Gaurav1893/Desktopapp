const { test, expect } = require('../../src/fixtures/test-fixture');
const fs = require('fs');
const { handleOpenInvystaCAPopup, assertInvystaAppIsOpen } = require('../../src/utils/winapp-popup');

  test.skip('opens the app and takes a screenshot', async ({ winAppDriver }, testInfo) => {
    if (!winAppDriver) return;
    const path = testInfo.outputPath('desktop-screenshot.png');
    const base64 = await winAppDriver.takeScreenshot();
    fs.writeFileSync(path, Buffer.from(base64, 'base64'));
    await testInfo.attach('desktop-window', { path, contentType: 'image/png' });
  });

  test.describe('Use cases 1 complete flow', () => {

    test('Register Device with usecase 1', async ({ winAppDriver, winAppFormPage, readDataFile }, testInfo) => {
      if (!winAppDriver || !winAppFormPage) return;
  
      await winAppFormPage.waitForVisible('deviceName', 15_000);
  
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
      await winAppFormPage.fill('otpInput', formData.otp || '123456');
      await winAppFormPage.click('otpVerifyButton');
  
      await winAppFormPage.waitForVisible('modalMessage', 15_000);
      const message = await winAppFormPage.getText('modalMessage');
      expect(message).toContain('Your device registered successfully');
  
      await winAppFormPage.click('modalOkButton');
  
      const path = testInfo.outputPath('desktop-after-success.png');
      const base64 = await winAppDriver.takeScreenshot();
      fs.writeFileSync(path, Buffer.from(base64, 'base64'));
      await testInfo.attach('desktop-after-success', { path, contentType: 'image/png' });
    });

    test('Verify allthingsselfie with usecase 1', async ({ page, readDataFile, rootDriver, winAppFormPage }) => {
      const siteUrl = 'https://allthingsselfie.com/';
      const { registerForm } = readDataFile('register-form.json');
      const formData = registerForm[0];

      await page.goto(siteUrl, { waitUntil: 'domcontentloaded', timeout: 30_000 });
      await page.getByRole('link', { name: 'Login with Invysta' }).click();
      await page.waitForURL(/provider\.invysta-technical\.com.*/, { timeout: 15_000 });

      await page.getByPlaceholder('Enter an email').pressSequentially(formData.email , { delay: 100 });
      await page.getByPlaceholder('and password').pressSequentially(formData.password, { delay: 100 });
      await page.getByPlaceholder('Enter personal launch code').pressSequentially(formData.launchCode, { delay: 100 });
      await page.getByRole('button', { name: 'Sign-in' }).click({ delay: 100 });

      await handleOpenInvystaCAPopup(rootDriver);
      await assertInvystaAppIsOpen(winAppFormPage);

      // After device authentication completes, verify we are back on AllThingsSelfie
      await expect(page).toHaveURL(/^https:\/\/allthingsselfie\.com\/?/, { timeout: 60_000 });
    });


  });

  test.describe('Use cases 2 complete flow', () => {
    test('Register Device with usecase 2', async ({ winAppDriver, winAppFormPage, readDataFile }, testInfo) => {
      if (!winAppDriver || !winAppFormPage) return;
  
      await winAppFormPage.waitForVisible('deviceName', 15_000);
  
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
      await winAppFormPage.fill('otpInput', formData.otp || '123456');
      await winAppFormPage.click('otpVerifyButton');
  
      await winAppFormPage.waitForVisible('modalMessage', 15_000);
      const message = await winAppFormPage.getText('modalMessage');
      expect(message).toContain('Your device registered successfully');
  
      await winAppFormPage.click('modalOkButton');
  
      const path = testInfo.outputPath('desktop-after-success.png');
      const base64 = await winAppDriver.takeScreenshot();
      fs.writeFileSync(path, Buffer.from(base64, 'base64'));
      await testInfo.attach('desktop-after-success', { path, contentType: 'image/png' });
    });
  });
