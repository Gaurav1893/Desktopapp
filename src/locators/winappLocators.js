/**
 * WinAppDriver locators for Invysta Safe.
 * Mapped from XAML Name/x:Name (WPF exposes these as AutomationId).
 * Use only By.xpath() – WinAppDriver does not support css selector.
 *
 * Screens: Register Device (MainWindow) | OTP (OtpVerificationControl) | Modal (ModalControl)
 */
const { By } = require('selenium-webdriver');

module.exports = {
  // --- Register Device form (MainWindow.xaml) ---
  deviceName: By.xpath('//*[@AutomationId="tbDevice"]'),
  email: By.xpath('//*[@AutomationId="tbEmail"]'),
  password: By.xpath('//*[@AutomationId="tbPassword"]'),
  systemUrl: By.xpath('//*[@AutomationId="tbUrl"]'),
  launchCode: By.xpath('//*[@AutomationId="tbDevicePin"]'),
  confirmLaunchCode: By.xpath('//*[@AutomationId="tbConfirmDevicePin"]'),
  verifyMeButton: By.xpath('//*[@AutomationId="btnRegister"]'),
  closeButton: By.xpath('//*[@AutomationId="btnCancel"]'),

  // --- OTP Verification popup (OtpVerificationControl.xaml) ---
  otpInput: By.xpath('//*[@AutomationId="tbOtp"]'),
  otpVerifyButton: By.xpath('//*[@AutomationId="btnVerifyOtp"]'),
  otpCloseButton: By.xpath('//*[@Name="✕"]'), // Close (✕) – no x:Name in XAML; add x:Name if this fails

  // --- Modal popup (ModalControl.xaml) ---
  modalMessage: By.xpath('//*[@AutomationId="MessageText"]'),
  modalOkButton: By.xpath('//*[@AutomationId="OkButton"]'),
  modalCloseButton: By.xpath('//*[@Name="✕"]'), // Close (✕) – no x:Name; add x:Name if this fails
  modalIcon: By.xpath('//*[@AutomationId="ModalIcon"]'),
};
