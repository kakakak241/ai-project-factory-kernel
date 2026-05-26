# Policy: Source Ranking

Rank every external source before using it.

## Trust hierarchy

1. Official documentation and official repositories.
2. Standards and specifications.
3. Maintained repositories from reputable organizations.
4. Widely-used open-source examples with clear license and recent maintenance.
5. Specialized directories/registries.
6. Engineering blogs by identifiable authors/companies.
7. Community discussions — for pitfalls only.
8. Social media — for leads only, never final authority.

## Mandatory checks per source

URL · owner/publisher · last update · license (when code/assets/prompts reused) · install command validity · stack compatibility · security implications · whether official, community, or opinion.

## Rejection triggers

source outdated · unclear license · unsafe permissions required · package unmaintained · install command unverifiable · example conflicts with official docs · promotes bad security · irrelevant after clarification.

## Community sources

Useful for: practical pitfalls · performance issues · DX problems · missing docs · real workflow patterns.

Never use community sources alone for: security instructions · install commands · auth/payment implementation · deployment production settings · license decisions.
