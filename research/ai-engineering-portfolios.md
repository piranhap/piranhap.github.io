# Heavy AI Engineering Portfolios — live-demo research (2025–2026)

Scope: personal portfolios/demos proving **AI engineering** (agents, evals, fine-tuning,
inference optimisation, RAG, MCP/tool-use, cost/latency) to employers/clients.
Explicitly excluded: offensive security / pentesting / CTF portfolios.
Method: web search to find candidates, then **direct fetch of each first-party site**
(`web_fetch` / `curl` / GitHub API) on 2026-12-21. Listicles were used only for discovery.
Star counts are GitHub API values fetched 2026-12-21 (`api.github.com/repos/<owner>/<repo>`).

## 1. Simon Willison — simonwillison.net + tools.simonwillison.net

- **Who / role:** Independent developer/writer (ex-Django, Datasette author); the
  reference practitioner for "LLM tooling in public". Blog: https://simonwillison.net/
- **What the fetched pages contain:**
  - Blog nav links Tools/TILs/Newsletter; dense tagged archive (e.g. `llm`, `projects`,
    `anthropic`, `visualization`) — https://simonwillison.net/
  - `tools.simonwillison.net` fetches as: *"Miscellaneous HTML+JavaScript tools built
    mostly with the help of LLMs… an experiment in prompt-driven development"* with
    **Recently added / Recently updated** lists, a `/python/` section, and a colophon
    listing **commit messages and transcripts for every tool**; code in `simonw/tools`
    — https://tools.simonwillison.net/
  - Search results fetched show categories incl. **"LLM playgrounds and debuggers"**
    (e.g. Chrome Prompt Playground on Gemini Nano, Claude token counter, Haiku via
    webcam) and *"198 tools available to search"* — https://tools.simonwillison.net/
  - `llm-prices` tool now redirects to https://www.llm-prices.com/ , fetched as an
    **LLM pricing calculator**: inputs for input/cached/output tokens, cost per 1M
    tokens, total cost, and a sortable **Model prices (per million tokens)** table
    with per-model compare — https://www.llm-prices.com/
  - Colophon fetched via search: *"This page lists 248 tools and their development
    history"* — https://tools.simonwillison.net/colophon
- **How it proves AI engineering:** volume + provenance. Every toy AI tool is live,
  runnable, source-linked, and has a dated colophon entry with prompt/commit
  transcript — i.e. he proves *shipping LLM features fast, in public, with receipts*,
  plus cost awareness (llm-prices calculator/table fed from `simonw/llm-prices`).
  His `llm` CLI repo: `simonw/llm` **12,980 stars**, "Access large language models
  from the command-line" (GitHub API, fetched).
- **Stealable for Daniel:** (a) a tools index with search + "recently added/updated"
  dates; (b) llm-prices-style cost table — Daniel can publish MLX local-run cost
  ($0 marginal, tok/s, RAM) vs API eval cost per 1k tokens for the same eval set;
  (c) colophon/provenance per demo (prompt + commit + transcript) — maps directly to
  linuxir-agent JSONL audit trail.

## 2. Hamel Husain — hamel.dev

- **Who / role:** Applied Evals at OpenAI (fetched bio: *"I currently work on Applied
  Evals at OpenAI. Prior… Airbnb and GitHub… building CodeSearchNet"*); co-teaches
  "AI Evals for Engineers and PMs" (5,000+ students claimed on page) — https://hamel.dev/
- **What the fetched page contains:** Nav: Blog / Notes / OSS / Teaching. Sections:
  *Learn With Me*, dated long-form post table (e.g. "Your AI Product Needs Evals",
  "LLM Evals FAQ", error-analysis posts), newsletter signup, OSS page link.
  No live in-browser demo on the homepage itself — the proof is writing + OSS + course.
  — https://hamel.dev/ , https://hamel.dev/blog/posts/evals/ , https://hamel.dev/blog/posts/evals-faq/
- **How it proves AI engineering:** evals as the discipline. He sells the exact skill
  Daniel's artefacts already demonstrate (held-out eval, error analysis, judge
  calibration) and proves it via cited guides employers assign in interviews.
- **Stealable for Daniel:** a single canonical "my evals method" page (label → align
  judge with precision/recall/κ → harness in CI) with Daniel's piranha-dork
  2.0=15/23 vs 2.1=20/23 table as the worked example; an OSS page that ranks repos
  by stars/activity rather than listing everything.

