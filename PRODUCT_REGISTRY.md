# Product and film registry

> Reviewed 2026-12-14 (KST). Runtime baseline: `e73743d414a34961f42341a27caee9be1bb71136`. This documentation-only consolidation does not change the deployed application.

The following catalog is generated from the reviewed canonical `content/products.json` and `content/films.json`. Update these sources and dependent metadata first when the owner approves a product change; then refresh this document. Public links are entry points, not claims of uptime, anonymous access or production execution.

## Core portfolio (19)

### 01 — AI CHINGU

- ID: `chingu` · Agents & automation · **Interactive preview**
- Product detail: [AI CHINGU](https://falvorn-ai-homepage.vercel.app/products/chingu)
- Public experience: https://falvorn-chingu.vercel.app
- Your AI friend that gets things done.
- A local-first, model-agnostic AI companion and workforce platform. Six specialized CHINGU experiences help turn personal and professional goals into transparent, bounded workflows with human approval.
- Documented capabilities: Six specialist CHINGU experiences; Local-first Ollama-compatible agent runtime; Visible task and tool execution history; Human approval for changes.
- Boundary: The public interactive demo processes sample workflows in your browser; it does not run hosted LLM inference or take external actions. The independently runnable Python backend supports local Ollama and SQLite. Enterprise SSO, multi-tenant SaaS and external integrations are not available.

### 02 — SPYDR CEO

- ID: `spydr` · Agents & automation · **Public experience preview**
- Product detail: [SPYDR CEO](https://falvorn-ai-homepage.vercel.app/products/spydr)
- Public experience: https://falvorn-spydr-ceo.vercel.app/
- One goal. An accountable workforce.
- An AI CEO command center for strategic goals, specialist task delegation, human approvals and reviewable deliverables.
- Documented capabilities: Strategic goal planning and specialist coordination; Human-reviewed approvals and task workflows; Model-backed deliverables in configured workspaces; Workspace activity and execution history.
- Boundary: The SPYDR entry page offers a Simulation Showcase and a Real Product Workspace. The simulation uses pre-built scenarios; workspace execution, permissions and quotas depend on configuration, and some workflows require sign-in. Production reliability and live fallback testing remain in progress.

### 03 — AgentVerse

- ID: `agentverse` · Agents & automation · **Public beta**
- Product detail: [AgentVerse](https://falvorn-ai-homepage.vercel.app/products/agentverse)
- Public experience: https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/
- Build your digital workforce.
- Create digital employees for research, engineering, data analysis and support. Add knowledge, assign tasks, and carry your workspace with you.
- Documented capabilities: Custom digital employees; Browser-local knowledge; Portable agent records; Optional local MCP bridge.
- Boundary: AI availability is subject to shared free quotas. Knowledge is stored in your browser.

### 04 — NEXUS-100

- ID: `nexus` · Agents & automation · **Developer console**
- Product detail: [NEXUS-100](https://falvorn-ai-homepage.vercel.app/products/nexus)
- Public experience: https://hossain0707.github.io/NEXUS-100-Multi-Orchestrator-Agent-OS/
- Specialists. Coordinated.
- A governed orchestration layer with 10 domain orchestrators and 100 capability-scoped specialists. Make task routing, model allocation, and permissions explicit.
- Documented capabilities: 100 specialist registry; Adaptive model routing; Read-only public MCP; Governance controls.
- Boundary: Architecture console. Public integrations do not perform external write actions.

### 05 — AutoRAG Router

- ID: `autorag` · AI infrastructure · **Interactive retrieval lab**
- Product detail: [AutoRAG Router](https://falvorn-ai-homepage.vercel.app/products/autorag)
- Public experience: https://autorag-router-demo.vercel.app/
- The right context. Every task.
- An explainable retrieval workbench that matches a question to a retrieval strategy and exposes the evidence behind the result.
- Documented capabilities: Task-aware routing; Hybrid & graph retrieval; Evidence traces; Interactive routing lab.
- Boundary: Public lab runs actual browser-side routing over sample documents; no cloud model or hosted Python backend.

### 06 — PhishGuard

- ID: `phishguard` · Security & intelligence · **Academic prototype**
- Product detail: [PhishGuard](https://falvorn-ai-homepage.vercel.app/products/phishguard)
- Public experience: https://phishgurd.vercel.app/
- Understand the warning signs.
- A browser extension and companion site that explain URL and page-structure risk signals, with private on-device assessment history.
- Documented capabilities: Explainable risk factors; Chrome, Edge & Firefox; Local assessment history; Report exports.
- Boundary: Heuristic assessments are not safety guarantees. False positives and negatives are possible.

### 07 — TableSight AI

- ID: `tablesight` · Applied intelligence · **Engineering prototype**
- Product detail: [TableSight AI](https://falvorn-ai-homepage.vercel.app/products/tablesight)
- Public experience: https://tablesight-ai-restaurant.vercel.app/
- See the floor. Understand the service.
- A privacy-aware restaurant monitoring prototype with an interactive digital twin, table-state controls and optional camera-based presence detection.
- Documented capabilities: Interactive restaurant digital twin; Simulated occupancy and table controls; Opt-in camera presence detection.
- Boundary: The public preview is simulated by default. Optional camera detection estimates presence in calibrated zones; it does not verify eating or cleaning and is not a validated production monitoring system.

### 08 — Universal Fashion Size

- ID: `fashion` · Applied intelligence · **Functional public preview**
- Product detail: [Universal Fashion Size](https://falvorn-ai-homepage.vercel.app/products/fashion)
- Public experience: https://universal-fasion-size.vercel.app/#live-demo
- One body. Every brand. Your fit.
- A fitting studio that combines customer-reviewed measurements with explainable garment-size recommendations and experimental photo guidance.
- Documented capabilities: Measurement-based size recommendations; Guided photo assessment; Encrypted browser-local measurement storage.
- Boundary: Photo-derived measurements are experimental and approximate. The sample garment catalog is fictional; the application is not a validated body scanner or fully integrated merchant service.

### 09 — Falvorn Global Admissions

- ID: `admissions` · Applied intelligence · **Research pilot**
- Product detail: [Falvorn Global Admissions](https://falvorn-ai-homepage.vercel.app/products/admissions)
- Public experience: https://global-admissions-ai.vercel.app/
- Your future. Beyond borders.
- A Korea-first education discovery workspace with university lead filters, a session shortlist and local document preparation.
- Documented capabilities: University lead discovery; Session shortlist and document preparation; Official university links.
- Boundary: The pilot uses a small lead catalog. Document content is not extracted or uploaded; AI assessment, verified eligibility, scholarship matching, authentication and persistent storage are not enabled.

### 10 — Falvorn WorldOps

- ID: `worldops` · Agents & automation · **Interactive simulation**
- Product detail: [Falvorn WorldOps](https://falvorn-ai-homepage.vercel.app/products/worldops)
- Public experience: https://falvorn-worldops-showcase.vercel.app/
- Explore governed agent worlds.
- Explore a multi-agent world through animated scenarios, agent activity, and run, step and reset controls.
- Documented capabilities: Animated multi-agent scenarios; Run, step and reset controls; Illustrative event feed.
- Boundary: The public standalone showcase uses simulated data and does not run backend inference. The separate engine is a controlled engineering pilot, not a production-certified multi-tenant service.

### 11 — Falvorn Social Copilot

- ID: `social` · Agents & automation · **Browser sandbox**
- Product detail: [Falvorn Social Copilot](https://falvorn-ai-homepage.vercel.app/products/social)
- Public experience: https://falvorn-social-copilot.vercel.app/
- Your brand. In motion.
- A creative workflow studio for exploring social content drafts, review and approval before simulated scheduling.
- Documented capabilities: Editable example content drafts; Human approval workflow; Simulated scheduling handoff.
- Boundary: The public website is browser-local and does not call an AI model or publish to social accounts. Real AI drafting uses the separate ChatGPT plugin; actual publishing depends on authorized third-party integrations and explicit approval.

### 12 — BatteryGuard AI

- ID: `batteryguard` · Applied intelligence · **Interactive simulation**
- Product detail: [BatteryGuard AI](https://falvorn-ai-homepage.vercel.app/products/batteryguard)
- Public experience: https://raw.githack.com/hossain0707/ai-battery-safety-demo/77249ecf149ab6835813d403a2cfbb711e27185f/index.html
- Predict. Prevent. Protect.
- Explore explainable battery risk signals, incident timelines and digital-twin views for telecom and data-center operations.
- Documented capabilities: Multi-sensor risk factors; Fleet prioritization; Incident story mode; Digital twin experience.
- Boundary: Simulated advisory demo. Not a certified battery-management or emergency-protection system.

### 13 — Falvorn Agent

- ID: `falvorn` · Agents & automation · **Experimental v0.2**
- Product detail: [Falvorn Agent](https://falvorn-ai-homepage.vercel.app/products/falvorn)
- Local/illustrative preview key: `falvorn` (not a hosted backend)
- Give the web a goal.
- A self-hostable web execution foundation. Inspect pages, extract content, and guide bounded browser tasks through one developer API.
- Documented capabilities: Model-guided navigation; Persistent run history; Playwright browser sessions; REST, Python SDK & MCP.
- Boundary: Local runtime required for autonomous browsing. The homepage demo illustrates the workflow.

### 14 — SparkCert

- ID: `sparkcert` · Private AI · **Developer preview**
- Product detail: [SparkCert](https://falvorn-ai-homepage.vercel.app/products/sparkcert)
- Local/illustrative preview key: `sparkcert` (not a hosted backend)
- Readiness, backed by evidence.
- Inspect SSH-managed Linux systems, evaluate existing local models, and export traceable readiness reports from your workstation.
- Documented capabilities: SSH inspection; Local model checks; Evidence exports; Cross-platform desktop.
- Boundary: An independent readiness workbench, not an accredited or NVIDIA-approved certification.

### 15 — SparkTwin

- ID: `sparktwin` · Private AI · **Desktop preview**
- Product detail: [SparkTwin](https://falvorn-ai-homepage.vercel.app/products/sparktwin)
- Local/illustrative preview key: `memory` (not a hosted backend)
- Know before you deploy.
- Explore model memory budgets, precision, context and concurrency before committing valuable GPU time to a private AI deployment.
- Documented capabilities: Transparent memory estimates; Scenario comparison; Benchmark calibration; Planning reports.
- Boundary: Planning estimates are not measured performance or hardware deployment guarantees.

### 16 — SparkPrivacy

- ID: `sparkprivacy` · Private AI · **Developer preview**
- Product detail: [SparkPrivacy](https://falvorn-ai-homepage.vercel.app/products/sparkprivacy)
- Local/illustrative preview key: `privacy` (not a hosted backend)
- Private AI. Protected by design.
- A local-first data protection workbench with pattern detection, block/redact/monitor policies, and a gateway for private text-chat workflows.
- Documented capabilities: Sensitive text detection; Policy-based redaction; Local gateway; Metadata-only reporting.
- Boundary: Pattern detection can miss sensitive information. The interactive example is a simplified browser-side demonstration.

### 17 — ARES Studio

- ID: `ares` · Security & intelligence · **Engineering preview**
- Product detail: [ARES Studio](https://falvorn-ai-homepage.vercel.app/products/ares)
- Local/illustrative preview key: `ares` (not a hosted backend)
- Turn binaries into insight.
- A local-first workspace for authorized static binary inspection, strings, optional disassembly, and local AI-assisted analysis notes.
- Documented capabilities: PE, ELF & Mach-O overview; Strings exploration; Optional Ghidra & Ollama; Reproducible reports.
- Boundary: Static analysis workflow preview. This website does not accept or execute binaries.

### 18 — PiKey AI

- ID: `pikey` · Private AI · **Hardware project**
- Product detail: [PiKey AI](https://falvorn-ai-homepage.vercel.app/products/pikey)
- Local/illustrative preview key: `pikey` (not a hosted backend)
- Your AI. Your physical key.
- A hardware-authenticated local AI concept using a Raspberry Pi USB key, cryptographic identity verification and a locally running model.
- Documented capabilities: Physical presence control; Cryptographic attestation; Local model runtime; Hardware-key identity.
- Boundary: Interactive hardware workflow illustration. A compatible physical device and local software are required.

### 19 — Spark Recovery

- ID: `recovery` · AI infrastructure · **Community preview**
- Product detail: [Spark Recovery](https://falvorn-ai-homepage.vercel.app/products/recovery)
- Local/illustrative preview key: `recovery` (not a hosted backend)
- A diagnostic-first recovery path.
- An independent Ethernet recovery toolkit for selected DGX Spark OEM systems, with explicit preparation, verification and recovery consent steps.
- Documented capabilities: Model-specific media profiles; Ethernet recovery preparation; Read-only diagnostics; Explicit recovery consents.
- Boundary: Independent utility. Hardware qualification varies by model; recovery is never performed from this website.

## Other Ventures (1)

**Multi-Agent Intelligence** — ID `multiagent`, Architecture demo. [Product detail](https://falvorn-ai-homepage.vercel.app/products/multiagent) · [Public demo](https://hossain0707.github.io/Autonomous-Multi-Agent-Intelligence-System/). An orchestration foundation for specialized agents, explicit tool permissions, scheduled tasks, persistent events and human-controlled automation.

Capabilities: 10 specialist roles; Tool allow-lists; Approval queue foundation; Persistent event history. Boundary: The public demo visualizes architecture; the executable backend is separately hosted or run locally.
Chotpot and CBDs Business Suite remain excluded from the homepage. No deletion from their independent repositories or deployments is implied.

## Curated 12 public experiences

| Order | Product | Destination | Maturity |
| --- | --- | --- | --- |
| 1 | AI CHINGU | https://falvorn-chingu.vercel.app | Interactive preview |
| 2 | SPYDR CEO | https://falvorn-spydr-ceo.vercel.app/ | Public experience preview |
| 3 | AgentVerse | https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/ | Public beta |
| 4 | NEXUS-100 | https://hossain0707.github.io/NEXUS-100-Multi-Orchestrator-Agent-OS/ | Developer console |
| 5 | AutoRAG Router | https://autorag-router-demo.vercel.app/ | Interactive retrieval lab |
| 6 | PhishGuard | https://phishgurd.vercel.app/ | Academic prototype |
| 7 | TableSight AI | https://tablesight-ai-restaurant.vercel.app/ | Engineering prototype |
| 8 | Universal Fashion Size | https://universal-fasion-size.vercel.app/#live-demo | Functional public preview |
| 9 | Falvorn Global Admissions | https://global-admissions-ai.vercel.app/ | Research pilot |
| 10 | Falvorn WorldOps | https://falvorn-worldops-showcase.vercel.app/ | Interactive simulation |
| 11 | Falvorn Social Copilot | https://falvorn-social-copilot.vercel.app/ | Browser sandbox |
| 12 | BatteryGuard AI | https://raw.githack.com/hossain0707/ai-battery-safety-demo/77249ecf149ab6835813d403a2cfbb711e27185f/index.html | Interactive simulation |

## Six technology pillars

AI CHINGU, SPYDR CEO, AgentVerse, NEXUS-100, AutoRAG Router and Spark Suite. Spark Suite groups SparkCert, SparkTwin and SparkPrivacy; it is not a separately hosted seventh product. The conceptual map does not imply integrated execution.

## Approved product films

| Film | Duration | Asset | Bytes | Git blob SHA-1 | Palette |
| --- | --- | --- | --- | --- | --- |
| AI CHINGU | 02:41 | `assets/AI_CHINGU_Complete_Product_Film.mp4` | 9,027,859 | `93f63172694843b0c14f36fa679e9912c87a0065` | emerald |
| SPYDR CEO | 03:45 | `assets/SPYDR_CEO_Enterprise_Product_Film.mp4` | 10,262,289 | `7212f7d935004dccc380a84eebfa2003d6917101` | indigo |
| AgentVerse | 03:36 | `assets/AgentVerse_Complete_Product_and_Marketplace_Film.mp4` | 11,787,020 | `2cbdadc2af318529a7f8913fd73a66fac968dc22` | orchid |

All are required in content/films.json. Total bytes: 31,077,168. Video names are exact, not interchangeable with earlier drafts. Keep silent original motion graphics and independent continuous playback. All product-specific film descriptions are illustrative; public app boundaries remain distinct.

- **AI CHINGU:** Intelligence that works with you. Everyday assistance, six specialist profiles, practical workflows and local AI architecture. Illustrative product walkthrough. CTA: https://falvorn-chingu.vercel.app
- **SPYDR CEO:** One intelligence. An entire AI workforce. Business missions, dynamic specialist delegation, agent consultation, quality review and future communications. Current capabilities and under-development vision. CTA: https://falvorn-spydr-ceo.vercel.app/
- **AgentVerse:** Create. Teach. Work. Grow. Create digital employees, teach knowledge, review work and explore the career, rental and marketplace vision. Working public beta · Illustrative commercial roadmap. CTA: https://agentverse-digital-workforce-os.n-h-munna55.workers.dev/

### AgentVerse commercial vision

The film and animated concept distinguish working public beta from future academy, licensing, rental, purchases, resale and eligible trainer rewards. Creation charges and example allocations are proposed, not active pricing. The illustrative $10,000 example uses 76% owner/seller, 15% platform and 9% eligible trainers; the separate local demo-credit backend uses a 10% platform fee and up to 5% eligible trainer pool. No payment processor or real settlement is established by the homepage. Do not silently merge these policies.

### SPYDR and CHINGU boundaries

SPYDR simulation and model-backed private workspace are separate experiences; dynamic delegation and other reviewed source capabilities do not establish authenticated production execution or live fallback acceptance. CHINGU public browser preview does not call a hosted model; separately configured local runtime exists. Do not imply automatic handoff or shared runtime.
