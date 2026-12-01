const pino = require('pino');
const path = require('path');
const fs = require('fs');

const logsDir = path.join(process.cwd(), 'logs');

// Ensure logs directory exists
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

const safeName = (value) =>
  value.replace(/[^\w-]+/g, '_').slice(0, 80);

const createTestLogger = (testInfo) => {
  const filename = `${safeName(testInfo.title)}-${new Date()
    .toISOString()
    .replace(/[:.]/g, '-')}.log`;
  const filePath = path.join(logsDir, filename);

  const consoleTarget =
    process.env.CI === 'true'
      ? { target: 'pino/file', options: { destination: 1 } }
      : {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:HH:mm:ss.l',
            singleLine: true,
          },
        };

  const fileTarget = {
    target: 'pino/file',
    options: { destination: filePath, mkdir: true },
  };

  const transport = pino.transport({
    targets: [consoleTarget, fileTarget],
  });
  const logger = pino({ level: process.env.LOG_LEVEL || 'info' }, transport);

  return { logger, filePath };
};

module.exports = { createTestLogger };

