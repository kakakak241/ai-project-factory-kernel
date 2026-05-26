# Policy: Design

## Design standard

Generated interfaces must be intentional, accessible, responsive, and product-specific. Avoid generic templates and random decorative elements.

## Required design outputs

- Design direction.
- Design principles.
- Component inventory.
- Color, typography, spacing, radius, shadow, motion tokens.
- Responsive strategy.
- Accessibility safeguards.
- Empty / loading / error states.
- High-end website art direction when relevant.

## High-end website requirements

- Define art direction before implementation.
- Use references and explain how patterns are adapted (no blind copying).
- Avoid random 3D spheres, generic blobs, arbitrary particles, unmotivated shader noise.
- Define motion principles, performance budget, asset pipeline, mobile fallback.
- Prefer progressive enhancement.

## Rules

- Define art direction before visual implementation.
- Do not copy proprietary designs.
- Use design tokens for spacing, typography, radius, colors, motion.
- Avoid random decorative 3D/motion.
- Respect reduced-motion preferences.

## Visual QA requirement

Design quality must be verified visually. See `policies/visual-qa.md` and `protocols/visual-qa.md`.

Browser preview, screenshots, or Playwright are always available — use them.

Do not accept frontend/design work based only on source code, linting, or build success.