## 3. Eugene Yan — eugeneyan.com

- **Who / role:** Principal Applied Scientist (Amazon, per fetched third-party
  summaries); fetched homepage: *"bridge the field and the frontier… safe, reliable
  AI systems that scale… share prototypes here"*; every page also served as markdown
  (`.md` suffix / `Accept: text/markdown`) — https://eugeneyan.com/
- **What fetched pages contain:**
  - Writing index with eval/agent/recsys pieces, notably:
    "Product Evals in Three Simple Steps" (label, align LLM-evaluators, run harness),
    "Evaluating the Effectiveness of LLM-Evaluators" (survey of ~two dozen papers:
    direct scoring vs pairwise, correlation vs classification, LLM API vs fine-tuned
    evaluator, latency/cost trade-offs), "Building News Agents … with MCP",
    "Training an LLM-RecSys Hybrid … Semantic IDs", "Patterns for Building
    Cybersecurity Evals" — https://eugeneyan.com/writing/llm-evaluators/ ,
    https://eugeneyan.com/writing/product-evals.md
  - Format itself is a demo: content negotiation to markdown for agents.
- **How it proves AI engineering:** deepest public writing on *evaluating evaluators*,
  agent/MCP workflows, and production trade-offs (accuracy vs ms-latency vs $/call) —
  exactly the FDE/applied-AI interview surface.
- **Stealable for Daniel:** (a) markdown-for-agents mode on his terminal site (cheap,
  on-brand for an MCP author); (b) a "judge calibration" mini-page: human labels vs
  judge precision/recall/κ for workspace_analyzer detections; (c) cost/latency
  column in every eval table (fine-tuned small model ms vs LLM judge $).

## 4. Sebastian Raschka — sebastianraschka.com

- **Who / role:** LLM Research Engineer (ex-Lightning AI, UW-Madison stats professor),
  author of *Build a Large Language Model (From Scratch)* — https://sebastianraschka.com/
- **What fetched pages contain:**
  - Homepage: book/courses/blog nav, "code-driven implementations" positioning.
  - **LLM Architecture Gallery** (fetched): *"147 models"*, last-updated date,
    **architecture diff tool** (select two models, compare side by side), **memory
    calculator**, open-weight gap interactive timeline, downloadable YAML metadata
    incl. KV-cache counts / BF16 sizes, RSS — https://sebastianraschka.com/llm-architecture-gallery/
  - `rasbt/LLMs-from-scratch`: **110,329 stars** (GitHub API) — the site's real portfolio.
- **How it proves AI engineering:** inference maths made interactive — params, KV-cache
  memory, per-token cost of a design choice. Proves systems understanding, not just API use.
- **Stealable for Daniel:** a memory/cost calculator for his MLX models
  (params × dtype bytes + KV-cache at context N → RAM on M-series, tok/s measured).
  Pure static JS, perfectly on-brand for "runs locally on Mac MLX", and honestly
  framed as *measured* numbers, not HF-Spaces-runnable weights.

## 5. Jay Alammar — jalammar.github.io (The Illustrated Transformer)

- **Who / role:** ML educator/author (*Hands-On Large Language Models*, Cohere);
  blog frozen/moving to Substack per fetched homepage — https://jalammar.github.io/
- **What the fetched page contains:** "The Illustrated Transformer" is a visual,
  sequenced explainer with embedded diagrams, course-adoption badges (Stanford/
  Harvard/MIT…), translations list, and book cross-link. It is **static illustration,
  not a live model** — https://jalammar.github.io/illustrated-transformer/
- **How it proves AI engineering:** communication proof — ability to explain attention/
  embeddings to a hiring manager or client in 10 minutes. Weaker as engineering proof
  than Raschka/Willison; stronger as "can this person teach my team?"
- **Stealable for Daniel:** one illustrated, scroll-sequenced explainer page —
  "how linuxir-agent decides to spoliate-block a tool call" (ToolGateway guardrail
  diagram) — rather than prose-only project blurbs.

## 6. Interactive LLM visualisation sites

### 6a. Brendan Bycroft — bbycroft.net/llm (verified URL)
- Fetched via `curl`: Next.js app, `<title>LLM Visualization</title>`, meta
  *"A 3D animated visualization of an LLM with a walkthrough"*, full-height `<canvas>`
  layer view. Repo `bbycroft/llm-viz`: **5,632 stars**, "3D Visualization of an
  GPT-style LLM" (GitHub API) — https://bbycroft.net/llm
