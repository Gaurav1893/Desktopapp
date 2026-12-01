/** Login page locators (FSI / shared) */
export const loginLocators = {
    username: '#tbxUserName',
    password: '#tbxPassword',
    loginButton: '#btnLogin',
    /** Post-login: welcome text (e.g. "Welcome, username") - partial match */
    welcomeMessage: 'text=Welcome',
    /** Post-login: LOG OUT button - reliable indicator of successful login */
    logOutButton: 'text=LOG OUT',
    /** Post-login: main nav - alternative indicator (DASHBOARD, etc.) */
    mainNavDashboard: 'text=DASHBOARD',
    errorMessage: '#lblErrorMsg',
    successMessage: '.success-message',
    /** FSI: auth code field (visible when MFA required) */
    authCode: '#tbxAuthCode',
    /** FSI: loading overlay during AJAX login */
    loadingDiv: '#loadingDiv',
  };
  
  