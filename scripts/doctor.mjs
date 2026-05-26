#!/usr/bin/env node

import {
  KERNEL_VERSION,
  forbiddenLegacyDirs,
  forbiddenRootFiles,
  requiredDirs,
  requiredFiles,
  requiredPolicies,
  requiredProtocols,
  requiredRoles,
} from './lib/kernel-config.mjs';
import {
  dirExists,
  fileExists,
  getRootDir,
  grepFiles,
  readText,
} from './lib/fs-utils.mjs';

const rootDir = getRootDir(import.meta.url);
let missing = 0;

function fail(message) {
  console.error(message);
  missing = 1;
}

console.log(`AI Project Factory Kernel v${KERNEL_VERSION} doctor`);
console.log(`Root: ${rootDir}`);

for (const file of requiredFiles) {
  if (!fileExists(rootDir, file)) fail(`missing root file: ${file}`);
}

for (const dir of requiredDirs) {
  if (!dirExists(rootDir, dir)) fail(`missing directory: ${dir}`);
}

for (const policy of requiredPolicies) {
  if (!fileExists(rootDir, joinPath('policies', policy))) fail(`missing policy: policies/${policy}`);
}

for (const protocol of requiredProtocols) {
  if (!fileExists(rootDir, joinPath('protocols', protocol))) {
    fail(`missing protocol: protocols/${protocol}`);
  }
}

for (const role of requiredRoles) {
  if (!fileExists(rootDir, joinPath('roles', role))) fail(`missing role: roles/${role}`);
}

for (const file of forbiddenRootFiles) {
  if (fileExists(rootDir, file)) fail(`legacy file present (should be removed): ${file}`);
}

for (const dir of forbiddenLegacyDirs) {
  if (dirExists(rootDir, dir)) fail(`legacy directory present: ${dir}/`);
}

if (!readText(rootDir, 'AGENTS.md').includes('FACTORY.md')) {
  fail('AGENTS.md must point to FACTORY.md');
}

const tierMatches = grepFiles(rootDir, ['FACTORY.md', 'protocols/classify-project.md'], /complexity tier/i);
if (tierMatches.length === 0) {
  fail('missing complexity tier language in FACTORY.md or classify-project.md');
}

const releaseMatches = grepFiles(
  rootDir,
  ['README.md', 'FACTORY.md', 'policies/no-mvp.md'],
  /release-candidate/i,
);
if (releaseMatches.length === 0) fail('missing release-candidate language in core files');

const browserMatches = grepFiles(
  rootDir,
  ['FACTORY.md', 'policies/discovery.md', 'protocols/discover.md'],
  /browser/i,
);
if (browserMatches.length === 0) fail('missing browser-first discovery language');

const stoppingMatches = grepFiles(
  rootDir,
  ['FACTORY.md', 'policies/stopping-criteria.md', 'protocols/stopping-criteria.md'],
  /STOPPING_CRITERIA/,
);
if (stoppingMatches.length === 0) fail('missing stopping criteria language');

const commentMatches = grepFiles(
  rootDir,
  ['FACTORY.md', 'policies/documentation.md'],
  /CODE_COMMENT_COVERAGE/,
);
if (commentMatches.length === 0) fail('missing code comment coverage language');

const docsMatches = grepFiles(
  rootDir,
  ['FACTORY.md', 'policies/documentation.md'],
  /DOCUMENTATION_MATRIX/,
);
if (docsMatches.length === 0) fail('missing documentation matrix language');

if (missing === 0) {
  console.log(`Kernel v${KERNEL_VERSION} structure: OK`);
  process.exit(0);
}

console.error(`Kernel v${KERNEL_VERSION} structure: incomplete`);
process.exit(1);

function joinPath(...parts) {
  return parts.join('/');
}
