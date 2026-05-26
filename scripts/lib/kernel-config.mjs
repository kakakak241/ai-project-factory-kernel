export const KERNEL_VERSION = '7';

export const requiredFiles = [
  'README.md',
  'AGENTS.md',
  'FACTORY.md',
  'LICENSE',
  'CONTRIBUTING.md',
  'SECURITY.md',
  '.gitignore',
  'package.json',
  '.clinerules',
  '.cursorrules',
  '.windsurfrules',
];

export const requiredDirs = [
  'policies',
  'protocols',
  'roles',
  'templates',
  'prompts',
  'mcp',
  'configs',
  'tools',
  'references',
  'context',
  'memory',
  'tasks',
  'examples',
  'scripts',
];

export const requiredPolicies = [
  'no-mvp.md',
  'security.md',
  'licensing.md',
  'documentation.md',
  'testing.md',
  'deployment.md',
  'design.md',
  'frontend.md',
  'backend.md',
  'api-keys.md',
  'visual-qa.md',
  'stopping-criteria.md',
  'release-candidate.md',
  'vendor-artifacts.md',
  'mcp.md',
  'context-and-memory.md',
  'source-ranking.md',
  'interim-output.md',
  'no-go.md',
  'tooling.md',
  'discovery.md',
  'global.md',
  'questionnaire.md',
];

export const requiredProtocols = [
  'classify-project.md',
  'access-and-tools.md',
  'discover.md',
  'compose-ai-environment.md',
  'vendor-composition.md',
  'analyze-domain.md',
  'stack-selection.md',
  'synthesize-structure.md',
  'stopping-criteria.md',
  'visual-qa.md',
  'implement.md',
  'documentation.md',
  'release-readiness.md',
  'final-report.md',
  'mcp-selection.md',
];

export const requiredRoles = [
  'README.md',
  'classifier.md',
  'researcher.md',
  'product.md',
  'vendor-curator.md',
  'ai-environment.md',
  'stopping-criteria.md',
  'architect.md',
  'designer.md',
  'frontend.md',
  'backend.md',
  'security.md',
  'qa.md',
  'visual-qa.md',
  'devops.md',
  'performance.md',
  'refactoring.md',
  'documentation.md',
  'release.md',
];

export const forbiddenRootFiles = [
  'FACTORY_RULES.md',
  'FACTORY_WORKFLOW.md',
  'QUALITY_GATES.md',
  'INTERNET_FIRST_DISCOVERY_PROTOCOL.md',
  'RESEARCH_PROTOCOL.md',
  'LIVE_RESEARCH_REQUIREMENT.md',
];

export const forbiddenLegacyDirs = ['agents', 'skills', 'rules'];

export const walkSkipDirs = new Set([
  '.git',
  'node_modules',
  '.factory-requests',
]);

export const secretPatterns = [
  /sk-[A-Za-z0-9_-]{20,}/,
  /ghp_[A-Za-z0-9_]{20,}/,
  /xox[baprs]-/,
];

export const unsafePatterns = [
  /password=/,
  /api_key=real/,
  /hardcoded_secret/,
];
