# Protocol: Visual QA with AI Eyes

Frontend and design work must be checked visually, not only through code inspection. Browser access is always available — use it.

## Workflow

```txt
Render page/screen
→ capture screenshot (browser preview, Playwright, or Figma MCP)
→ inspect visually
→ compare against project design criteria
→ list issues
→ patch UI
→ capture again
→ stop only when visual exit criteria are met
```

## When to run visual review

After:

1. First working UI render.
2. Main responsive layout implementation.
3. Design system application.
4. Animation implementation.
5. Mobile layout pass.
6. Final release-readiness pass.

## Viewports (minimum)

- mobile: 375px width
- tablet: 768px (if relevant)
- desktop: 1440px

For complex apps also inspect: long content state · empty state · error state · loading state · authenticated state · unauthenticated state · admin/moderator state if relevant.

## What to inspect

### Layout
visual hierarchy · spacing rhythm · alignment · information density · consistency · empty states · overflow · responsiveness.

### Design quality
typography · color harmony · contrast · component polish · brand fit · icon consistency · premium feel when requested · no template-looking output when premium asked.

### Interaction
hover · focus · loading · modal/dialog behavior · navigation clarity · animation smoothness · reduced-motion behavior.

### Accessibility
text contrast · visible focus · keyboard flow · aria labels · semantic landmarks · touch target sizes.

### Conversion / product
primary CTA visibility · key user path clarity · trust signals · no distracting animation · no unclear empty screens.

## Required artifacts (in generated project)

```txt
docs/VISUAL_QA_REPORT.md
docs/screenshots/
```

`VISUAL_QA_REPORT.md` includes: screenshot paths · visual issues found · fixes made · remaining limitations · final visual readiness verdict.

## Premium UI

If the user asks for premium / $50k / high-end / agency-grade / Awwwards-level: create stricter visual criteria **before** implementation:

art direction · motion principles · typography direction · visual references · layout standards · animation budget · performance budget · mobile fallback strategy.

## Stop rule

Frontend/design cannot be marked complete without visual QA evidence in `docs/VISUAL_QA_REPORT.md`. Passing lint/build is insufficient.
