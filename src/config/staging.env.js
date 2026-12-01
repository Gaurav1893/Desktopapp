const stagingConfig = {
  name: 'staging',
  baseURL: process.env.STAGING_BASE_URL || 'https://staging.example.com',
  apiBaseURL: process.env.STAGING_API_BASE_URL || 'https://api.staging.example.com',
  apiHeaders: {
    'Content-Type': 'application/json',
    'x-api-key': process.env.STAGING_API_KEY || 'staging-key',
  },
  desktop: process.env.DESKTOP_APP_PATH || process.env.ELECTRON_EXECUTABLE_PATH
    ? {
        executablePath: process.env.DESKTOP_APP_PATH || process.env.ELECTRON_EXECUTABLE_PATH,
        args: process.env.DESKTOP_APP_ARGS ? process.env.DESKTOP_APP_ARGS.split(',') : (process.env.ELECTRON_ARGS ? process.env.ELECTRON_ARGS.split(',') : ['main.js']),
        cwd: process.env.DESKTOP_APP_CWD || process.env.ELECTRON_CWD || undefined,
        timeout: process.env.DESKTOP_LAUNCH_TIMEOUT ? Number(process.env.DESKTOP_LAUNCH_TIMEOUT) : 60_000,
        winAppDriverUrl: process.env.WINAPPDRIVER_URL || 'http://127.0.0.1:4723',
      }
    : undefined,
  database: process.env.STAGING_DB_SERVER
    ? {
        server: process.env.STAGING_DB_SERVER,
        database: process.env.STAGING_DB_NAME || '',
        user: process.env.STAGING_DB_USER || '',
        password: process.env.STAGING_DB_PASSWORD || '',
        options: {
          encrypt: true,
          trustServerCertificate: process.env.STAGING_DB_TRUST_CERT === 'true',
          port: process.env.STAGING_DB_PORT ? Number(process.env.STAGING_DB_PORT) : undefined,
        },
      }
    : undefined,
};

module.exports = { stagingConfig };

