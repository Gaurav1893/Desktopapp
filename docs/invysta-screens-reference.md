# Invysta Safe – screens and controls reference

For future test automation. All controls use WPF `Name`/`x:Name` → AutomationId. Locators live in `src/locators/winappLocators.js`.

---

## 1. Register Device (MainWindow.xaml)

| Control | XAML Name / x:Name | Locator key |
|--------|---------------------|-------------|
| Name This Device | `tbDevice` | deviceName |
| Registered User Email Address | `tbEmail` | email |
| Password For Registered User | `tbPassword` | password |
| System URL For Protected Website | `tbUrl` | systemUrl |
| Optional – 6 number PERSONAL LAUNCH CODE | `tbDevicePin` | launchCode |
| Optional – Confirm PERSONAL LAUNCH CODE | `tbConfirmDevicePin` | confirmLaunchCode |
| Verify Me | `btnRegister` | verifyMeButton |
| Close | `btnCancel` | closeButton |

---

## 2. OTP Verification popup (OtpVerificationControl.xaml)

Shown after “Verify Me” when OTP is required.

| Control | XAML Name / x:Name | Locator key |
|--------|---------------------|-------------|
| Enter Your OTP | `tbOtp` | otpInput |
| Verify & Register This Device | `btnVerifyOtp` | otpVerifyButton |
| Close (✕) | *(no x:Name)* | otpCloseButton (by Name "✕") |

**Example in test:** wait for OTP popup, fill OTP, click verify:

```js
await winAppFormPage.waitForVisible('otpInput', 10_000);
await winAppFormPage.fill('otpInput', '123456');
await winAppFormPage.click('otpVerifyButton');
```

---

## 3. Modal popup (ModalControl.xaml)

Generic message + OK (success/error/info).

| Control | XAML Name / x:Name | Locator key |
|--------|---------------------|-------------|
| Message text | `MessageText` | modalMessage |
| OK button | `OkButton` | modalOkButton |
| Close (✕) | *(no x:Name)* | modalCloseButton (by Name "✕") |
| Icon | `ModalIcon` | modalIcon |

**Example in test:** read message and dismiss:

```js
const message = await winAppFormPage.getText('modalMessage');
await winAppFormPage.click('modalOkButton');
```

---

## Notes

- **✕ buttons:** OTP and Modal close buttons have no `x:Name` in XAML. Locators use `@Name="✕"`. If that fails, add e.g. `x:Name="btnOtpClose"` / `x:Name="btnModalClose"` in XAML and switch to `@AutomationId="btnOtpClose"` etc. in `winappLocators.js`.
- **Order of screens:** Register Device → (optional) OTP popup → (optional) Modal (success/error).
