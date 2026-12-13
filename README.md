# AI System Design & Architecture Field Guide

An offline-first, interactive **AI System Design & Architecture (HLD & LLD)** reference built for college graduates, interview prep, and production distributed-AI architects. Runs directly in any modern browser over `file://` with zero build steps or external dependencies.

---

## Quick Start

1. Open [index.html](index.html) directly in Chrome, Safari, Edge, or Firefox (double-click or drag into a browser tab — `file://` safe, no server required).
2. Or serve locally if preferred:
   ```sh
   python3 -m http.server 8080
   ```
3. Press `/` or `Cmd/Ctrl + K` anywhere in the app to focus global cross-guide search.

---

## Curriculum & Features

- **Left-Side Multi-Page Navigation (`8` groups, `49` child routes):** Hash-routed workspace (`#/overview`, `#/primer/*`, `#/hld/*`, `#/lld/*`, `#/labs/*`, `#/cases/*`, `#/quiz/*`, `#/glossary/*`, `#/search`) with breadcrumbs and sequential Previous/Next page pagination.
- **Part 0 — Start Here Primer (`4` subpages):** Web-to-AI mental models, Prompting vs. RAG vs. Fine-Tuning vs. Distillation comparisons, a 4-week study roadmap, and a 45-minute AI system design interview blueprint.
- **Part 1 — AI High-Level Design (`8` modules, `HLD-01` to `HLD-08`):**
  1. `HLD-01`: Inference Mechanics, GPU Physics & Latency Budgets
  2. `HLD-02`: Model Routing, LLM Gateways & Multi-Tenant Governance
  3. `HLD-03`: RAG, Hybrid Search & Vector Indexing Architecture
  4. `HLD-04`: Context Engineering, Memory Tiers & Caching Hierarchies
  5. `HLD-05`: Safety, Guardrails, Prompt-Injection Defense & Continuous Evals
  6. `HLD-06`: Training, Data Curation, Distributed Parallelism & Post-Training
  7. `HLD-07`: Classic & Predictive ML Systems, Feature Stores & Continuous Training
  8. `HLD-08`: Heavy Real-Time Enterprise Distributed AI Systems
- **Part 2 — AI Low-Level Design (`3` modules, `LLD-01` to `LLD-03`):**
  1. `LLD-01`: Agent Loops, Strict Tool Contracts & Execution Circuit Breakers
  2. `LLD-02`: Run State Machines, Streaming Backpressure & Concurrency
  3. `LLD-03`: AI Observability, Distributed Tracing & FinOps Cost Controls
- **Interactive Engineering Labs (`2` tools):**
  - **Capacity, GPU VRAM & Token-Cost Estimator (`#/labs/estimator`):** Models peak RPS, token throughput, Little's Law active KV-cache VRAM, H100 fleet sizing, HNSW/IVF-PQ vector RAM, and monthly API vs. self-hosted GPU spend across presets.
  - **Architecture & Chaos Failure Sandbox (`#/labs/sandbox`):** Hop-by-hop animated RAG + Agent request flow with fault injection (VRAM thrash, retrieval drift, prompt injection/tool loop, provider outage, hot tenant budget spike).
- **17 Real-World Case Studies (`CASE 01` – `CASE 17`):** Dedicated blueprint pages covering Conversational AI, Enterprise RAG, Coding Agents, Customer Support Agents, Multi-Tenant LLM Gateways, Real-Time Voice AI, Multimodal Extraction, Semantic Search, Guardrails/PII Vault, Eval/Red-Team Harness, Deep Research Orchestrator, PR Review Agent, Observability/FinOps, Multi-LoRA Serving, Edge/Hybrid AI, Diffusion Media, and a 50k RPS Multi-Region Copilot.
- **29 Interactive SVG Architecture Diagrams:** Custom 25-icon vector library (`diagrams.js`) with clickable components, orthogonal rounded-corner arrows, node role/rationale inspectors, and plain-English graduate walkthroughs.
- **Practice Quizzes (`17`) & Technical Glossary (`113` terms):** Filterable by topic/category, featuring full acronym expansions, CS analogies, step-by-step explanations, and inline clickable term popups throughout the guide.
- **Material Design 3 Theme & Local Persistence:** Pure CSS Material 3 (`Technical Teal / Slate` seed) supporting Light & Dark themes, Reduced Motion toggle, auto-saved per-module/per-case study notes, completion tracking, and JSON export under `localStorage` key `ai_system_design_field_guide_v1`.

---

## Project Structure

| File | Responsibility |
| :--- | :--- |
| [index.html](index.html) | Multi-page application shell, M3 navigation drawer, workspace views, and term explainer dialog |
| [styles.css](styles.css) | Pure CSS Material Design 3 tokens (Light/Dark), typography scale, diagram & interactive lab styling |
| [app.js](app.js) | Hash router, sidebar tree renderer, orthogonal SVG diagram router, Estimator, Chaos Sandbox, search, and `localStorage` state |
| [data-foundations.js](data-foundations.js) | Primer data, `8` HLD modules, `3` LLD modules, sizing benchmarks, and `17` practice quizzes |
| [data-cases.js](data-cases.js) | Complete HLD/LLD specifications, sizing math, schemas, contracts, trade-offs, and failure runbooks for all `17` case studies |
| [glossary.js](glossary.js) | `113` technical terms with acronym expansions, analogies, step-by-step mechanics, and clickable aliases |
| [diagrams.js](diagrams.js) | `25` vector architecture icons, `17` case study diagrams, and `11` HLD/LLD module diagrams |
