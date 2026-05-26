#!/usr/bin/env node

import { readFileSync } from 'fs';
import { join } from 'path';
import {
  secretPatterns,
  unsafePatterns,
  walkSkipDirs,
} from './lib/kernel-config.mjs';
import { getRootDir, walkFiles } from './lib/fs-utils.mjs';

const rootDir = getRootDir(import.meta.url);
const skipFiles = new Set([
  'scripts/run-security-checks.sh',
  'scripts/run-security-checks.mjs',
  'scripts/lib/kernel-config.mjs',
]);

console.log('Kernel-level security checks');

const files = walkFiles(rootDir, { skipDirs: walkSkipDirs, skipFiles });
const secretHits = [];
const unsafeHits = [];

for (const relativePath of files) {
  const content = readFileSync(join(rootDir, relativePath), 'utf8');
  const lines = content.split(/\r?\n/);

  lines.forEach((line, index) => {
    for (const pattern of secretPatterns) {
      if (pattern.test(line)) {
        secretHits.push(`${relativePath}:${index + 1}:${line.trim()}`);
      }
    }
    for (const pattern of unsafePatterns) {
      if (pattern.test(line)) {
        unsafeHits.push(`${relativePath}:${index + 1}:${line.trim()}`);
      }
    }
  });
}

if (secretHits.length > 0) {
  console.error('Potential secret-like strings found:');
  for (const hit of secretHits) console.error(hit);
  process.exit(1);
}

console.log('No obvious common secret patterns found.');

if (unsafeHits.length > 0) {
  console.error('Potential unsafe placeholder found:');
  for (const hit of unsafeHits) console.error(hit);
  process.exit(1);
}

console.log('No obvious unsafe hardcoded secret placeholders found.');
