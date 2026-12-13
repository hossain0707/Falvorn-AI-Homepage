# Falvorn AI — Company Homepage

**Your curiosity is our algorithm.**

Independent AI technology initiative founded by Md Najmul Hossain in Busan, South Korea. The homepage introduces the product portfolio, interactive experiences, engineering research and partnership opportunities. It is a static marketing and demonstration website, not the backend of the products.

**Live site:** [Falvorn AI](https://falvorn-ai-homepage.vercel.app/) · [Product films](https://falvorn-ai-homepage.vercel.app/#opportunity) · [Product directory](https://falvorn-ai-homepage.vercel.app/#products)

> Reviewed 2026-12-14 (KST). Runtime baseline: `e73743d414a34961f42341a27caee9be1bb71136`. This documentation-only consolidation does not change the deployed application.

## Current release

- 20 products and projects: 19 core, one separate venture.
- 12 curated public experiences, six technology pillars, six illustrative intelligence cinema scenes.
- Three approved independent product films: AI CHINGU, SPYDR CEO and AgentVerse. Each plays muted and loops independently, with native controls and a dedicated fullscreen control when supported.
- Four opportunity themes: Empower, Transform, Protect, Connect.
- Live runtime revision: `e73743d414a34961f42341a27caee9be1bb71136`; Vercel production deployment `dpl_8CgSaRxdB6da9NC99U1v3Q4t5tPi`, READY and assigned to the public domain when checked.
- All three approved video assets are required and hash-verified by the build. New assets must be verified before release.

## Quick start

Requires Node.js 20 or later. No application dependencies or paid model calls are required by the homepage.

```sh
npm run check
npm run build
```

Build output: `dist/`. Serve it using a local static HTTP server; do not use file:// for testing module and fetch behavior. For example, if Python is installed:

```sh
python -m http.server 8080 --directory dist
```

Open http://localhost:8080/. See [TESTING.md](TESTING.md) for the browser acceptance checklist.

## Documentation map

| Document | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Required instructions for human and AI contributors |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Runtime structure, data flow and module ownership |
| [PROJECT_MEMORY.md](PROJECT_MEMORY.md) | Approved decisions, history, invariants and handoff protocol |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | Current verified state, known gaps and release identifiers |
| [CHANGELOG.md](CHANGELOG.md) | Chronological implementation and documentation changes |
| [ROADMAP.md](ROADMAP.md) | Prioritized recommendations; not authorization to implement |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) | Visual identity, responsive layout, motion and film rules |
| [PRODUCT_REGISTRY.md](PRODUCT_REGISTRY.md) | Complete catalog, official entry points and maturity boundaries |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Build, asset upload, release, verification and rollback |
| [TESTING.md](TESTING.md) | Automated checks and manual acceptance procedures |
| [Historical README](docs/history/README-2026-12-14.md) | Unmodified prior documentation; superseded statements are historical |

## Sources of truth

- `content/products.json`: canonical product records, maturity labels, features, logos and destinations.
- `content/showcase.json`: curated public demo order and checked metadata.
- `content/films.json`: approved film order, asset paths, sizes, hashes, theme and required status.
- `content/cinema-scenes.mjs`: deterministic local illustrative workflows.
- `content/posts.json`: journal articles. The browser attempts a validated public GitHub refresh and falls back to bundled content. Authorized contributors publish through repository permissions; the contributor studio only prepares drafts and JSON export.
- Runtime source and verified deployed commit take precedence over older documentation. Use [PROJECT_STATUS.md](PROJECT_STATUS.md) for the latest release evidence.

## Boundaries and ownership

The site does not host production LLM execution, paid agent transactions, a visitor account service or a message-submission backend. Contact opens an email draft. Public previews and external applications have independent capabilities and privacy policies. No invented customers, certifications, commercial traction or production guarantees.

Copyright © 2026 Md Najmul Hossain. All rights reserved. See [LICENSE](LICENSE). Third-party marks retain their owners' rights. See [ARCHITECTURE.md](ARCHITECTURE.md) for security and privacy boundaries.