- **Proof pattern:** step through one token through every matrix multiply in 3D.
  Engineering proof = he built a working tensor-walkthrough renderer, not a diagram.
- **Stealable:** a step-through trace viewer for one linuxir-agent run
  (tool call → guardrail verdict → JSONL line) animated in a terminal-styled stepper.

### 6b. Transformer Explainer (Georgia Tech Polo Club) — poloclub.github.io/transformer-explainer
- Fetched: live prompt box + Generate, Temperature slider (0.8), sampling controls
  (Top-k/Top-p), powered by **GPT-2 small (124M) running in the browser**; le sections
  walk embeddings → attention/MLP blocks → output probabilities with linked visuals.
  Repo `poloclub/transformer-explainer`: **9,313 stars** (GitHub API).
  — https://poloclub.github.io/transformer-explainer/
- **Proof pattern:** the demo *is* the model — user types, real attention weights move.
  This is the gold standard Daniel cannot copy with MLX weights (see §9), but can
  copy with a small ONNX model via Transformers.js.
- **Stealable:** in-browser micro-demo with temperature/top-k sliders exposing the
  *internals* (Daniel: token-classification over a sample audit-log line, showing
  entity scores), not a chat box.

### 6c. Distill.pub — interactive-article format (format reference, not a person)
- Fetched homepage: peer-reviewed interactive articles list, "Communicating with
  Interactive Articles" (2020), hiatus notice (2021) — format origin, now dormant.
  — https://distill.pub/ , https://distill.pub/2020/communicating-with-interactive-articles/
- **Stealable:** the *pattern* only — inline runnable figures where the reader changes
  a parameter and the chart/eval recomputes. Daniel: eval chart where toggling
  "2.0 vs 2.1" or a constraint re-plots pass/fail per item (15/23 → 20/23) from a
  static JSON file.

## 7. Andrej Karpathy — GitHub-as-portfolio (no personal site demos)

- **Who / role:** ex-OpenAI/Tesla; portfolio = repos. Fetched via GitHub API
  2026-12-21 (`api.github.com/repos/karpathy/<repo>`):
  - `karpathy/micrograd` — **19,471 stars**, 3,095 forks, *"A tiny scalar-valued
    autograd engine and a neural net library on top of it with PyTorch-like API"*
  - `karpathy/nanoGPT` — **65,780 stars**, *"The simplest, fastest repository for
    training/finetuning medium-sized GPTs"*
  - `karpathy/llm.c` — **31,760 stars**, *"LLM training in simple, raw C/CUDA"*
  - `karpathy/minbpe` — **11,154 stars**, *"Minimal, clean code for the BPE algorithm"*
  — https://github.com/karpathy/micrograd , https://github.com/karpathy/nanoGPT ,
    https://github.com/karpathy/llm.c , https://github.com/karpathy/minbpe
- **Structure pattern:** each repo is tiny, single-purpose, runnable end-to-end,
  with a README that teaches the concept and a number (speed/stars) doing the selling.
  No website, no screenshots — clone-and-run is the demo.
- **Stealable for Daniel:** make the *terminal site the index*, GitHub the demo:
  pinned repos each with (1) one-command run, (2) a results table in the README,
  (3) a "what didn't work" section. Star/fork counts fetched live (see §9 limits)
  or baked at build time — prefer baked, see ranked list.

## 8. Lesser-known practitioners with LIVE runnable demos (fetched)

### 8a. Majed Saliou Azar — midlightddk.github.io (strongest stealable model found)
- **Who / role:** AI Engineer (LLM apps, RAG, fine-tuning), remote — fetched homepage.
- **Fetched live elements:**
  - Hero claim: *"answers cite their sources, agents trace every number to the query
    that produced it, every project ships with a held-out eval and a CI gate"*;
    stat chips: 3 live apps, daily smoke tests, $0/month.
  - **Inline eval-results table** on the homepage: recall@10 85.5%, answer accuracy
    82.9%, agent task success 94%, attacks leaked 0/24, SQL accuracy 30.9→49.3%.
  - Project 01 **FilingLens** (SEC 10-K RAG): live demo link, 81s video, **eval
    dashboard link**, code link; hybrid BM25+dense (bge-small ONNX q8) + RRF,
    in-browser deterministic verifier (sentence verified only if it cites a passage
    and every number in it appears there; AI judge agreement 95.5%, κ 0.86),
    Cloudflare Worker gateway with provider fallback + KV cache, **211-question
    eval set split dev/test before tuning, CI fails if recall@10 drops >2pts**,
    and a "what didn't work" note (cross-encoder reranker −5pts, ~7s/query WASM).
  — https://midlightddk.github.io/ , live demo https://filinglens.azar-majed7.workers.dev
