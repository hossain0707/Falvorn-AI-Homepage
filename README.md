# Falvorn AI company website

Public company homepage for Falvorn AI, owned by Md Najmul Hossain. Built with semantic HTML, CSS, and browser JavaScript. No dependencies or paid model calls are required.

## Development

Requires Node.js 20 or newer.

```sh
npm run check
npm run build
```

Vercel runs `npm run build` and serves `dist`. The `main` branch is the source of truth. The first Vercel production deployment was uploaded directly because the Vercel GitHub integration is not installed for this repository. Connect that integration to enable automatic code deployments. Until then, code changes require a new direct deployment.

## Products and journal

- `content/products.json` contains the reviewed product catalog and public product/demo destinations. Product cards open product details rather than repository links.
- `content/posts.json` contains news and engineering articles. Article bodies are paragraph arrays, rendered as text rather than executable HTML.
- The contributor studio provides a browser-only draft editor and JSON export. Publishing uses GitHub authentication and repository permissions: authorized collaborators edit `content/posts.json`, review, and commit or merge. The homepage reads published journal JSON from the public GitHub main branch (subject to CDN caching), falling back to the bundled copy when unavailable. Code/layout changes still require a deployment. There is no client-side admin password or unauthenticated write endpoint.
- Give publishing access only to intended contributors through GitHub repository settings. Enable branch protection/review rules if desired. Public fork pull requests are proposals, not publication rights.

## Interactive experiences

The memory calculator computes raw model weight size. Privacy redaction and task routing are simplified local pattern demonstrations. Product workflow walkthroughs are explicitly illustrative. External applications operate independently. Desktop software and browser-agent backends are not deployed by this homepage.

## Contact and privacy

The contact form opens an email draft; it does not send messages or store submissions. No analytics, tracking cookies, or external fonts are installed. Hosting providers may process request metadata. Contact: najmul.eee1996@gmail.com.

## Ownership

Copyright © 2026 Md Najmul Hossain. All rights reserved. Original site code, copy, branding, and supplied imagery are proprietary. Third-party products and trademarks retain their owners' rights. Independent projects are not represented as endorsed by NVIDIA or other vendors.


## Cinematic edition — 2026-10-29

- Locally drawn ocean wave canvas, four scroll-linked product chapters, seven visual motifs with product-specific accents, and animated product dialogs.
- No animation library, third-party font, video download or model API. Static product cards and article summaries are prerendered into the build for first-load resilience and indexing.
- Motion can be paused with a persistent browser preference. System reduced-motion settings disable animation and replace the long sticky presentation with selectable scenes. Mobile uses selectable scenes without the long scroll section.
- Canvas resolution is capped at 1.5 device pixel ratio, approximately 25 fps, with fewer lines on mobile. Canvas rendering stops offscreen and when the document is hidden. Product animations run only near the viewport. All CSS animation pauses when the page is hidden.
- Existing contact email-draft flow, journal permissions, and product maturity labels remain. This is a marketing-site release, not a production certification of the listed product backends.

### Release verification

Run `npm run check`, `node --check app.js`, `node --check motion.js`, and `npm run build`. Verify chapter selection, scroll transitions, pause/resume, filtered product artwork, dialogs, and playground controls in the browser. A private QA iframe can inspect the mobile layout without shipping a QA route.

### Investor presentation edition

The homepage includes a charcoal and mint visual identity, a falcon hero, three connected product frontiers, and a dedicated investor/strategic partner section. Founder contact links prepare an email; they do not submit a form or claim a booked meeting. Investment copy describes current work and discussion topics without inventing funding, customers, revenue, or commercial readiness.

Validation: desktop and 375px-content-width browser previews, mobile navigation, product filtering/details, motion controls, content checks, and static production build. Existing product maturity labels remain visible. This presentation update does not change the operational readiness of linked products.

## CHINGU (친구) — 2026-11-26

