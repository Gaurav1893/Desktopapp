/**
 * Desktop (Electron) app locators.
 * Customize selectors to match your desktop app's form elements.
 * Use Playwright locators: role, text, CSS, etc. (same as web).
 */
module.exports = {
  // Example form fields - replace with your app's selectors
  username: '#username, [data-testid="username"], input[name="username"]',
  password: '#password, [data-testid="password"], input[name="password"]',
  submit: 'button[type="submit"], button:has-text("Sign in"), [data-testid="submit"]',
  // Add more as needed:
  // firstName: '#firstName',
  // lastName: '#lastName',
  // saveButton: 'button:has-text("Save")',
};
