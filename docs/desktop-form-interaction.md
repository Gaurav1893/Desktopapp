# Interacting with the desktop app form (WinAppDriver)

## 1. Use the `winAppFormPage` fixture

In your test, request `winAppFormPage` (and optionally `getCredentials`):

```js
test('my form test', async ({ winAppDriver, winAppFormPage, getCredentials }) => {
  // Fill by locator key (defined in src/locators/winappLocators.js)
  await winAppFormPage.fill('username', 'myuser');
  await winAppFormPage.fill('password', 'mypass');
  await winAppFormPage.click('submitButton');

  // Or use credentials from .env
  const creds = getCredentials('valid_user');
  await winAppFormPage.login(creds);

  // Read text, take screenshot, etc.
  const text = await winAppFormPage.getText('someLabel');
  const base64 = await winAppDriver.takeScreenshot();
});
```

## 2. Available methods on `winAppFormPage`

| Method | Description |
|--------|-------------|
| `fill(key, value)` | Clear and type into a field (key = entry in winappLocators) |
| `click(key)` | Click a button or element |
| `getText(key)` | Get visible text of an element |
| `isDisplayed(key)` | Returns true if element is visible |
| `waitForVisible(key, timeoutMs)` | Wait until element is present and visible |
| `find(keyOrBy)` | Get the Selenium WebElement (for advanced use) |
| `login(credentials)` | Fill username + password and click submit (if locators are set) |

## 3. Define locators in `src/locators/winappLocators.js`

You must map keys like `'username'`, `'password'`, `'submitButton'` to your app’s controls.

**How to get AutomationId / Name / ClassName**

1. Install **Windows SDK** (or “Inspect” from older SDK) so you have **Inspect.exe** (or use **Accessibility Insights**).
2. Run your app (e.g. InvystaSafe).
3. Run Inspect.exe, then use the tool to point at the control (e.g. username edit box).
4. In Inspect, note:
   - **AutomationId** → use `By.id('AutomationIdValue')` in winappLocators.
   - **Name** → use `By.name('NameValue')`.
   - **ClassName** (control type) → use `By.className('Edit')` (less stable if there are many).

**Example `winappLocators.js`:**

```js
const { By } = require('selenium-webdriver');

module.exports = {
  username: By.id('tbxUserName'),      // AutomationId from Inspect
  password: By.id('tbxPassword'),
  submitButton: By.id('btnLogin'),
  // Or by visible label:
  // username: By.name('User name'),
  // submitButton: By.name('Sign in'),
};
```

## 4. Direct use of `winAppDriver` (Selenium WebDriver)

For custom steps, use the driver and Selenium’s `By`:

```js
const { By } = require('selenium-webdriver');

test('custom', async ({ winAppDriver }) => {
  const el = await winAppDriver.findElement(By.name('Some Button'));
  await el.click();

  const input = await winAppDriver.findElement(By.className('Edit'));
  await input.sendKeys('hello');
});
```

## 5. Run tests

1. Start WinAppDriver: `& "C:\Program Files (x86)\Windows Application Driver\WinAppDriver.exe"`
2. Run: `npx playwright test tests/desktop`
