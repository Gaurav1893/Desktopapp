# How to find desktop app elements and add them to winappLocators.js

WinAppDriver does **not** support CSS selectors. Use **XPath** with the **AutomationId** or **Name** from Windows UI Automation.

---

## Step 1: Get a UI inspection tool

Use one of these (pick one):

- **Inspect.exe** – from [Windows SDK](https://developer.microsoft.com/en-us/windows/downloads/windows-sdk/) (install SDK, then find Inspect in the SDK folder).
- **Accessibility Insights for Windows** – [download](https://accessibilityinsights.io/docs/windows/overview/) (easier to use).

---

## Step 2: Run your app and the tool

1. Start **Invysta Safe** and open the **Register Device** form.
2. Start **Inspect.exe** (or Accessibility Insights).
3. In Inspect: **File → Inspect** (or use the crosshair) and **click on a control** in your form (e.g. the “Name This Device” text box).

---

## Step 3: Read the properties

In Inspect you’ll see something like:

| Property      | Example value        | Use in XPath              |
|---------------|----------------------|---------------------------|
| **AutomationId** | `txtDeviceName`    | `//*[@AutomationId="txtDeviceName"]` |
| **Name**        | `Name This Device` | `//*[@Name="Name This Device"]`     |
| **ClassName**   | `Edit`             | `//Edit` or `//*[@ClassName="Edit"]` |

- Prefer **AutomationId** if the control has one (stable and unique).
- If AutomationId is empty, use **Name** (the visible label or description).
- **ClassName** (e.g. `Edit`, `Button`) is useful only if you can make the XPath unique (e.g. with AutomationId or index).

---

## Step 4: Add each element to `src/locators/winappLocators.js`

Use **only** `By.xpath(...)` (no `By.id()` or `By.name()` – they become CSS and fail in WinAppDriver).

**By AutomationId (recommended):**

```js
deviceName: By.xpath('//*[@AutomationId="txtDeviceName"]'),
```

**By Name:**

```js
deviceName: By.xpath('//*[@Name="Name This Device"]'),
```

**By ClassName (e.g. first Edit):**

```js
deviceName: By.xpath('(//*[@ClassName="Edit"])[1]'),
```

**Button by AutomationId:**

```js
verifyMeButton: By.xpath('//*[@AutomationId="btnVerifyMe"]'),
```

Replace the **value in quotes** with the exact **AutomationId** or **Name** you see in Inspect for that control.

---

## Step 5: Map every control you need

For the Register Device form, find and add one locator per control:

| Key in locators      | Control on form                          | Example (replace with your values) |
|----------------------|------------------------------------------|------------------------------------|
| `deviceName`         | “Name This Device” text box              | `//*[@AutomationId="txtDeviceName"]` |
| `email`              | “Registered User Email Address” text box | `//*[@AutomationId="txtEmail"]`      |
| `password`           | “Password For Registered User” text box  | `//*[@AutomationId="txtPassword"]`   |
| `systemUrl`          | “System URL…” text box                   | `//*[@AutomationId="txtSystemUrl"]`  |
| `launchCode`         | “Set A Unique 6 Number…” text box       | `//*[@AutomationId="txtLaunchCode"]` |
| `confirmLaunchCode`   | “Confirm Personal Launch Code” text box  | `//*[@AutomationId="txtConfirmCode"]` |
| `verifyMeButton`     | “Verify Me” button                       | `//*[@AutomationId="btnVerify"]`     |
| `closeButton`        | “Close” button                           | `//*[@AutomationId="btnClose"]`      |

---

## Step 6: Paste into `winappLocators.js`

Open `src/locators/winappLocators.js` and replace the `module.exports = { ... }` block with your XPaths, for example:

```js
const { By } = require('selenium-webdriver');

module.exports = {
  deviceName: By.xpath('//*[@AutomationId="PASTE_ID_FROM_INSPECT"]'),
  email: By.xpath('//*[@AutomationId="PASTE_ID_FROM_INSPECT"]'),
  password: By.xpath('//*[@AutomationId="PASTE_ID_FROM_INSPECT"]'),
  systemUrl: By.xpath('//*[@AutomationId="PASTE_ID_FROM_INSPECT"]'),
  launchCode: By.xpath('//*[@AutomationId="PASTE_ID_FROM_INSPECT"]'),
  confirmLaunchCode: By.xpath('//*[@AutomationId="PASTE_ID_FROM_INSPECT"]'),
  verifyMeButton: By.xpath('//*[@AutomationId="PASTE_ID_FROM_INSPECT"]'),
  closeButton: By.xpath('//*[@AutomationId="PASTE_ID_FROM_INSPECT"]'),
};
```

Save the file and run:

```powershell
npx playwright test tests/desktop
```

---

## Tips

- **Copy exactly** – AutomationId and Name are case-sensitive and must match Inspect exactly.
- If **AutomationId is empty**, use **Name**: `By.xpath('//*[@Name="Exact label text"]')`.
- If several controls have the same ClassName, make XPath unique: e.g. `(//Edit)[1]`, `(//Edit)[2]`, or combine with Name: `//*[@ClassName="Edit" and @Name="Name This Device"]`.
- In Inspect, the **parent** of a label might be the one with the Name; the **edit** might be a sibling or child. If `@Name` points at the label, try finding the next Edit: e.g. `//*[@Name="Name This Device"]/following-sibling::*[@ClassName="Edit"]` (adjust tag/class to match what you see in the tree).