The [CHINGU](https://github.com/hossain0707/Falvorn-CHINGU) project is included in the homepage product catalog, the 3D product selector, and the animated product artwork. Its static product detail page is generated automatically at `/products/chingu`. The detail panel and the standalone page link to the [interactive CHINGU preview](https://falvorn-chingu.vercel.app) and separately to the source repository.

The interactive preview is **browser-local**, not hosted LLM inference; the independently runnable backend requires an explicitly configured local Ollama or compatible model. The new catalog entry does not change the maturity claims of other products.

Verification: run `npm run check` and `npm run build`, then confirm the CHINGU card, accessible detail panel, interactive demo link, optional source link, mobile presentation, and `dist/products/chingu.html`.

## Other Ventures — 2026-11-28

The homepage preserves **all 17 projects** but places **Multi-Agent Intelligence**, **Chotpot**, and **CBDs Business Suite** in a distinct **Other Ventures** navigation destination (`/#ventures`). The core Products catalog and 3D product explorer display the remaining 14 projects. Nothing was deleted from GitHub and the original product detail pages remain reachable.

The separate portfolio is maintained by the `section: "ventures"` field on those three entries in `content/products.json`. The static builder prerenders both product grids, and client-side filtering remains scoped to the core catalog. The shared card styling, motion system and detail overlay apply to both sections.

`npm run build` runs `npm run check` first. In CI / Vercel, verify the new section, desktop/mobile navigation, all three cards and detail routes, while preserving the original product demos and maturity disclaimers. CBDs does not have a verified standalone public download; the website preserves its existing local-workflow preview only.

### Other Ventures editorial redesign — 2026-11-28

The section now uses a restrained editorial list instead of reusing the dense flagship product-card visuals. It retains all three ventures, current status labels, direct detail-page links and the accessible on-page detail overlay. The layout has responsive mobile stacking, keyboard focus outlines, reduced-motion support, subtle hover behavior and fewer decorative effects. Both client-side rendering and static build prerendering use the same structure.

Run `npm run build` (includes the catalog checks) and inspect `/#ventures` at desktop/tablet/mobile sizes. No product was renamed, deleted, or reclassified.

## Public portfolio update — 2026-12-13

The public catalog contains 15 projects (14 core, one Other Ventures entry: Multi-Agent Intelligence). Chotpot and CBDs Business Suite are excluded from the homepage only. Their independent source repositories and deployments are untouched. Product source repository buttons are removed from public product dialogs and static detail pages; public application and demo URLs (including GitHub Pages websites) are retained. SPYDR points to its documented hosted workspace at https://falvorn-spydr-ceo.vercel.app/workspace.html. Hosted model execution and anonymous access are not established by deployment readiness alone. The editorial publishing workflow is unchanged.

## Curated public demo universe — 2026-12-13

The “Explore another dimension” section now displays twelve approved public experiences, in the following order: AI CHINGU, SPYDR CEO, AgentVerse, NEXUS-100, AutoRAG Router, PhishGuard, TableSight AI, Universal Fashion Size, Falvorn Global Admissions, Falvorn WorldOps, Falvorn Social Copilot, BatteryGuard AI. Each card has an original, purpose-specific SVG showcase mark and a direct HTTPS demo link. Status labels distinguish workspaces, public apps, engineering previews, research pilots and simulations. These marks are homepage visual identities rather than a claim to reproduce pre-existing official product logos.

The carousel is curated separately in `content/showcase.json`; the existing fifteen-entry regular catalog remains intact, except the corrected AI CHINGU display name. Five additional deployed experiences appear only in this showcase. Chotpot and CBDs remain excluded. No product source-repository links were added. The public GitHub Pages developer console is a demo, not a source link. Build prerenders the cards, and browser enhancement adds arrow controls, keyboard navigation, swipe/drag, reduced-motion support and prevention of accidental navigation after dragging. Run `npm run build` to check approved order, catalog consistency, direct URLs and unique local SVG assets. Deployment readiness does not guarantee anonymous access or successful end-to-end model execution.

### SPYDR experience chooser — 2026-12-13

Both the featured carousel and regular SPYDR product links now open https://falvorn-spydr-ceo.vercel.app/ instead of bypassing the landing page. The existing SPYDR site offers Simulation Showcase and Real Product Workspace. The homepage labels the action Choose experience. The other eleven showcase entries, artwork, carousel controls and catalog counts are unchanged. The chooser options are documented in the SPYDR production source; anonymous end-to-end interaction is not verified by the build alone.

### AgentVerse entry link — 2026-12-13

The public AgentVerse product dialog, standalone product page, curated carousel and any homepage shortcut now link to https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/ instead of directly entering the workspace. All other product URLs, logos and catalog entries remain unchanged.

## Six intelligence dimensions — 2026-12-13

Rebuilt the existing Intelligence takes shape section as six distinct vector environments with four-step, deterministic browser-local example missions: Agentic, Autonomous Workforce, Private, Knowledge, Real-World and Trusted Intelligence. Includes run/pause/resume/replay, next, reset, status and progress, direct links resolved from the current catalog/showcase, sticky desktop scroll selection and compact-device tabs. Automatic playback stops when offscreen, hidden, globally paused or reduced-motion is requested; manual stepping remains available. The first illustration and links are prerendered. No external model calls, real approvals, sensors, or fabricated live telemetry. Original SVG scene artwork is implemented in cinema-art.mjs and scene data in content/cinema-scenes.mjs. Existing carousel, product counts and URLs remain unchanged. Build checks validate scene order, stage coverage, linked destinations, module syntax and state boundaries. Real browser/device acceptance is separate from build validation.

## Product directory refresh — 2026-12-13

Replaced the repeated animated product cards in the Product Family section with a consistent, responsive brand-led directory. All 14 existing core products retain their order, detailed pages, categories, maturity labels and existing destinations. Seven existing showcase marks are reused; seven original SVG marks complete the set. Short editorial summaries are derived from current product descriptions and the first two documented capabilities are displayed. Direct public demo links, preview/detail actions, search, category filtering, a public-demo-only filter and live result counts are included. The 12-item featured showcase remains separate, with a navigation shortcut; no excluded project was restored and no source repository link was added. Static and client rendering share catalog-ui.mjs. npm run build validates directory identities, links, filtering and syntax. Browser/device visual acceptance remains separate from build checks.

## Unified product portfolio — 2026-12-13

The Product Family now includes all twelve already-featured public experiences plus the seven existing local/research previews (19 core products, one separate venture; 20 total). Added full catalog descriptions, detail pages and filters for TableSight AI, Universal Fashion Size, Falvorn Global Admissions, Falvorn WorldOps and Falvorn Social Copilot, using their documented preview boundaries. No original projects or demo URLs removed. Public experiences follow the existing showcase order, then local/research products. Product records now carry canonical logos, accent colors, disciplines and summaries; the carousel resolves its cards from those records and validates its metadata snapshot for equality. Shared action labels distinguish simulations, sandboxes, pilots and actual public apps. Product detail pages and dialogs reuse the same vector marks. Automated checks ensure all twelve featured demos are present, linked consistently and counted accurately. No GitHub source links added to product surfaces; Chotpot and CBDs remain excluded. Browser visual acceptance remains separate from build checks.

## Flagship ecosystem — 2026-12-13

Replaced only the existing #featured flagship section with the Falvorn Intelligence Ecosystem: six selectable technology pillars (AI CHINGU, SPYDR CEO, AgentVerse, NEXUS-100, AutoRAG Router, and Spark Suite). Existing product logos and canonical public links are reused; Spark Suite is a grouping of three local previews, not a new hosted product. The visual core uses an original abstract bird mark, animated conceptual connections, keyboard selection and a responsive mobile grid. The map explicitly does not imply integrated runtime or live telemetry. Motion controls and reduced-motion preferences are respected. All other index sections are byte-for-byte preserved; CSS and JS additions are scoped to #featured. Build checks and README updated; no product metadata, showcase, cinema, navigation or global behavior changes.

## Opportunity section — 2026-12-13

Replaced only the original three-column Opportunity section with the approved four-card editorial concept: Empower, Transform, Protect and Connect. The illustration assets are cropped from the generated and approved concept mockup, compressed to four local WebP images (approximately 292px wide), with HTML text, product chips and native expandable panels rather than a flat screenshot. All product destinations use existing catalog links; Spark Suite remains a grouping of three tools, with its chip linking to SparkPrivacy and its expanded panel linking all three. Layout adapts to four, two and one columns and respects reduced-motion and the global pause setting. Source HTML outside this section is byte-for-byte unchanged; CSS additions are scoped to #opportunity. Product metadata, showcase, ecosystem, cinema and navigation remain unchanged. Automated checks validate the image file headers and card/link structure, but visual acceptance requires separate browser testing.

## AI CHINGU product film — 2026-12-13

The Opportunity section uses the approved 161.4167-second AI CHINGU film uploaded by the owner (9,027,859 bytes, Git blob 93f63172694843b0c14f36fa679e9912c87a0065). The file is served from the existing assets directory with native responsive video controls, inline playback, metadata preload and no automatic playback. The four strategic themes and product links remain as compact dark supporting panels; the light theme and static illustrations are no longer displayed there. All HTML outside #opportunity remains unchanged, and no other product or video was modified. The build verifies the original video bytes against the approved Git hash. The film is an illustrative product walkthrough, not a live recording.

## Product film gallery — 2026-12-13

The existing Opportunity film area is replaced by a responsive two-column gallery (one column on mobile), independently playable films, a dedicated top-right fullscreen button on supported browsers, native controls, and canonical product links. Starting with AI CHINGU and the approved SPYDR CEO Enterprise Product Film (225.083 seconds, 10,262,289 bytes, Git blob 7212f7d935004dccc380a84eebfa2003d6917101). SPYDR is rendered only after the exact owner-uploaded MP4 exists at assets/SPYDR_CEO_Enterprise_Product_Film.mp4; missing optional assets are omitted at build, mismatched bytes fail validation. No autoplay; starting one film pauses the other. Future films can be added via content/films.json. No changes outside the Opportunity section except scoped CSS, module, build, checks and documentation. Native fullscreen availability depends on browser support.

### Gallery asset verification — 2026-12-13

Owner uploaded the approved SPYDR CEO film. Its Git blob SHA and byte count match the approved metadata. Both current films are now required build assets; a missing or mismatched file fails validation instead of silently dropping an approved film. Future optional films can still be configured independently. No changes to other homepage sections.

### Continuous product films and distinct identities — 2026-12-13

Replaces the earlier mutually exclusive playback rule. All gallery films, including future additions, render with native autoplay, loop, muted, playsinline and independent controls. There is no cross-player pause or scroll-based interruption, and user pauses are not forcibly resumed. Device reduced-motion preference disables automatic playback; browser power-saving/autoplay restrictions may still apply. AI CHINGU has a dark emerald/mint treatment; SPYDR CEO has a deep indigo/cyan/violet treatment. Future films can specify a tone in content/films.json (emerald, indigo, amber, ocean, rose, orchid), or inherit a palette entry by position. Both approved MP4 hashes remain unchanged. Checks cover three independent mock players, future rendering, themes and accessibility. Other homepage sections remain unchanged.

### AgentVerse product and marketplace film — 2026-12-14 KST

Registers the owner-approved 216-second AgentVerse film (11,787,020 bytes, Git blob 2cbdadc2af318529a7f8913fd73a66fac968dc22) at assets/AgentVerse_Complete_Product_and_Marketplace_Film.mp4. The film illustrates the working public beta and future academy, licensing, rental and commercial marketplace vision; financial examples are not active payments or promised returns. The orchid/violet card has turquoise accents and inherits independent muted autoplay, continuous looping, playback controls and fullscreen from the existing gallery. With at least three verified assets, the wide-screen grid uses three columns; two on medium screens and one on phones. Until the owner uploads the exact approved bytes, the optional third film is omitted from builds to avoid a broken player; existing films remain required and unchanged. After upload, mark AgentVerse required and verify staging before production release. No other homepage sections are changed.

### AgentVerse release asset verification — 2026-12-14 KST

Owner uploaded the approved AgentVerse MP4; the Git blob SHA and byte count match the reviewed film. All three approved films are now required assets, and the build rejects missing or mismatched bytes. The same independent muted autoplay, loop and fullscreen controls apply to all films. Existing product films and other homepage sections are unchanged.
