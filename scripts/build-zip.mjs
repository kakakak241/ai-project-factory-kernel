#!/usr/bin/env node

import { spawnSync } from 'child_process';
import { basename, dirname, join } from 'path';
import { platform } from 'os';
import { getRootDir } from './lib/fs-utils.mjs';

const rootDir = getRootDir(import.meta.url);
const parentDir = dirname(rootDir);
const baseName = basename(rootDir);
const zipName = 'ai-project-factory-kernel-v7.zip';
const zipPath = join(parentDir, zipName);

if (platform() === 'win32') {
  const psCommand = `Compress-Archive -Path '${rootDir.replace(/'/g, "''")}' -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force`;
  const result = spawnSync(
    'powershell',
    ['-NoProfile', '-Command', psCommand],
    { stdio: 'inherit' },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
  console.log(`Created ${zipPath}`);
  process.exit(0);
}

const zipResult = spawnSync('zip', ['-qr', zipPath, baseName], {
  cwd: parentDir,
  stdio: 'inherit',
});

if (zipResult.status === 0) {
  console.log(`Created ${zipPath}`);
  process.exit(0);
}

const tarPath = zipPath.replace(/\.zip$/, '.tar.gz');
const tarResult = spawnSync('tar', ['-czf', tarPath, baseName], {
  cwd: parentDir,
  stdio: 'inherit',
});

if (tarResult.status !== 0) {
  console.error('Failed to create archive. Install zip or tar, or run on Windows for Compress-Archive.');
  process.exit(1);
}

console.log(`Created ${tarPath}`);
