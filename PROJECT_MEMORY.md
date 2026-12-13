# Project memory and approved decisions

> Reviewed 2026-12-14 (KST). Runtime baseline: `e73743d414a34961f42341a27caee9be1bb71136`. This documentation-only consolidation does not change the deployed application.

This is the shared project handoff, not a substitute for live source review. Historical context is preserved verbatim in [docs/history/README-2026-12-14.md](docs/history/README-2026-12-14.md); dated implementation history is in CHANGELOG.

## Owner and intent

Falvorn AI is an independent technology initiative founded by Md Najmul Hossain. Build a professional, creative, engineering-led website that communicates the product family without overstating readiness. Approved slogan: “Your curiosity is our algorithm.” Other published brand wording includes “Intelligence without limits.” The public hero currently reads “Step inside intelligence in motion.”

## Approved decisions to preserve

| ID | Decision | State |
| --- | --- | --- |
| M01 | Preserve the falcon with AI/technology styling; distinct artwork rather than generic robot images or repeated identical birds. | Active |
| M02 | Immersive scroll experience and 3D explorer, but maintain accessible navigation and reduced motion. | Active |
| M03 | Independent projects; no invented shared runtime, product handoff or fabricated live activity. | Active |
| M04 | Exclude Chotpot and CBDs Business Suite from homepage; retain Multi-Agent Intelligence as the single separate venture. | Active |
| M05 | Remove public product source links while preserving demo/detail routes. | Active |
| M06 | Canonical 20-record portfolio, 19 core + 1 venture; curated 12-demo order; product-specific marks. | Active |
| M07 | SPYDR entry chooser and AgentVerse main animated landing page are canonical destinations. | Active |
| M08 | Six selectable pillars and six separate four-phase simulated intelligence worlds. | Active |
| M09 | Opportunity: four dark strategic cards, film gallery above them, no display of old static card images. | Active |
| M10 | Preserve approved CHINGU, SPYDR CEO and AgentVerse videos byte-for-byte. | Active |
| M11 | All current and future films play simultaneously, muted and looping independently, with individual controls and fullscreen when supported. | Active; supersedes no-autoplay and exclusive-playback rules |
| M12 | Each film card has distinct branding. CHINGU emerald/mint; SPYDR indigo/cyan; AgentVerse orchid/turquoise. | Active |
| M13 | Three films side by side at wide desktop sizes, two on medium screens, one on mobile; shared metadata and controls for future films. | Active |
| M14 | Preserve unrelated sections during targeted edits; verify and document changes; publish only within authorized scope. | Active |
| M15 | Establish comprehensive repository documentation with a current source of truth and intact historical records. | Active, documentation consolidation |

## Product film context

- **AI CHINGU:** approved 2:41 silent product film, six experiences, everyday and professional workflows, local AI and human review. Browser preview is illustrative rather than hosted LLM execution.
- **SPYDR CEO:** approved 3:45 silent enterprise film. Preserves liked original animations and illustrates business missions, planning/approval, bounded specialist delegation, peer consultation, review/revision, Workforce HQ, reports and model-routing vision. External email and phone workflows are future/simulated. Actual engine deployment/configuration must be checked in its own repo; do not equate source features with live acceptance.
- **AgentVerse:** approved 3:36 silent film. Working v0.4 browser workspace and ten-district animated society, creation, documents, prompt-memory teaching, local retrieval, offline tools and limited cloud AI, feedback, manual portability and local MCP. Future paid creation, career academy, rental, purchase, resale, privacy boundaries and money flow are illustrative. The film uses an example 76% seller / 15% platform / 9% eligible trainers split from the animated concept; the local FastAPI demo has different 10% platform and up-to-5% trainer pool rules. Neither is live commercial pricing or cash settlement. Training feedback does not fine-tune model weights. No official remote ChatGPT MCP integration or accredited degrees are claimed.

Exact approved assets are recorded in PRODUCT_REGISTRY and content/films.json. Do not regenerate or overwrite them unless requested.

## Review outcomes and open decisions

The homepage assessment identified broad portfolio presentation, repeated discovery sections, long sticky scrolling, generic business positioning, weak inquiry conversion, sparse journal and limited real-work evidence. Recommended flagship hierarchy (CHINGU, SPYDR CEO, AgentVerse), customer use cases, architecture center, verified work examples, company/team, investor and pilot-partner development. These recommendations have **not** been approved for implementation merely by approving documentation. Do not turn proposals into product promises.

## Handoff record

- Runtime baseline: e73743d414a34961f42341a27caee9be1bb71136; production dpl_8CgSaRxdB6da9NC99U1v3Q4t5tPi, verified READY with the public alias.
- All three media hashes verified from Git and required by build; staging and production automated checks passed. Real browser visual/playback/fullscreen acceptance and measured performance remain open.
- Documentation consolidation is separate from runtime release. See PROJECT_STATUS for current blockers and ROADMAP for proposed work.

## Maintenance

Add dated decision records after owner-approved changes. Record the source and resulting commit, previous rule if superseded, affected files, validation evidence and remaining uncertainty. Never rewrite historical notes as if a future proposal had been implemented. Keep source-confirmed implementation, reported historical testing and independent current verification separate.
