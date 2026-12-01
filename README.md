

A complete JavaScript Playwright boilerplate with UI, API, mobile, and database coverage. This framework is ready to use for automation testing with minimal setup required.

---

## 📋 Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Quick Setup](#2-quick-setup)
3. [Invysta desktop + web E2E setup](#3-invysta-desktop--web-e2e-setup)
4. [Installation Steps](#4-installation-steps)
5. [Environment Configuration](#5-environment-configuration)
6. [Project Structure](#6-project-structure)
7. [Execution Commands](#7-execution-commands)
8. [Writing Tests](#8-writing-tests)
9. [Page Objects](#9-page-objects)
10. [Utilities & Helpers](#10-utilities--helpers)
11. [Reports & Artifacts](#11-reports--artifacts)
12. [Desktop App & Integration](#12-desktop-app--integration)
13. [Common Mistakes & Fixes](#13-common-mistakes--fixes)
14. [Troubleshooting](#14-troubleshooting)

---

## 1. Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** ≥ 18.x ([Download](https://nodejs.org/))
- **npm** ≥ 9.x (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **VS Code** (recommended) with Playwright extension
- **Optional**: Allure CLI for advanced reporting (`npm i -g allure-commandline`)

### Verify Installation

```bash
node --version    # Should show v18.x or higher
npm --version     # Should show 9.x or higher
```

---

## 2. Quick Setup

### Step-by-Step Quick Start

```powershell
# 1. Navigate to project directory
cd <project-directory>

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Create .env file
New-Item -Path .env -ItemType File

# 5. Configure .env (see Environment Configuration section)

# 6. Run tests
npm test
```

---

## 3. Invysta desktop + web E2E setup

This section is for running **Invysta** end-to-end tests: desktop app (device registration) + web (AllThingsSelfie / provider console). Follow these steps so tests run without errors on your machine.

### 3.1 Prerequisites for Invysta tests

- **Windows** (required for WinAppDriver and native Invysta app).
- **Node.js** ≥ 18 and **npm** (see [Prerequisites](#1-prerequisites)).
- **Chrome** installed (Playwright uses it for the desktop project).
- **Invysta desktop app** installed (path to its `.exe` needed in `.env`).
- **WinAppDriver** installed and started **before** running desktop tests.

### 3.2 Install and start WinAppDriver

1. **Download and install**  
   - [WinAppDriver releases](https://github.com/Microsoft/WinAppDriver/releases)  
   - Install to the default location: `C:\Program Files (x86)\Windows Application Driver\`

2. **Start WinAppDriver** (required before every run of desktop tests)  
   - WinAppDriver must run as **Administrator**.  
   - Open PowerShell **as Administrator** and run:

   ```powershell
   & "C:\Program Files (x86)\Windows Application Driver\WinAppDriver.exe"
   ```

   Leave this window open while running tests. Default server: `http://127.0.0.1:4723`.

   If WinAppDriver is installed elsewhere, use your path. To use a different host/port, set `WINAPPDRIVER_URL` in `.env` (e.g. `WINAPPDRIVER_URL=http://127.0.0.1:4723`).

### 3.3 Chrome policy (Invysta CA protocol)

The browser shows an **“Open InvystaCA?”** dialog when the site launches the Invysta protocol. To allow this and avoid blocking:

**Option A – One-time machine policy (recommended for dev)**  
Run the script **as Administrator** (sets machine-wide Chrome policy):

```powershell
# From project root, in an elevated PowerShell
.\scripts\set-chrome-invysta-policy.ps1
```

Then close all Chrome windows before running tests.

**Option B – User policy via Playwright**  
Playwright’s **global setup** sets the Chrome policy for the current user (registry) before tests. No extra step; just run tests. If you already ran Option A, you can skip this.

### 3.4 Environment (.env) for Invysta desktop tests

Create or edit `.env` in the project root and set at least:

```ini
# Path to Invysta desktop app executable (required for desktop tests)
DESKTOP_APP_PATH=C:\Path\To\Invysta\YourInvystaApp.exe

# Optional: working directory when launching the app (usually same as app folder)
DESKTOP_APP_CWD=C:\Path\To\Invysta

# Optional: only if WinAppDriver is not on default URL
# WINAPPDRIVER_URL=http://127.0.0.1:4723
```

Replace `C:\Path\To\Invysta\YourInvystaApp.exe` with the actual path to your Invysta `.exe`.

### 3.5 Test data

Desktop tests use **test-data/register-form.json** for device name, email, password, system URL, launch codes, and OTP. The file contains two entries (use case 1 and use case 2). Update emails/passwords/OTPs to valid test accounts if your environment requires it; otherwise the default data may be enough for a run.

### 3.6 Run Invysta desktop tests (order of steps)

1. **Start WinAppDriver** (Administrator PowerShell):
   ```powershell
   & "C:\Program Files (x86)\Windows Application Driver\WinAppDriver.exe"
   ```
2. **Optional:** If you haven’t set the Chrome policy before, run (as Administrator) once:
   ```powershell
   .\scripts\set-chrome-invysta-policy.ps1
   ```
   Then close all Chrome windows.
3. From the **project root** in a normal terminal:
   ```powershell
   npm install
   npx playwright install
   npx playwright test tests/desktop
   ```
   Or only Invysta specs:
   ```powershell
   npx playwright test tests/desktop/invysta.spec.js
   ```

### 3.7 What the Invysta tests do

- **Use case 1:** Register device in the desktop app → sign in on AllThingsSelfie with Invysta. The **“Open InvystaCA?”** popup is handled automatically via WinAppDriver (Root session) so the test can click **Open** and continue.
- **Use case 2:** Register device in the desktop app → sign in on the provider-new-auth console (with OTP).

If WinAppDriver is not running or `DESKTOP_APP_PATH` is not set, desktop tests that depend on them will **skip** automatically.

---

## 4. Installation Steps

### Step 1: Clone or Navigate to the Project

```bash
# If cloning from repository
git clone <repository-url>
cd <project-directory>

# Or if you already have the project
cd <project-directory>
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- `@playwright/test` - Playwright testing framework
- `@faker-js/faker` - For generating fake test data
- `pino` & `pino-pretty` - For logging
- `dotenv` - For environment variables
- `csv-parse`, `xlsx` - For reading data files
- `mssql` - For database connections (optional)
- `allure-playwright` - For Allure reports

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

This downloads Chromium, Firefox, and WebKit browsers required for testing.

**Note**: On first run, this may take a few minutes depending on your internet connection.

### Step 4: Verify Installation

```bash
npx playwright --version
```

You should see the Playwright version number.

---

## 5. Environment Configuration

### Step 1: Create Environment File

Create a `.env` file in the project root directory:

```powershell
# On Windows (PowerShell)
New-Item -Path .env -ItemType File

# On Windows (CMD)
type nul > .env

# On Linux/Mac
touch .env
```

### Step 2: Configure Environment Variables

Open the `.env` file and add the following configuration:

```ini
# ============================================
# BASIC CONFIGURATION
# ============================================

# Test Environment (local, staging, prod/production)
TEST_ENV=local

# Headless mode (true/false)
HEADLESS=true

# Log Level (trace, debug, info, warn, error, fatal)
LOG_LEVEL=info

# ============================================
# LOCAL ENVIRONMENT CONFIGURATION
# ============================================

# Local Base URLs
LOCAL_BASE_URL=https://the-internet.herokuapp.com
LOCAL_API_BASE_URL=https://jsonplaceholder.typicode.com

# Local User Credentials
LOCAL_VALID_USER_USERNAME=tomsmith
LOCAL_VALID_USER_PASSWORD=SuperSecretPassword!

# Fallback credentials (used if LOCAL_ prefix not found)
VALID_USER_USERNAME=tomsmith
VALID_USER_PASSWORD=SuperSecretPassword!

# ============================================
# DATABASE CONFIGURATION (Optional)
# ============================================

# Uncomment and configure if you need database testing
# LOCAL_DB_SERVER=localhost
# LOCAL_DB_NAME=PlaywrightSandbox
# LOCAL_DB_USER=sa
# LOCAL_DB_PASSWORD=SuperSecurePassword123
# LOCAL_DB_PORT=1433
# LOCAL_DB_ENCRYPT=false
# LOCAL_DB_TRUST_CERT=true

# ============================================
# STAGING ENVIRONMENT (Optional)
# ============================================

# STAGING_BASE_URL=https://staging.example.com
# STAGING_API_BASE_URL=https://api.staging.example.com
# STAGING_API_KEY=your-staging-api-key
# STAGING_VALID_USER_USERNAME=staging_user
# STAGING_VALID_USER_PASSWORD=staging_password

# ============================================
# DESKTOP APP – Invysta / WinAppDriver (Optional)
# ============================================
# Required for tests in tests/desktop/ (e.g. invysta.spec.js).
# Start WinAppDriver first: & "C:\Program Files (x86)\Windows Application Driver\WinAppDriver.exe"
# DESKTOP_APP_PATH=C:\Path\To\Invysta\YourInvystaApp.exe
# DESKTOP_APP_CWD=C:\Path\To\Invysta
# WINAPPDRIVER_URL=http://127.0.0.1:4723
# DESKTOP_LAUNCH_TIMEOUT=30000

# ============================================
# PRODUCTION ENVIRONMENT (Optional)
# ============================================

# PROD_BASE_URL=https://www.example.com
# PROD_API_BASE_URL=https://api.example.com
# PROD_API_TOKEN=your-production-api-token
# PROD_VALID_USER_USERNAME=prod_user
# PROD_VALID_USER_PASSWORD=prod_password
```

### Step 3: Update URLs and Credentials

Replace the example URLs and credentials with your actual application details:

1. **Update `LOCAL_BASE_URL`** - Your application's base URL
2. **Update `LOCAL_API_BASE_URL`** - Your API base URL (if testing APIs)
3. **Update credentials** - Replace with valid test user credentials

### Step 4: Test Configuration

Verify your configuration is loaded correctly:

```bash
node -e "require('dotenv').config(); console.log('Base URL:', process.env.LOCAL_BASE_URL)"
```

---

## 6. Project Structure

```
<project-directory>/
├── config/                 # Environment configuration files
│   ├── environment.js     # Main environment loader
│   ├── staging.env.js     # Staging environment config
│   └── prod.env.js        # Production environment config
├── test-data/              # Test data (Invysta tests use register-form.json)
│   ├── register-form.json # Device registration + login data (use case 1 & 2)
│   └── invysta-storage-state.json  # Browser storage state (optional)
├── data/                   # Other test data (JSON, CSV, Excel, TXT)
│   ├── users.json
│   ├── users.csv
│   └── ...
├── scripts/                # Setup scripts
│   └── set-chrome-invysta-policy.ps1  # Chrome policy for Invysta CA (run as Admin)
├── fixtures/              # Custom test fixtures
│   └── test-fixture.js    # Extended fixtures (logger, API, DB, pages)
├── pages/                 # Page Object Model classes
│   ├── login-page.js
│   ├── dashboard-page.js
│   └── profile-page.js
├── tests/                 # Test specifications
│   ├── smoke/            # Smoke tests (critical paths)
│   ├── regression/      # Full regression suite
│   ├── api/             # API tests
│   ├── database/        # Database tests
│   ├── mobile/          # Mobile viewport tests
│   ├── desktop/         # Desktop (Electron) app tests
│   └── integration/     # Desktop + website integration tests
├── utils/                # Utility functions
│   ├── api-client.js    # API request wrapper
│   ├── db-client.js     # Database client
│   ├── faker.js         # Fake data generators
│   ├── helpers.js       # Helper functions (file readers, credentials)
│   └── logger.js        # Logging utility
├── playwright.config.js # Playwright configuration
├── package.json         # Project dependencies
├── .env                 # Environment variables (create this)
└── README.md           # This file
```

---

## 7. Execution Commands

### 🚀 Basic Commands

**Always navigate to project directory first:**
```powershell
cd <project-directory>
```

**Run all tests:**
```powershell
npm test
```

**Run tests in headed mode (see browser):**
```powershell
npm run test:headed
```

### 📁 Run Tests by Category

**Smoke tests only:**
```powershell
npm run test:smoke
```

**API tests only:**
```powershell
npm run test:api
```

**Regression tests only:**
```powershell
npx playwright test tests/regression
```

**Database tests only:**
```powershell
npx playwright test tests/database
```

**Mobile tests only:**
```powershell
npx playwright test tests/mobile
```

**Desktop (Electron) app tests only:**
```powershell
npm run test:desktop
# or
npx playwright test tests/desktop
```

**Integration (desktop + website) tests only:**
```powershell
npm run test:integration
# or
npx playwright test tests/integration
```

### 🌐 Run Tests by Browser

**Chromium:**
```powershell
npx playwright test --project=chromium
```

**Firefox:**
```powershell
npx playwright test --project=firefox
```

**WebKit (Safari):**
```powershell
npx playwright test --project=webkit
```

**Mobile Chrome:**
```powershell
npx playwright test --project="Mobile Chrome"
```

### 📝 Run Specific Test Files

**Single test file:**
```powershell
npx playwright test tests/smoke/login.spec.js
```

**Multiple test files:**
```powershell
npx playwright test tests/smoke/login.spec.js tests/smoke/navigation.spec.js
```

**All tests in a folder:**
```powershell
npx playwright test tests/smoke
```

### 🎯 Run Specific Test in Specific Browser

**Login test in Firefox:**
```powershell
npx playwright test tests/smoke/login.spec.js --project=firefox
```

**API test in Chromium:**
```powershell
npx playwright test tests/api/user-api.spec.js --project=chromium
```

### 🔍 Advanced Commands

**Run tests with UI mode (interactive):**
```powershell
npx playwright test --ui
```

**Run tests in debug mode:**
```powershell
npx playwright test --debug
```

**Run specific test in debug mode:**
```powershell
npx playwright test tests/smoke/login.spec.js --debug
```

**Run tests with specific grep pattern:**
```powershell
npx playwright test --grep "login"
npx playwright test --grep "API"
```

**Run tests with retries:**
```powershell
npx playwright test --retries=3
```

**Run tests with increased timeout:**
```powershell
npx playwright test --timeout=120000
```

**Run tests and generate trace:**
```powershell
npx playwright test --trace on
```

**Run tests in serial (one at a time):**
```powershell
npx playwright test --workers=1
```

### 📊 View Reports

**Open HTML report:**
```powershell
npm run show-report
```

**Open last HTML report:**
```powershell
npx playwright show-report
```

**Serve Allure report (if Allure CLI installed):**
```powershell
npm run allure:serve
```

### 🛠️ Utility Commands

**List all available tests:**
```powershell
npx playwright test --list
```

**List tests for specific browser:**
```powershell
npx playwright test --list --project=firefox
```

**Codegen (record tests):**
```powershell
npm run codegen
```

**Codegen for specific URL:**
```powershell
npx playwright codegen https://example.com
```

**Install/Update browsers:**
```powershell
npx playwright install
```

### 🔧 Environment-Specific Commands

**Run tests for staging environment:**
```powershell
$env:TEST_ENV="staging"; npm test
```

**Run tests for production environment:**
```powershell
$env:TEST_ENV="prod"; npm test
```

---

## 8. Writing Tests

### Basic Test Structure

Create a new test file in the appropriate folder (e.g., `tests/smoke/my-test.spec.js`):

```javascript
const { test, expect } = require('../../fixtures/test-fixture');

test.describe('Feature Name', () => {
  test('test description', async ({ page, logger }) => {
    // Your test code here
    await page.goto('/');
    logger.info('Navigated to home page');
    await expect(page).toHaveTitle(/Expected Title/);
  });
});
```

### Using Page Objects

```javascript
const { test } = require('../../fixtures/test-fixture');

test.describe('Login Tests', () => {
  test('user can login successfully', async ({ loginPage, getCredentials }) => {
    const credentials = getCredentials('valid_user');
    await loginPage.login(credentials);
    await loginPage.expectSuccess('You logged into a secure area!');
  });
});
```

### Using Test Data

```javascript
const { test, expect } = require('../../fixtures/test-fixture');

test.describe('Data Tests', () => {
  test('read JSON data', ({ readDataFile }) => {
    const data = readDataFile('users.json');
    expect(data.users).toBeDefined();
  });

  test('read CSV data', ({ readDataFile }) => {
    const records = readDataFile('users.csv');
    expect(Array.isArray(records)).toBe(true);
  });
});
```

### Using Faker for Test Data

```javascript
const { test } = require('../../fixtures/test-fixture');

test.describe('User Creation', () => {
  test('create user with fake data', async ({ apiClient, faker }) => {
    const payload = {
      name: `${faker.name.firstName()} ${faker.name.lastName()}`,
      email: faker.internet.email(),
      role: 'tester',
    };
    const response = await apiClient.post('/users', { data: payload });
    expect(response.ok()).toBeTruthy();
  });
});
```

### API Testing

```javascript
const { test, expect } = require('../../fixtures/test-fixture');

test.describe('API Tests', () => {
  test('GET request', async ({ apiClient }) => {
    const response = await apiClient.get('/users');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
  });

  test('POST request', async ({ apiClient }) => {
    const response = await apiClient.post('/users', {
      data: { name: 'John Doe', email: 'john@example.com' }
    });
    expect(response.status()).toBe(201);
  });
});
```

### Database Testing

```javascript
const { test, expect } = require('../../fixtures/test-fixture');

test.describe('Database Tests', () => {
  test('query database', async ({ database }) => {
    test.skip(!database, 'Database not configured');
    
    const rows = await database.query('SELECT * FROM Users WHERE id = @id', {
      id: 1
    });
    expect(rows.length).toBeGreaterThan(0);
  });
});
```

---

## 9. Page Objects

Page objects are located in the `pages/` directory. They encapsulate page interactions and selectors.

### Example: Using Login Page

```javascript
const { test } = require('../../fixtures/test-fixture');

test('login test', async ({ loginPage, getCredentials }) => {
  const credentials = getCredentials('valid_user');
  await loginPage.login(credentials);
  await loginPage.expectSuccess('Success message');
});
```

### Creating New Page Objects

1. Create a new file in `pages/` directory (e.g., `pages/settings-page.js`)
2. Follow this structure:

```javascript
const { expect } = require('@playwright/test');
const { click, fill } = require('../utils/helpers');

class SettingsPage {
  constructor(page, logger) {
    this.page = page;
    this.logger = logger;
    this.selectors = {
      saveButton: 'button[type="submit"]',
      // Add more selectors
    };
  }

  async goto() {
    await this.page.goto('/settings');
    this.logger?.info('Navigated to settings page');
  }

  // Add your methods here
}

module.exports = { SettingsPage };
```

3. Register it in `fixtures/test-fixture.js`:

```javascript
const { SettingsPage } = require('../pages/settings-page');

// Add to fixtures
settingsPage: async ({ page, logger }, use) => {
  await use(new SettingsPage(page, logger));
},
```

---

## 10. Utilities & Helpers

### Available Fixtures

When writing tests, you have access to these fixtures:

- `page` - Playwright page object
- `logger` - Pino logger instance
- `apiClient` - API client for HTTP requests
- `database` - Database client (null if not configured)
- `env` - Environment configuration
- `loginPage`, `dashboardPage`, `profilePage` - Page objects
- `desktopPage`, `desktopFormPage` - Desktop (Electron) app fixtures (null if desktop not configured)
- `faker` - Faker instance for generating fake data
- `fakeData` - Pre-configured fake data generators
- `getCredentials` - Function to get credentials from environment
- `readDataFile` - Function to read data files (JSON, CSV, Excel, TXT)

### Helper Functions

Located in `utils/helpers.js`:

- `readDataFile(path)` - Read JSON, CSV, Excel, or text files
- `getCredentials(key)` - Get credentials from environment variables
- `click(page, selector, logger)` - Click with logging
- `fill(page, selector, value, logger)` - Fill input with logging
- `getText(page, selector, logger)` - Get text content
- `isVisible(page, selector, logger)` - Check visibility

### Faker Utilities

Located in `utils/faker.js`:

```javascript
// Available in tests via faker fixture
faker.name.firstName()
faker.internet.email()
faker.address.city()

// Or use fakeData fixture
fakeData.person.firstName()
fakeData.person.email()
fakeData.randomPassword(16)
```

---

## 11. Reports & Artifacts

### HTML Report

After running tests, view the HTML report:

```bash
npm run show-report
```

Reports are saved in `reports/html-report/`

**Sharing the report (no installation for recipient):** Zip the folder `reports/html-report` and send it. The recipient can unzip and open `index.html` in any browser to view the full report (tests, attachments, screenshots). No Node or Playwright setup is required. If some assets do not load when opening from `file://`, they can run a simple local server (e.g. `npx serve reports/html-report` or open via VS Code Live Server).

### Allure Report

If you have Allure CLI installed:

```bash
npm run allure:serve
```

Allure results are saved in `reports/allure-results/`

### Test Artifacts

- **Screenshots**: `screenshots/` (on failure)
- **Videos**: `videos/` (on failure or retry)
- **Traces**: `reports/test-results/` (on failure)
- **Logs**: `logs/` (structured logs for each test)

### Viewing Traces

```bash
# Open trace viewer
npx playwright show-trace reports/test-results/path-to-trace.zip
```

---

## 12. Desktop App & Integration

The framework supports **desktop application** automation (Electron) and **integration** tests where the same test drives both the **website** and the **desktop app**.

### Supported desktop apps

- **Electron apps**: Use Playwright’s built-in Electron support. Your app must be Electron v12.2+, v13.4+, or v14+.

### Environment for desktop tests

Add to your `.env` (optional; only needed for desktop/integration tests):

```ini
# Path to your Electron executable (e.g. packaged app .exe or node_modules/.bin/electron)
DESKTOP_APP_PATH=C:\Path\To\Your\App.exe
# Or for development: ELECTRON_EXECUTABLE_PATH=node_modules\electron\cli.js

# Main script if using Electron dev (comma-separated args)
DESKTOP_APP_ARGS=main.js

# Working directory when launching the app
DESKTOP_APP_CWD=C:\Path\To\Your\App

# Launch timeout (ms)
DESKTOP_LAUNCH_TIMEOUT=30000
```

If these are not set, desktop/integration tests that depend on `desktopPage` will **skip** automatically.

### Desktop-only tests

- Put specs in `tests/desktop/`.
- Use fixtures: `desktopPage` (Electron first window), `desktopFormPage` (page object for forms).
- Customize selectors in `src/locators/desktopLocators.js` and use `DesktopFormPage` in `src/pages/desktop-form-page.js`.

Example:

```javascript
const { test } = require('../../src/fixtures/test-fixture');

test('desktop form submit', async ({ desktopPage, desktopFormPage, getCredentials }) => {
  test.skip(!desktopPage, 'Desktop app not configured');
  await desktopFormPage.login(getCredentials('valid_user'));
  await desktopFormPage.expectContainsText('Welcome');
});
```

### Integration tests (desktop + website)

- Put specs in `tests/integration/`.
- Use both **browser** fixtures (`page`, `loginPage`, etc.) and **desktop** fixtures (`desktopPage`, `desktopFormPage`) in the same test.

Example:

```javascript
const { test } = require('../../src/fixtures/test-fixture');

test('web login then desktop sync', async ({ page, desktopPage, desktopFormPage, loginPage, getCredentials }) => {
  test.skip(!desktopPage, 'Desktop app not configured');
  await page.goto('/login');
  await loginPage.login(getCredentials('valid_user'));
  // Use desktop app in the same test
  await desktopFormPage.fillField('username', credentials.username);
  await desktopFormPage.clickButton('submit');
  await desktopFormPage.expectContainsText('Synced');
});
```

### WinAppDriver (native Windows) – used with Playwright in this framework

For **native Windows** apps (e.g. **Invysta**), this project uses **WinAppDriver** with **Playwright**: tests run in Playwright, and the `winAppDriver` fixture uses WinAppDriver (via selenium-webdriver) to automate the desktop app. The **Root** session is used to handle the browser “Open InvystaCA?” popup automatically.

1. **Install WinAppDriver** from [WinAppDriver releases](https://github.com/Microsoft/WinAppDriver/releases) (default: `C:\Program Files (x86)\Windows Application Driver\`).
2. **Start WinAppDriver as Administrator** before running desktop tests:
   ```powershell
   & "C:\Program Files (x86)\Windows Application Driver\WinAppDriver.exe"
   ```
   Leave this window open. Default URL: `http://127.0.0.1:4723`.
3. In `.env` set **`DESKTOP_APP_PATH`** to your app’s `.exe` path (e.g. Invysta). Optionally set **`WINAPPDRIVER_URL`** if the server is not on `127.0.0.1:4723`.
4. For **Invysta** tests, set the Chrome policy once (see [Invysta desktop + web E2E setup](#3-invysta-desktop--web-e2e-setup)) so the “Open InvystaCA?” dialog is allowed; the test then clicks **Open** via the Root session.
5. In tests, use **`winAppDriver`**, **`winAppFormPage`**, and **`rootDriver`** (for the popup). See `tests/desktop/invysta.spec.js` and [Invysta E2E setup](#3-invysta-desktop--web-e2e-setup).

If WinAppDriver is not running or `DESKTOP_APP_PATH` is not set, tests that depend on `winAppDriver` will skip.

### Other options for native Windows

- **Appium** with **Appium Windows Driver** (which uses WinAppDriver under the hood) is an alternative; this framework uses a direct WinAppDriver + selenium-webdriver connection so you can keep a single test runner (Playwright) and still automate the desktop app.

---

## 13. Common Mistakes & Fixes

### ❌ Mistake 1: Using `.spec.ts` instead of `.spec.js`

**Error Message**: `Error: No tests found.`

**Problem**: You're using the TypeScript file extension (`.ts`) but all files are JavaScript (`.js`)

**Wrong Command**:
```powershell
npx playwright test tests/smoke/login.spec.ts --project firefox
```

**✅ Correct Command**:
```powershell
# Use .js extension (NOT .ts)
npx playwright test tests/smoke/login.spec.js --project=firefox
```

### ❌ Mistake 2: Running from Wrong Directory

**Error Message**: `Error: No tests found.` or `Could not read package.json`

**Problem**: You're in the parent directory instead of the project directory

**✅ Fix**:
```powershell
# Always navigate to project directory first
cd <project-directory>

# Then run your commands
npm test
```

### ❌ Mistake 3: Wrong Project Name Format

**Error Message**: `Project(s) "firefox" not found`

**Problem**: Using space instead of equals sign

**Wrong**:
```powershell
npx playwright test --project firefox
```

**✅ Correct**:
```powershell
# Use equals sign
npx playwright test --project=firefox
```

### Quick Checklist

Before running tests, verify:

- [ ] You're in the project directory
- [ ] Using `.spec.js` extension (NOT `.spec.ts`)
- [ ] Using `--project=firefox` (with equals sign)
- [ ] `.env` file exists in project root

---

## 14. Troubleshooting

### Common Issues and Solutions

#### Issue: Tests fail with "Cannot find module"

**Solution**: Run `npm install` to ensure all dependencies are installed.

#### Issue: Browsers not found

**Solution**: Run `npx playwright install` to download browsers.

#### Issue: Environment variables not loading

**Solution**: 
1. Ensure `.env` file exists in project root
2. Check that variable names match exactly (case-sensitive)
3. Restart your terminal/IDE after creating `.env`

#### Issue: Database tests skip automatically

**Solution**: This is expected if database credentials are not configured. Either:
- Add database configuration to `.env` file, or
- Tests will automatically skip if database is not configured

#### Issue: "Credentials not defined" error

**Solution**: 
1. Check `.env` file has the required credentials
2. Ensure `TEST_ENV` matches your environment prefix (LOCAL_, STAGING_, PROD_)
3. Verify credential keys follow the pattern: `{ENV}_{KEY}_USERNAME` and `{ENV}_{KEY}_PASSWORD`

#### Issue: Tests timeout

**Solution**: 
1. Increase timeout in `playwright.config.js`
2. Check network connectivity
3. Verify base URL is correct in `.env`

#### Issue: Import errors in test files

**Solution**: 
1. Ensure you're using `require()` not `import`
2. Check file paths are correct (relative to test file)
3. Verify all files use `.js` extension (not `.ts`)

#### Issue: Log file attachment errors

**Solution**: This has been fixed in the framework. If you still see errors:
1. Ensure `logs/` directory exists
2. Check file permissions
3. The framework now handles this gracefully

#### Issue: Desktop/Invysta tests skip or "WinAppDriver not available"

**Solution**:
1. Install WinAppDriver and **start it as Administrator**: `& "C:\Program Files (x86)\Windows Application Driver\WinAppDriver.exe"`
2. Set `DESKTOP_APP_PATH` in `.env` to your Invysta (or desktop) app `.exe` path
3. Leave the WinAppDriver window open while tests run

#### Issue: "Open InvystaCA?" popup blocks the test

**Solution**: Set the Chrome policy so the protocol is allowed. Run **as Administrator**: `.\scripts\set-chrome-invysta-policy.ps1`, then close all Chrome windows and run the tests again. The test also auto-clicks "Open" via WinAppDriver Root session when the popup appears.

### Getting Help

1. Check Playwright documentation: https://playwright.dev
2. Review test logs in `logs/` directory
3. Check HTML report for detailed error information
4. Run tests with `--debug` flag for step-by-step execution

### Verify Your Setup

```powershell
# 1. Check current directory
pwd
# Should show your project directory

# 2. Check file exists
Test-Path tests\smoke\login.spec.js
# Should return: True

# 3. List available projects
npx playwright test --list
# Should show: chromium, firefox, webkit, Mobile Chrome

# 4. Check Node version
node --version
# Should show v18.x or higher

# 5. Check npm version
npm --version
# Should show 9.x or higher
```

---

## Quick Start Checklist

- [ ] Node.js ≥ 18 installed
- [ ] Navigated to project directory
- [ ] Ran `npm install`
- [ ] Ran `npx playwright install`
- [ ] Created `.env` file
- [ ] Configured `LOCAL_BASE_URL` in `.env`
- [ ] Configured credentials in `.env`
- [ ] Ran `npm test` to verify setup

**For Invysta desktop tests only:**

- [ ] WinAppDriver installed; started as Admin: `& "C:\Program Files (x86)\Windows Application Driver\WinAppDriver.exe"`
- [ ] `DESKTOP_APP_PATH` in `.env` points to Invysta `.exe`
- [ ] Chrome policy set once (run as Admin): `.\scripts\set-chrome-invysta-policy.ps1` (then close Chrome)
- [ ] Run: `npx playwright test tests/desktop/invysta.spec.js`

---

## Next Steps

1. **Update URLs**: Replace example URLs in `.env` with your application URLs
2. **Update Credentials**: Add valid test user credentials
3. **Customize Page Objects**: Modify existing page objects or create new ones
4. **Write Tests**: Start writing tests in the appropriate test folders
5. **Run Tests**: Execute tests and review reports

---

## Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Faker.js Documentation](https://fakerjs.dev)
- [Pino Logger Documentation](https://getpino.io)

---

**Happy Testing! 🚀**

For questions or issues, please refer to the troubleshooting section or check the Playwright documentation.
=======
# Desktopapp
>>>>>>> 3a539d69ee2dd8946ed7f0389cd9c9f9aa12e1d2
