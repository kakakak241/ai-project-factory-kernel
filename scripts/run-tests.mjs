#!/usr/bin/env node

import { spawnSync } from 'child_process';

console.log('Kernel self-checks');

run('node', ['scripts/doctor.mjs']);
run('node', ['scripts/run-security-checks.mjs']);

console.log('Kernel self-checks passed');

function run(command, args) {
  const result = spawnSync(command, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
