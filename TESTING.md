# Testing and release acceptance

> Reviewed 2026-12-14 (KST). Runtime baseline: `e73743d414a34961f42341a27caee9be1bb71136`. This documentation-only consolidation does not change the deployed application.

## Automated checks

```sh
npm run check
npm run build
```

Build runs checks before static generation. The project uses Node assertions in scripts/check.mjs. Current checks cover unique IDs, required product data, 20/19/1 counts, excluded projects, canonical HTTPS destinations and no public source repository CTAs, 12 curated demos/marks, six cinema worlds and four phases, product filtering and shared renderer, consistent showcase/catalog metadata, six ecosystem pillars, Opportunity card/link structure, required film file bytes/ftyp/Git SHA-1, native controls/autoplay/loop/muted/playsinline, distinct themes, future film fallback and independent mock player behavior. Syntax checks cover relevant runtime modules. Mock player tests verify no cross-player pause and reduced-motion initialization; they are not real media playback tests.

## Current evidence

| Check | Status |
| --- | --- |
| Three MP4 Git blobs, byte counts and required flag | Verified from repository tree and registry |
| Staging build dpl_GfEaeb4UyWdjgZWjjbFMsPvxHc4g | READY, prior observed automated checks passed |
| Production build dpl_8CgSaRxdB6da9NC99U1v3Q4t5tPi | READY, prior observed automated checks passed |
| Production alias and Git revision | Verified against Vercel metadata |
| Browser visual and functional acceptance | Open; independent live-page retrieval previously timed out |
| Lighthouse/Core Web Vitals / bandwidth | Not measured |
| Independent security/accessibility audit | Not performed |
| Linked product end-to-end execution | Not established by homepage checks |
| Documentation consolidation | Repository inspection and docs-only diff/link verification; no runtime changes |

## Browser checklist (planned acceptance, not completed)

Serve dist locally or use verified staging. Test current Chrome/Edge, Firefox and Safari if available; representative desktop 1440px, laptop 1280px, tablet 1024/768px and phone 375/390px. Record browser, viewport, exact revision, screenshot and pass/fail/blocked.

- [ ] Homepage navigation, skip link, section anchors, mobile menu, keyboard focus and dialog closing/return focus.
- [ ] Hero artwork, text readability, no clipping/horizontal overflow; journey skip and scroll behavior.
- [ ] 3D demo carousel arrow, drag/swipe, keyboard, selected position and no accidental launch on drag.
- [ ] All 12 public demo links, canonical SPYDR chooser and AgentVerse landing; distinguish access restrictions from broken URLs.
- [ ] Product films: three columns at >=1200px with all assets; 2 at 761–1199px, 1 at <=760px; readable labels and CTA. Check older-browser fallback if relevant.
- [ ] All three native players start together under normal autoplay conditions, loop independently, muted; verify actual currentTime advances on all three, seek one without pausing others, pause one and confirm it remains paused, loop boundary, fullscreen enter/exit on supported devices, native fallback.
- [ ] Reduced motion at initial load and when changed while playing; document behavior when preference is removed. Global decorative pause behavior is currently separate from film control; record rather than misreport.
- [ ] Additional test film fixtures render with identical shared playback defaults and separate identity, 4+ wrap behavior, missing optional omitted, missing required/incorrect hash rejected. Do not publish test assets.
- [ ] Opportunity details, six ecosystem pillar buttons, all six cinema missions run/step/reset, manual controls and no real external actions.
- [ ] Catalog search/category/public-only filtering, reset and empty state, 19 core / one venture, all 20 generated detail routes and sitemap.
- [ ] Playground memory calculator, redaction and routing; inputs remain local.
- [ ] Journal bundled fallback and validated refresh, article dialog and studio draft/export (no anonymous publishing).
- [ ] Contact prepares a draft only; do not actually send test mail. Privacy/Terms and external links work.
- [ ] Check network/console errors, HTTP status/range responses for MP4s, security headers, accessibility contrast, focus order, reduced motion and actual performance with three concurrent videos. Measure rather than guess.

## Acceptance policy

All automated checks must pass for runtime release. Manual tests should be run for affected surfaces wherever possible; report blocked cases explicitly. Do not label untested behavior as verified. Browser autoplay and fullscreen depend on browser policy and system preferences. Documentation-only changes require content, relative-link, file scope and unchanged-runtime verification, not a misleading rerun of historical runtime tests.
