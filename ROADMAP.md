# Homepage development roadmap

> Reviewed 2026-12-14 (KST). Runtime baseline: `e73743d414a34961f42341a27caee9be1bb71136`. This documentation-only consolidation does not change the deployed application.

**Status: proposed, not approved for implementation.** The owner approved the documentation system, not an unrestricted redesign. All proposals preserve the current brand and must be individually scoped, reviewed and tested before publication.

## Objective

Shift from an impressive technology showcase toward a clear, commercially credible AI-company website without losing the falcon, independent product identities or immersive technology experiences.

| Priority | Work package | Acceptance / dependency |
| --- | --- | --- |
| P0 | Browser QA and performance baseline | Test all 3 films, actual desktop/mobile screenshots, fullscreen, manual pause, keyboard navigation, reduced motion, measured load/bandwidth. Record defects before changing behavior. |
| P0 | Clear hero and flagship hierarchy | Propose and approve copy explaining customer value; distinguish AI CHINGU companion, SPYDR executive and AgentVerse digital employees. Preserve falcon. |
| P0 | Customer solutions and pilot-partner positioning | Audience-specific problems, product maturity and honest evaluation CTAs; no invented partnerships or bookings. |
| P1 | Technology and architecture center | Product-specific diagrams, actual capabilities, execution boundaries, models/permissions and measured engineering results where available. Never imply an integrated runtime. |
| P1 | Real-work evidence | Consented, sanitized actual workspace recordings and example deliverables; label illustrative scenes; measure quality/cost/time before claiming metrics. |
| P1 | Company/team and investor presentation | Confirmed roles, photos with permission, vision, commercialization hypotheses and verified progress; no invented funding, legal status or customers. |
| P1 | Contact and lead conversion | Evaluate branded domain/email and secure inquiry service. Obtain owner approval, privacy/retention/spam controls and security test before enabling submission. |
| P1 | Accessibility and video performance | Measure network and decode burden; assess global pause integration, reduced-motion toggles, captions/transcripts and future media optimization while keeping independent looping by default. |
| P2 | Simplify discovery journey | Add grid alternative to 3D explorer, skip links, reduce redundant discovery sections and long scroll if approved. Keep cinematic experience available. |
| P2 | Maintainable design system | Consolidate CSS without appearance regressions; screenshot compare breakpoints and preserve approved artwork. |
| P2 | Journal, changelogs and SEO | Publish verified engineering news via authorized workflow; richer product metadata and structured data; validate generated sitemap and sharing previews. |
| P2 | Privacy-friendly measurement | Only after approval: define minimal event schema and privacy notice, no intrusive tracking; measure customer inquiries and demo interactions. |
| P2 | Release automation | Consider CI/preview gates and real-browser tests. Current manual Git-to-Vercel deployment workflow remains supported. |

## Proposed site information hierarchy

Hero → flagship products → films → customer solutions → technology ecosystem → immersive demo universe → full catalog → real work/research/journal → company/team → partnerships/investors → contact/resources. This is a proposed reordering, not the current DOM. Current section order is listed in DESIGN_SYSTEM.

## Business and product constraints

Do not invent commercial pricing, agent resale rights, payments, approved partners, production security guarantees or official accreditation. AgentVerse paid lifecycle and trainer reward scenarios remain illustrative. External services, custom domains, branded mail and analytics may introduce costs and data processing; obtain separate permission before activation.

## Decision gates

Review a scoped design/copy proposal; confirm owner approval; implement only approved area; verify source and asset invariants; run automated and browser tests; document results; publish if authorized. No deadlines, budget or future implementation commitment has been set by this documentation.
