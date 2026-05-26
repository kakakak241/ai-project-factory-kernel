#!/usr/bin/env node

import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { getRootDir } from './lib/fs-utils.mjs';

const rootDir = getRootDir(import.meta.url);
const request = process.argv.slice(2).join(' ').trim();

if (!request) {
  console.error('Usage: npm run create-project -- "I want to build ..."');
  process.exit(1);
}

const slug =
  request
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60) || 'request';

const outDir = join(rootDir, '.factory-requests');
mkdirSync(outDir, { recursive: true });

const file = join(outDir, `${slug}.md`);
const content = `# Project Request

${request}

## Required next step for AI

Read AGENTS.md, FACTORY.md, and prompts/start-project.md. Execute the v7 factory workflow:
classify tier → clarification → access check → live discovery → planning → stopping criteria → release-candidate implementation → validation → final reports.
`;

writeFileSync(file, content, 'utf8');

console.log(`Project request saved to ${file.replace(/\\/g, '/')}`);
console.log('Give this file plus prompts/start-project.md to your AI coding environment.');
