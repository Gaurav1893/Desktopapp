const path = require('path');
const dotenv = require('dotenv');
const { stagingConfig } = require('./staging.env');
const { prodConfig } = require('./prod.env');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const localConfig = {
  name: 'local',
  baseURL: process.env.LOCAL_BASE_URL || 'https://the-internet.herokuapp.com', // default base URL 
  apiBaseURL: process.env.LOCAL_API_BASE_URL || 'https://jsonplaceholder.typicode.com', // default API base URL
  apiHeaders: {
    'Content-Type': 'application/json', // default API headers
  },
  // Desktop (Electron) app - optional; set for desktop/integration tests
  desktop: process.env.DESKTOP_APP_PATH || process.env.ELECTRON_EXECUTABLE_PATH
    ? {
        executablePath: process.env.DESKTOP_APP_PATH || process.env.ELECTRON_EXECUTABLE_PATH,
        args: process.env.DESKTOP_APP_ARGS ? process.env.DESKTOP_APP_ARGS.split(',') : (process.env.ELECTRON_ARGS ? process.env.ELECTRON_ARGS.split(',') : ['main.js']),
        cwd: process.env.DESKTOP_APP_CWD || process.env.ELECTRON_CWD || undefined,
        timeout: process.env.DESKTOP_LAUNCH_TIMEOUT ? Number(process.env.DESKTOP_LAUNCH_TIMEOUT) : 60_000,
        winAppDriverUrl: process.env.WINAPPDRIVER_URL || 'http://127.0.0.1:4723',
      }
    : undefined,
  database: process.env.LOCAL_DB_SERVER // default database server
    ? {
        server: process.env.LOCAL_DB_SERVER,
        database: process.env.LOCAL_DB_NAME || '',
        user: process.env.LOCAL_DB_USER || '',
        password: process.env.LOCAL_DB_PASSWORD || '',
        options: {
          encrypt: process.env.LOCAL_DB_ENCRYPT === 'true',
          trustServerCertificate: process.env.LOCAL_DB_TRUST_CERT === 'true',
          port: process.env.LOCAL_DB_PORT ? Number(process.env.LOCAL_DB_PORT) : undefined,
        },
      }
    : undefined,
};

const loadEnvironmentConfig = (
  envName = process.env.TEST_ENV,
) => {
  switch ((envName || '').toLowerCase()) {
    case 'staging':
      return stagingConfig;
    case 'prod':
    case 'production':
      return prodConfig;
    default:
      return localConfig;
  }
};

module.exports = { loadEnvironmentConfig };

