# Falvorn design system

> Reviewed 2026-12-14 (KST). Runtime baseline: `e73743d414a34961f42341a27caee9be1bb71136`. This documentation-only consolidation does not change the deployed application.

A descriptive specification of the current implementation, not a newly applied redesign. styles.css remains the runtime authority; multiple historical cascade layers exist.

## Brand direction

Dark cinematic technology environment, original AI falcon imagery, distinctive product-specific artwork, mint/cyan/violet accents, restrained readable typography and purposeful motion. Preserve the approved bird; avoid generic repeated photos and visual noise. Use “Your curiosity is our algorithm.” as approved slogan. Existing hero headline: “Step inside intelligence in motion.” Existing footer tagline: “Intelligence without limits.”

- Main hero uses assets/falvorn-ai-falcon.webp; retained supporting falcon-flight.webp and falcon-portrait.webp.
- Original local SVG marks in assets/logos/; these are homepage product visual identities, not an official third-party endorsement.
- System font stack in existing stylesheet (Arial/Helvetica/sans-serif; Georgia/Times New Roman serif for selected editorial uses). No external webfont dependency. Respect final cascade rather than assuming every old token is active.
- Representative dark base: #080E19 / #0B1119; Opportunity text #EDF3F8, muted #ACBDCA, mint #A6EBD3. Use existing CSS scope, not a global color replacement.

## Current homepage section order

| Order | Section | Preserve |
| --- | --- | --- |
| 01 | Hero | Falcon, ocean/canvas atmosphere, headline, product/playground actions |
| 02 | Journey | Scroll-linked conceptual intelligence layer |
| 03 | #live-demos | 12-card 3D explorer, drag/keyboard/arrows |
| 04 | #opportunity | Three independent product films, four dark strategic themes |
| 05 | #featured | Six selectable technology pillars; conceptual map |
| 06 | #product-cinema | Six local example missions; manual stepping and scroll selection |
| 07 | #products | Searchable 19-core product directory |
| 08 | #ventures | Independent editorial list: Multi-Agent Intelligence |
| 09 | #playground | Three local experiments |
| 10 | #journal | News and engineering article cards |
| 11 | #about | Founder and principles |
| 12 | Research | GlucoSense and AI verification research; research-only |
| 13 | #investors | Founder-led initiative, evaluation and collaboration |
| 14 | FAQ | Free previews, maturity, collaboration and editorial publishing |
| 15 | #contact | Email draft form and contact information |

## Approved film card system

| Product | Tone | Base | Primary accent | Secondary accent | Tint |
| --- | --- | --- | --- | --- | --- |
| AI CHINGU | emerald | #102923 | #A6EBD3 | #54C9A0 | #204D3F |
| SPYDR CEO | indigo | #17233D | #A4DFFF | #B2A0FF | #373764 |
| AgentVerse | orchid (specific override) | #29203E | #D8C3FF | #77E6E2 | #493369 |

Cards use shared .film-tile and .film-screen structure, 16:9 media, dark surfaces, tinted gradients, accent labels/titles/links and 40px top-right fullscreen button on supported browsers. Existing palette options are emerald, indigo, amber, ocean, rose and orchid. A missing/unknown tone falls back by registry position. New films should have a deliberate distinguishable tone; do not reassign existing identities.

Grid: 3 columns when viewport >=1200px and at least three rendered tiles (CSS :has); otherwise 2 columns above 760px, one column at 760px and below. Wide card padding 13px, default 15px, mobile 12px; responsive gaps. Keep equal widths and allow additional rows for more films. Do not change video files to alter card colors.

## Motion and accessibility

Decorative motion is controlled by the existing persisted Pause motion setting and reduced-motion media query. Cinema obeys visibility, document state and motion preferences; manual steps are available. Film playback is independent and not currently linked to global decorative pause. It respects reduced motion at setup/on activation; user pauses are not forcibly resumed. Native browser policies may suppress autoplay. Keep accessible labels, focus outlines, semantic controls, keyboard navigation, contrast and mobile stacking. No flashing or unnecessarily aggressive effects.

## Editing practice

Scope rules to the approved section. Prefer shared tokens/data rather than per-product duplicated markup. Preserve layout at other breakpoints. Compare screenshots before/after changes and run regression checks. Retained historical CSS/assets are not permission to restore obsolete designs. Future design decisions belong in PROJECT_MEMORY and CHANGELOG after approval.
