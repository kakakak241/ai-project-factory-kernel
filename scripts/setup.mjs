#!/usr/bin/env node

import { chmodSync, readdirSync } from 'fs';
import { join } from 'path';
import { platform } from 'os';
import { getRootDir } from './lib/fs-utils.mjs';

const rootDir = getRootDir(import.meta.url);
const scriptsDir = join(rootDir, 'scripts');

console.log('Setting up AI Project Factory Kernel');

if (platform() !== 'win32') {
  for (const entry of readdirSync(scriptsDir)) {
    if (entry.endsWith('.sh')) {
      try {
        chmodSync(join(scriptsDir, entry), 0o755);
      } catch {
        // Non-fatal on restricted filesystems
      }
    }
  }
}

console.log('Done. Next: npm run doctor && npm run validate-env');
