import { readdirSync, readFileSync, statSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

export function getRootDir(importMetaUrl) {
  return join(dirname(fileURLToPath(importMetaUrl)), '..');
}

export function readText(rootDir, relativePath) {
  return readFileSync(join(rootDir, relativePath), 'utf8');
}

export function walkFiles(rootDir, options = {}) {
  const skipDirs = options.skipDirs ?? new Set(['.git', 'node_modules']);
  const skipFiles = options.skipFiles ?? new Set();
  const results = [];

  function walk(currentDir) {
    for (const entry of readdirSync(currentDir, { withFileTypes: true })) {
      const fullPath = join(currentDir, entry.name);
      const relativePath = fullPath.slice(rootDir.length + 1).replace(/\\/g, '/');

      if (entry.isDirectory()) {
        if (skipDirs.has(entry.name)) continue;
        walk(fullPath);
        continue;
      }

      if (skipFiles.has(relativePath)) continue;
      results.push(relativePath);
    }
  }

  walk(rootDir);
  return results;
}

export function grepFiles(rootDir, relativePaths, pattern) {
  const matches = [];
  const regex = pattern instanceof RegExp ? pattern : new RegExp(pattern);

  for (const relativePath of relativePaths) {
    const content = readText(rootDir, relativePath);
    if (regex.test(content)) {
      matches.push(relativePath);
    }
  }

  return matches;
}

export function fileExists(rootDir, relativePath) {
  try {
    return statSync(join(rootDir, relativePath)).isFile();
  } catch {
    return false;
  }
}

export function dirExists(rootDir, relativePath) {
  try {
    return statSync(join(rootDir, relativePath)).isDirectory();
  } catch {
    return false;
  }
}
