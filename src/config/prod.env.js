const prodConfig = {
  name: 'prod',
  baseURL: process.env.PROD_BASE_URL || 'https://www.example.com',
  apiBaseURL: process.env.PROD_API_BASE_URL || 'https://api.example.com',
  apiHeaders: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${process.env.PROD_API_TOKEN || ''}`,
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
  database: process.env.PROD_DB_SERVER
    ? {
        server: process.env.PROD_DB_SERVER,
        database: process.env.PROD_DB_NAME || '',
        user: process.env.PROD_DB_USER || '',
        password: process.env.PROD_DB_PASSWORD || '',
        options: {
          encrypt: true,
          trustServerCertificate: process.env.PROD_DB_TRUST_CERT === 'true',
          port: process.env.PROD_DB_PORT ? Number(process.env.PROD_DB_PORT) : undefined,
        },
      }
    : undefined,
};

module.exports = { prodConfig };

