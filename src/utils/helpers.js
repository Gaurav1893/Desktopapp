const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');
const XLSX = require('xlsx');

const dataRoot = path.join(process.cwd(), 'test-data');

const ensureFileExists = (filePath) => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Data file not found: ${filePath}`);
  }
};

const resolveDataPath = (relativePath) =>
  path.isAbsolute(relativePath) ? relativePath : path.join(dataRoot, relativePath);

const readJson = (relativePath) => {
  const fullPath = resolveDataPath(relativePath);
  ensureFileExists(fullPath);
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
};

const readText = (relativePath) => {
  const fullPath = resolveDataPath(relativePath);
  ensureFileExists(fullPath);
  return fs.readFileSync(fullPath, 'utf-8');
};

const readCsv = (relativePath) => {
  const fullPath = resolveDataPath(relativePath);
  ensureFileExists(fullPath);
  const buffer = fs.readFileSync(fullPath);
  return parse(buffer, { columns: true, skip_empty_lines: true });
};

const readExcel = (relativePath) => {
  const fullPath = resolveDataPath(relativePath);
  ensureFileExists(fullPath);
  const workbook = XLSX.readFile(fullPath);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(worksheet, { defval: '' });
};

const readDataFile = (relativePath) => {
  const ext = path.extname(relativePath).toLowerCase();
  switch (ext) {
    case '.json':
      return readJson(relativePath);
    case '.txt':
    case '.md':
      return readText(relativePath);
    case '.csv':
      return readCsv(relativePath);
    case '.xlsx':
    case '.xls':
      return readExcel(relativePath);
    default:
      throw new Error(`Unsupported data file type: ${ext}`);
  }
};

const getCredentials = (key) => {
  const normalized = key.toUpperCase();
  const envName = (process.env.TEST_ENV ?? 'local').toUpperCase();

  const aliasMap = {
    LOCAL: ['LOCAL', ''],
    STAGING: ['STAGING', 'STAGE', ''],
    STAGE: ['STAGE', 'STAGING', ''],
    PROD: ['PROD', 'PRODUCTION', ''],
    PRODUCTION: ['PRODUCTION', 'PROD', ''],
  };

  const prefixes = aliasMap[envName] ?? [envName, ''];

  const findValue = (suffix) => {
    for (const prefix of prefixes) {
      const keyName = prefix ? `${prefix}_${normalized}_${suffix}` : `${normalized}_${suffix}`;
      const value = process.env[keyName];
      if (value) return value;
    }
    return undefined;
  };

  const username = findValue('USERNAME');
  const password = findValue('PASSWORD');

  if (!username || !password) {
    throw new Error(
      `Credentials for "${normalized}" are not defined for environment "${envName}".`,
    );
  }

  return { username, password };
};

const resolveLocator = (page, target) =>
  typeof target === 'string' ? page.locator(target) : target;

const targetName = (target) =>
  typeof target === 'string' ? target : 'locator';

const click = async (
  page,
  target,
  logger,
  message,
) => {
  await resolveLocator(page, target).click();
  logger?.info?.(message ?? `Clicked ${targetName(target)}`);
};

const fill = async (
  page,
  target,
  value,
  logger,
  message,
) => {
  await resolveLocator(page, target).fill(value);
  logger?.info?.(`Filled ${targetName(target)} with "${value}"`);
};

const typeText = async (
  page,
  target,
  value,
  logger,
  message,
) => {
  await resolveLocator(page, target).type(value);
  logger?.info?.(message ?? `Typed into ${targetName(target)}: "${value}"`);
};

const getText = async (
  page,
  target,
  logger,
) => {
  const text = await resolveLocator(page, target).innerText();
  logger?.info?.(`Read text from ${targetName(target)}: "${text}"`);
  return text;
};

const isVisible = async (
  page,
  target,
  logger,
) => {
  const visible = await resolveLocator(page, target).isVisible();
  logger?.info?.(`Visibility of ${targetName(target)}: ${visible}`);
  return visible;
};

module.exports = {
  dataRoot,
  resolveDataPath,
  readJson,
  readText,
  readCsv,
  readExcel,
  readDataFile,
  getCredentials,
  click,
  fill,
  typeText,
  getText,
  isVisible,
};

