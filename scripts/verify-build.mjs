import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const REQUIRED_ASSETS = ['index.html', 'js/rider.js', 'css/styles.css', 'server.js'];

export function verifyBuildAssets(rootDir = process.cwd()) {
  const missing = REQUIRED_ASSETS.filter((file) => !fs.existsSync(path.join(rootDir, file)));
  if (missing.length > 0) {
    throw new Error(`Missing required asset(s): ${missing.join(', ')}`);
  }
  return REQUIRED_ASSETS.slice();
}

const isMainModule =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMainModule) {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  verifyBuildAssets(rootDir);
  console.log('Build check passed: rider static bundle ready.');
}
