#!/usr/bin/env node

import { spawnSync } from 'child_process';
import { platform } from 'os';

const commands = ['node', 'npm', 'git', 'docker', 'python', 'python3', 'uv'];

console.log('Validating local environment');
console.log(`Platform: ${platform()}`);

for (const cmd of commands) {
  checkCommand(cmd);
}

console.log('Environment validation complete. Missing tools may be acceptable depending on project tier.');
console.log('MCP install commands must be live-validated before execution. See policies/mcp.md and mcp/*.md.');

function checkCommand(command) {
  const checker = platform() === 'win32' ? 'where' : 'which';
  const result = spawnSync(checker, [command], { encoding: 'utf8', shell: platform() === 'win32' });

  if (result.status === 0) {
    const versionResult = spawnSync(command, ['--version'], {
      encoding: 'utf8',
      shell: true,
    });
    const versionLine = (versionResult.stdout || versionResult.stderr || '').split('\n')[0].trim();
    console.log(`ok: ${command}${versionLine ? ` -> ${versionLine}` : ''}`);
  } else {
    console.log(`missing: ${command}`);
  }
}