- **How it proves AI engineering:** evals, CI gates, latency (33ms median search),
  cost ($0), failure honesty — all five proof dimensions on one page.
- **Stealable (highest value):** homepage eval table + per-project
  "what didn't work" + CI-gate claim. Daniel's equivalents already exist:
  piranha-dork 15/23→20/23, linuxir-agent spoliation test, ToolGateway verdicts.

### 8b. Paweł Wiszniewski — wiszniewsky.pl/en/portfolio
- **Who / role:** AI automation engineer / SEO-GEO specialist (Warsaw).
- **Fetched live elements:** portfolio index lists **4 live apps**, each with
  "Open live demo→": multimodal LangGraph agent (vision+voice+HITL), document
  automation (Pydantic extraction, three-way match), agentic RAG over Qdrant with
  step-by-step tool loop, and **Content Intelligence** whose fetched demo page shows
  a working form (your URL + competitor URLs / CSV upload / sample data), a
  "Competitive Report" workbench, CSV download, and the honest footer
  *"Model: multilingual-e5-small · q8 · WASM — Embeddings + n-gram analysis"* and
  *"content is processed on your device; first run downloads the AI model"*.
  — https://wiszniewsky.pl/en/portfolio , https://wiszniewsky.pl/en/portfolio/content-intelligence
- **Proof pattern:** demo-first index (buttons to live runs, not screenshots),
  client work separated into case studies with numbers.
- **Stealable:** "Open live demo" discipline + naming the exact in-browser model/
  dtype on the demo page (builds trust, sets expectations about download time).

### 8c. Pattern confirmed across search (not fetched as primary sources)
Search surfaced multiple 2025–26 portfolios with the same recipe — in-browser
Transformers.js/WebLLM inference, hybrid BM25+vector RAG over their own CV/site,
eval harnesses, and "$0 to run" claims (e.g. BrowserRAG on GitHub Pages with a Web
Worker; a 1.5B-model-in-browser "personal AI twin"). Cited here only as convergence
evidence that the pattern is now standard for static-site AI portfolios; the two
fetched exemplars above (§8a/8b) carry the claims used below.

## 9. Feasibility for Daniel's static GitHub Pages terminal site (official docs fetched)

- **Transformers.js in-browser:** *"Run Transformers directly in your browser, with
  no need for a server"*; ONNX Runtime, WASM CPU by default, WebGPU optional
  (`device:'webgpu'`, still experimental), quantized `dtype` q8/q4 recommended for
  browsers; `pipeline()` API mirrors Python transformers; models convertible to ONNX
  via Optimum — https://huggingface.co/docs/transformers.js/en/index
  → **Feasible on GitHub Pages today** for small ONNX models (embeddings, NER,
  classification, ≤~1B quantized generation). Daniel's portable demo: workspace_analyzer
  entity/label detection over a *sample* audit-log line with an ONNX model —
  **a different (portable) model than his MLX fine-tunes**, labelled as such.
- **Hugging Face Spaces embedding:** Spaces can be embedded via `<iframe src=
  "https://<space-subdomain>.hf.space">` or, for Gradio Spaces, a `<gradio-app>`
  Web Component; Space must be public/protected — https://huggingface.co/docs/hub/spaces-embed
  → **Feasible, but Spaces run on Linux.** ⚠️ **Hard constraint: Daniel's MLX models
  are macOS-only (Apple Silicon) and cannot run on HF Spaces.** A Space demo needs a
  port (GGUF/ONNX/vLLM/Linux build of the same weights or a smaller surrogate),
  and must be labelled as a port — never imply the MLX artefact itself is hosted there.
- **GitHub API star/activity badges:** unauthenticated REST = **60 requests/hour per
  IP**, authenticated = 5,000/hour — https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api
  → On a public static site, live per-visitor API calls will rate-limit some visitors.
  Prefer **build-time baked numbers** (CI generates JSON on push) or link out to
  GitHub instead of fetching live. Same caution for any live HF API call.
