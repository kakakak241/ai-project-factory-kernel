# Protocol: Access and Tool Check

Before generation, identify what is available and what is missing.

## Check categories

Filesystem write · Shell/terminal · Package manager · Git · GitHub access and permissions · Browser/search (always available) · MCP client support · Installed MCP servers · Deployment account access · Database access · API keys · Design tools and assets.

## Ask only for blocking items

Do not ask for optional keys before they are needed.

- GitHub token — only if user wants repo creation, PR automation, or private repo search.
- Stripe key — only if real payments in current scope.
- Telegram bot token — only for production initData validation; local scaffolding uses placeholders.
- Vercel token — only for automated deployment, not for generating deploy docs.

## Fallback when access is missing

- Use local files instead of GitHub.
- Generate ZIP instead of repository.
- Use mock providers instead of paid APIs.
- Generate manual deployment instructions instead of automated deploy.
- Use static assets/placeholders instead of design-tool integrations.
- Mark every limitation in `GENERATION_REPORT.md`.