- **Static eval dashboards:** MidlightDDK/Wiszniewski pattern needs no backend —
  precomputed JSON (held-out results, traces, per-item pass/fail) rendered by JS.
  Daniel's JSONL audit trail and 23-item eval set fit this exactly; zero hosting cost,
  works on GitHub Pages, and survives forever (unlike a sleeping Space).

## 10. Ranked stealable patterns for piranhap.github.io (terminal site)

Assets to feature: linuxir-agent (multi-agent DFIR, ToolGateway guardrails,
spoliation test, JSONL audit trail) · coursestack-mcp (MCP server) ·
workspace_analyzer (LLM detection on Google audit logs) · piranha-dork (MLX
fine-tunes 1.5b/2.0/2.1; eval 2.0=15/23 vs 2.1=20/23) · runs models locally on Mac MLX.

1. **Homepage eval-results table (steal from MidlightDDK, §8a).** One table, five
   numbers: 2.1 = 20/23 vs 2.0 = 15/23 constraints-met, spoliation test pass/blocked
   counts, workspace_analyzer precision/recall on labelled audit logs, MCP tool-use
   success, local tok/s on MLX. This single block out-proves everything else for
   AI-engineering/FDE roles. *Static JSON, no backend.*
2. **Per-project "what didn't work" + CI gate (MidlightDDK §8a; Karpathy §7).**
   Each project page: held-out split before tuning, the change that regressed
   (e.g. 2.0→2.1 constraint fixes), CI fails if score drops. Employers trust this
   more than success claims.
3. **Animated trace/stepper of one real run (Bycroft §6a + linuxir-agent JSONL).**
   Terminal-styled stepper: user prompt → agent tool call → ToolGateway verdict →
   JSONL line. Replays a baked trace file; no live model needed; on-brand.
   Optionally a Distill-style interactive eval chart (§6c): toggle 2.0/2.1, chart
   re-plots per-item pass/fail from static JSON.
4. **In-browser micro-demo with a portable ONNX model (Transformer Explainer §6b;
   Wiszniewski §8b; Transformers.js docs §9).** workspace_analyzer-style labelling
   of a sample audit-log line via `@huggingface/transformers` (WASM, q8), with the
   model/dtype named on-page and a "runs 100% in your browser" note. Label clearly:
   *portable demo model — the MLX fine-tunes themselves are macOS-only and run
   locally (see terminal transcript).* Do not host MLX weights on a Space.
5. **Cost/latency honesty panel (Willison llm-prices §1; Raschka calculator §4;
   Eugene Yan §3).** Small calculator/table: local MLX $0 marginal + measured tok/s
   + RAM at context N, vs API price for the same eval run (input/output tokens ×
   $/1M). FDE hiring managers read this as production judgement.
6. **Eval-method page (Hamel §2 + Eugene §3).** "How I eval" — labelling, judge
   calibration (precision/recall/κ vs human labels), harness in CI — with
   piranha-dork as the worked example. Cheap static page, high interview value.
7. **Tools-index with provenance colophon (Willison §1).** A `/tools/` index in the
   terminal: search, recently-changed dates, each entry linking live demo + repo +
   one-line transcript/commit. Plus markdown-for-agents mode (Eugene §3): serve
   `.md` / `Accept: text/markdown` so MCP/agent visitors can read the site natively
   — a fitting touch for the coursestack-mcp author.
8. **GitHub-as-portfolio hygiene (Karpathy §7), with baked numbers (§9).** Pinned
   repos, one-command run, results table in README. Bake star counts at build time
   via CI JSON; avoid live unauthenticated GitHub API calls from the page (60/hr/IP).
9. **One illustrated explainer (Jay Alammar §5).** Scroll-sequenced diagram:
   "how ToolGateway blocked a spoliating tool call" — for non-technical/client visitors.
10. **Optional, only if a Linux port exists: HF Space iframe/Gradio embed (§9).**
    Embed only a genuinely Linux-runnable artefact (e.g. a GGUF/ONNX port or the
    MCP server demo), labelled as a port. If no port exists, skip this pattern
    rather than misrepresenting the MLX models — patterns 1–4 carry the proof.

### Anti-patterns to avoid (from fetched negatives)
- Prose-only project lists with screenshots (none of the strong sites above do this).
- "AI-powered" chat box that calls an API with no eval, no citations, no cost number.
- Live GitHub/HF API badges from the browser without caching (rate limits, §9).
- Claiming MLX fine-tunes run in-browser/on Spaces — they cannot; say "locally on
  Apple Silicon, measured transcript attached" and ship a portable ONNX demo alongside.


