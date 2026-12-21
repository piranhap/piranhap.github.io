# Outstanding personal portfolios: AI engineering, security/DFIR, and interactive/three.js — research for piranhap.github.io

Target site: Daniel Munoz, static GitHub Pages, terminal-themed. DFIR/security by day; builds AI agents, MCP servers, small MLX models, Rust tools; teaches in Spanish.

Method: every site below was fetched directly (`web_fetch`, plus `curl` for JS-heavy pages and GitHub repos) on 2026-12-21, not taken from listicles alone. Where a page is a pure canvas/JS shell, that limit is noted and the repo/source was opened instead. Secondary sources are cited only for award/stack claims that the first-party page does not state in fetchable text.

---

## 1. AI engineering / AI-adjacent personal sites

### Simon Willison — simonwillison.net + tools.simonwillison.net
- URLs: https://simonwillison.net/ ; https://tools.simonwillison.net/ ; repo https://github.com/simonw/tools
- Role/domain: AI/LLM engineer, Datasette/SQLite author, security-adjacent (LLM prompt-injection research).
- What was actually on the fetched pages:
  - Blog home is a dense, chronological feed mixing Entries/Links/Quotes/Notes/Elsewhere/Guides, with tag counts in the header (e.g. `sqlite 891`, `gpt 139`) — https://simonwillison.net/
  - Separate subdomain of standalone single-page HTML+JS tools: "Miscellaneous HTML+JavaScript tools built mostly with the help of LLMs… The code lives in simonw/tools" and a colophon listing commit messages/transcripts per tool — https://tools.simonwillison.net/
  - Tools include browser-runnable things like `pyodide-repl`, `ocr`, `claude-token-counter`, `markdown-svg-renderer` (listed on the fetched index).
  - "Baked Data" pattern referenced on the home page: precompute/query data into static files at build time rather than hitting a live DB/API per request — https://simonwillison.net/2021/Jul/28/baked-data/
- Stealable for Daniel: (a) a `/tools/`-style index of tiny, single-file, client-side demos (one per AI/agent/Rust tool, no backend); (b) a colophon that shows the prompt/transcript behind each tool — strong credibility for an AI-agents builder and it costs nothing at runtime; (c) the baked-data pattern for any "live" stats (see §5).

### Blade Scott — bladescott.com (DFIR × AI agents; overlaps §§1–2)
- URL: https://bladescott.com/
- Role/domain: "DFIR · Detection Engineering · Threat Hunting" (headline on fetched home page).
- Impressive specifically: case-study writing with *honest metrics including failures*. Fetched headlines/descriptions include "Ten days of measuring: benign results up, a 27B model that misses less than the 120B one… and an evidence row that made a real attack read clean", "a demo run end to end, and the numbers, weak ones included", "A blind test with no malware in it scored 36", "94 blind, and why the later 100 matters less". Tags per post: Ai, Llm, Dfir, Soc, Agents, Evaluation, False Positives, Sigma, Velociraptor. Site has ⌘K search, tags, about.
- Stealable: the "evaluation write-up" format — for each DFIR agent/MCP server, publish scenario → verdict → false-positive/negative numbers, including the misses. This is far more persuasive than a project list and generates content Daniel already produces in investigations. Cheap: static markdown.

### Chip Huyen — chiphuyen.com (negative finding)
- Fetched with both web_fetch and curl: the root is only a redirect stub (`window.location.href="/lander"`). Not usable as a design reference; skipped rather than summarized from memory.

---

## 2. Cybersecurity / security engineering / DFIR portfolios

### Samson Adewale — samsonadewale.com
- URL: https://samsonadewale.com/ ; GitHub https://github.com/sadewale4
- Role/domain (fetched hero): "Cybersecurity professional, Platform builder, Open-source contributor and AI enthusiast" with tags DFIR, Security Architect, Infrastructure Security, DevSecOps, Automation, Prompt Engineering; located Atlanta, GA.
- Impressive specifically:
  - Publications section with filter tabs (All / Presentations / Papers / Blog Posts), each entry dated, venued, tagged, with links to slides PDF, recording, and source repo.
  - Featured DEF CON 34 talk "Agents on Alert: Building an AI-Powered Threat Investigation Framework" — "Three Tines agents orchestrate four Snowflake Cortex domain agents to work a live case… scenario generator, semantic views, agent instructions, and ground-truth answer key included" (repo linked: github.com/sadewale4/agents-on-alert).
  - Every project card links source + live artifact, not just a description.
- Stealable: presentation/talk cards with slides+recording+repo triple-links, and the "including the ground-truth answer key / scenario generator" framing — i.e. ship the *harness* (scenario generator, eval key) alongside the agent. Directly matches Daniel's MCP/agent work and any Spanish-language teaching talks.

### Arnold Mavhezha — mavhezha.com/portfolio
- URL: https://mavhezha.com/portfolio
- Role/domain: offensive security / DFIR portfolio.
- Impressive specifically (all on fetched page):
  - Hard metrics strip: "14 Machines Rooted · 6+ AD Attack Techniques · 29/30 DFIR Flags Captured · 14 Write-ups Published".
  - Case-study cards with quantified outcomes: Juice Shop pentest "9 Vulnerabilities, CVSS 9.8, Full Admin Access"; Linux breach "29/30 Flags, 6 Evidence Domains, 12-Event Attack Timeline" mapped to MITRE ATT&CK; a two-part `dfir-triage.sh` tool card.
  - Methodology strip (Recon → Scanning → Exploitation → Post-Exploitation → Reporting, anchored to OWASP/PTES/MITRE) and an AI-red-teaming project card ("Breach The LLM… Seven levels… calibrated against a real LLM via Ollama").
- Stealable: the metrics strip + "Read Full Case Study" cards where each DFIR case shows flags/timeline/MITRE count up front. For a terminal site this becomes `$ dfir --stats` output or a `neofetch`-style block: cases closed, ATT&CK techniques, median timeline length, tools shipped. Highest signal-to-effort ratio in this whole survey.

### zer0arc4 — zer0arc4.github.io
- URLs: https://zer0arc4.github.io/ ; repo https://github.com/zer0arc4/zer0arc4.github.io (Hugo + custom "cyber-ember" theme, per fetched project page)
- Role/domain: penetration testing / red teaming student; 56 writeups, 4 projects counted on the fetched home page.
- Impressive specifically:
  - A real interactive shell in the hero: "Run `help` or click a command… TAB autocomplete / UP history", prompt `zer0arc4@portfolio:~$`, clickable command chips (help/whoami/skills/projects/contact/ls/clear).
  - Sections numbered like a lab notebook: `00 // Interactive Shell`, `01 // Selected Work`, `02 // Engineering`, `03 // Telemetry`, `04 // Log`.
  - Telemetry dashboard ("Writeups Published 56 · Projects Built 4 · Labs Completed 56 · Learning Hours 500") and a Recent Activity log — all static, generated by Hugo from content files.
  - Projects include a *client-side* crypto hash generator demo (MD5/SHA-1/SHA-2/SHA-3/BLAKE2 in-browser).
- Stealable: this is the closest existing blueprint for Daniel's terminal theme — clickable shell + numbered sections + telemetry-as-static-generated-stats + one in-browser security micro-tool as a demo. Note the shell is a *section*, not the whole page; the writeups below it are normal readable HTML (good for recruiters/SEO/screen readers, and for Spanish-language long-form posts).

### Mehul Patel — nomadicmehul.dev (terminal prompts, adjacent DevOps/AI)
- URL: https://nomadicmehul.dev/
- Role/domain: DevOps/cloud; prompt is `root@mehul:~#`.
- Impressive specifically (fetched): terminal-styled commands used as copy, not as a gimmick shell: `whoami`, `uptime --experience` rendered as "14+ years, 500+ sessions, 25+ countries, 50K+ developers impacted", plus a "Current Focus" block naming "AI-powered DevOps automation, Docker Sandboxes for AI agents, and MCP integration" — the same vocabulary as Daniel's target site. Also a metrics row (500+ sessions / 25+ countries / 50K+ developers / 4.9 rating) and a talk/speaking section.
- Stealable: command-as-heading copy (`$ neofetch --teaching`, `$ uptime`) with real numbers, and a "currently focused on" line that names MCP/agents plainly. No interactive shell needed.

### Smith Security — smithsecurity.biz (dual-mode terminal site)
- URL: https://www.smithsecurity.biz/ (fetched + curl source inspected)
- Role/domain: cybersecurity leadership / offensive security; speaking at DEF CON, HackSpaceCon, AvengerCON (per site text returned in search and page structure).
- Impressive specifically: a "Switch to Normal View" toggle — terminal mode (`visitor@aboutme:~$`, `welcome` command) and a normal reading mode with the same About/Skills/Experience/Projects/Education/Contact sections populated from `config.js`. One content source, two presentations.
- Stealable: the dual-mode toggle itself. For Daniel: terminal mode for peers, "normal view" (equivalently: ES/EN toggle — see §4) for recruiters/readers. Implementation is a CSS class + one data object; content is not duplicated.

### Lynx6six — Single-file-Terminal-Portfolio (minimal reference implementation)
- URLs: https://github.com/lynx6six/Single-file-Terminal-Portfolio ; https://lynx6six.github.io/Single-file-Terminal-Portfolio/
- What the repo README and live page show: entire site is one HTML file, no frameworks/build tools/external JS deps; ASCII banner, typing animation, command history (arrow keys), Tab autocomplete, `commands` object (`help/about/skills/technologies/projects/contact/clear`), banner restored after `clear`.
- Stealable: proof of the minimal viable terminal (one file, a commands map, history/autocomplete). Useful as a floor, not a ceiling — Daniel's site should add the scrollable normal content (zer0arc4 pattern) so it works with JS off and on mobile.

### Hardik Gaikwad — hardikgaikwad.vercel.app (JS-shell terminal, cautionary)
- URL: https://hardikgaikwad.vercel.app/
- Fetched title/meta: "Personal portfolio and interactive terminal system… Offensive security research, defensive architectures, and full-stack software development." Curl shows a React SPA shell (`<div id="root">`, bundled JS) — i.e. no content without JS.
- Lesson: the terminal-first SPA pattern hides everything from crawlers/no-JS readers. Daniel's static site should keep real HTML under the terminal chrome.

### Omar Santos — santosomar.github.io → omarsantos.io (mostly a redirect; GitHub-as-portfolio)
- Fetched: santosomar.github.io redirects to omarsantos.io, which itself only forwards to his Cisco author page. The durable first-party surface is his GitHub profile/repos (e.g. `santosomar/artillery`, "open-source blue team tool…") found via the GitHub API during this research.
- Lesson: a personal domain that just forwards wastes the slot; a curated GitHub profile (pinned repos, profile README) is the fallback portfolio. Relevant because Daniel's repos (MCP servers, Rust tools, MLX models) *are* the portfolio — §5 covers surfacing them safely.

---

## 3. Award-winning interactive / three.js / WebGL developer portfolios

### Bruno Simon — bruno-simon.com ("folio-2025")
- URLs: https://bruno-simon.com/ ; source https://github.com/brunosimon/folio-2025 (MIT, Blender files included)
- Impressive specifically (from the fetched page itself):
  - The whole portfolio is a drivable 3D world: "Please drive around to learn more about me"; controls for keyboard/mouse/touch/gamepad; sections as physical places (Home, Circuit, Achievements, Whispers, Behind the scene).
  - Achievements system with timed unlocks and rewards; a racing Circuit with daily scores; visitor "Whispers" (max 30 chars, one per user — note the fetched page says the server is currently offline and it degrades gracefully).
  - Quality/Renderer options (WebGPU best-for-performance, quality toggle), respawn/reset, mute — performance fallbacks are a first-class UI, not an afterthought.
  - "Behind the scene" page on the site itself documents the stack and links the MIT source.
- How it works (repo `package.json`, fetched raw): Three.js ^0.187, Rapier physics (`@dimforge/rapier3d`), GSAP, Howler audio, `camera-controls`, Vite; models/textures compressed in-repo via `@gltf-transform/cli` (`npm run compress`). Build is a plain Vite static bundle — i.e. it *could* be hosted on GitHub Pages, at the cost of a large 3D asset payload.
- Stealable (scaled down): not the car world. Steal (a) achievements/secrets that reward exploring ("found the hidden `sudo` command"), (b) an explicit Quality/Performance toggle and graceful degradation when a server/feature is offline, (c) a "behind the scene" page that explains how the site itself was built — very on-brand for a terminal site.

### Samsy (Samuel Honigstein) — samsy.ninja (Gen-02)
- URLs: https://samsy.ninja/ ; award/stack corroboration: https://webgpu.com/showcase/gen-02-portfolio-an-immersive-world/
- Impressive specifically: a navigable 3D cyberpunk world you move through to reach projects; Vue.js orchestration, GSAP animation, custom WebGPU/TSL rendering reporting 120+ FPS (per the WebGPU showcase write-up). Awwwards Site of the Day + Developer Award, Oct 2025 (per the same showcase).
- Fetch caveat: the live page is a pure canvas shell — `web_fetch` returns only the title "SMSY-Gen02 | Award Winning Creative Graphics Engineer"; curl confirms meta description "specializing in WebGPU, WebGL, three.js, and interactive 3D experiences" and no readable body content. Nothing on the site is crawlable/readable without WebGL.
- Stealable: the *idea* (portfolio as explorable space) translated to terminal terms — a navigable "filesystem" of projects (`cd ~/projects/agent-x`) — plus the cautionary lesson: a canvas-only site is invisible to recruiters/search. Daniel should borrow the spatial metaphor, not the renderer.

### ITom (Tomasz Szmajda) — itomdev.com
- URL: https://itomdev.com/
- Impressive specifically (fetched long-form project case studies, each with stack + outcomes):
  - A commercial photography site using "custom double-layer DOM virtualization using IntersectionObserver" to scroll 1000+ images at 60fps, FLIP shared-element lightbox transitions, LQIP blur-ups, "100/100 Google Lighthouse".
  - "67 Game": webcam-controlled browser game, MediaPipe Pose Landmarker on GPU/WASM at 60fps, Firebase daily leaderboard, auto-generated PDF certificates with QR codes, **bilingual Polish/English**.
  - Recognition listed: FWA SOTD, GSAP SOTD, CSS Design Awards, Awwwards nominations.
- Stealable: (a) case-study depth — problem, technique, measured result (fps, Lighthouse, image count) per project; (b) the bilingual toggle precedent (PL/EN there, EN/ES here — Daniel teaches in Spanish, so an ES mode is a differentiator, not a translation chore); (c) a tiny in-browser game/demo as the memorable object, instead of a heavy 3D world.

### Brittany Chiang — brittanychiang.com (the anti-gimmick control case)
- URL: https://brittanychiang.com/
- Fetched: single-page About/Experience/Projects, skip-to-content link, social links, role-by-role experience with tech tags (JS/TS/React/Next.js…), plain readable prose ("pixel-perfect… accessible"). No WebGL, no terminal.
- Why it is here: it is the readability/accessibility baseline recruiters actually scan. Every interactive idea above must preserve this floor: real headings, real text, works by keyboard, works without JS for the core content.

---

## 4. Cross-cutting patterns observed

- **Metrics first, adjectives never.** Mavhezha (29/30 flags), Blade Scott (scores incl. failures), Mehul (500+ sessions), ITom (60fps/1000 images). Numbers are rendered as terminal/stat blocks, which suits Daniel's theme perfectly.
- **Shell as garnish, HTML as substance.** zer0arc4 and Smith Security keep full readable content under/beside the terminal; Hardik/Samsy show the failure mode (JS/canvas-only = empty to crawlers, screen readers, and no-JS visitors).
- **Ship the harness.** Samson Adewale (scenario generator + answer key), Blade Scott (eval write-ups), Simon Willison (transcripts/colophon), Bruno Simon (MIT source + behind-the-scene). Evidence-of-process is the credibility signal in AI/security hiring right now.
- **Bilingual is a feature.** ITom's PL/EN game; Daniel's Spanish teaching makes EN/ES a natural first-class toggle (Smith Security's dual-mode toggle is the mechanism).
- **Graceful degradation is designed in** on the best sites: Bruno's quality toggle + "server currently offline" whispers; Smith's normal view.

---

## 5. Most stealable patterns for piranhap.github.io, ranked

Context constraints: fully static GitHub Pages (no server, no secrets — anything in JS is public), terminal theme, DFIR + AI agents/MCP + MLX + Rust, EN/ES teaching.

### 1. Metrics-as-terminal-output + DFIR case-study cards — cost: low (static content only)
A `neofetch`/`$ dfir --stats` block (cases, ATT&CK techniques, tools shipped, talks taught) and project cards that lead with numbers, modeled on Mavhezha + Blade Scott. Each case study is a static page: scenario → timeline → MITRE mapping → verdict → false positives. No runtime risk, fully crawlable, bilingual-friendly. This is the highest-value, lowest-risk move.

### 2. Interactive shell as a hero *section* over readable HTML, with clickable commands — cost: low–medium (vanilla JS, one file)
zer0arc4 pattern + lynx6six mechanics (history, Tab-complete, `clear` restores banner), commands tailored to Daniel: `help`, `whoami`, `neofetch --mlx`, `ls ~/mcp-servers`, `case <id>`, `mitre`, `teach --es`, `contact`. Keep every section also present as normal HTML below (Brittany Chiang floor). Risk: mobile keyboards — hence clickable command chips, as zer0arc4 does.

### 3. "Ship the harness" evidence pages + a tools index of single-file client-side demos — cost: medium (content, not infra)
Simon Willison's tools subdomain + Samson Adewale's answer-key framing: one static page per agent/MCP/Rust tool with a runnable in-browser micro-demo where possible (e.g. a DFIR artifact parser demo, a hash/timeline visualizer — cf. zer0arc4's client-side hash tool), plus the eval scenario and results. Colophon-style "how this demo was built" note per tool. All static; demos are pure client-side computation, no API keys.

### 4. Dual-mode toggle: Terminal ⇄ Normal, doubling as EN ⇄ ES — cost: medium (one content model, two renderings)
Smith Security's toggle mechanism, ITom's bilingual precedent. Content stored once (simple JS objects or two static trees); CSS class switches presentation. Serves recruiters (normal/EN) and peers/students (terminal/ES) from the same pages. Watch out: keep `lang` attributes correct per mode for accessibility/SEO.

### 5. Live GitHub + Hugging Face data — only as baked/optional enhancement — cost: medium, with rate-limit caveats
- GitHub REST, unauthenticated: **60 requests/hour per IP** (docs: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api). On a popular/shared-IP visit this exhausts instantly; there is also no safe place to put a token in static JS (it would be public — treat any token here as compromised). Never make core content depend on it.
- Hugging Face Hub API, anonymous: **500 API requests per 5-minute window per IP** (Sept 2025 limits, via https://huggingface.co/docs/hub/rate-limits — verify before relying on exact numbers). More forgiving than GitHub, still per-IP and still third-party-dependent.
- Recommended pattern (Simon Willison's "baked data"): generate `data.json` at build/publish time (GitHub Actions on Pages, or manually) with pinned repos, star counts, and MLX model cards; render from that file. Optionally attempt a live refresh client-side and *fall back silently to the baked snapshot* with a "data as of \<date\>" label — exactly Bruno Simon's "feature offline, site still works" posture. Cache in `localStorage` between visits. If live fetch is attempted, budget ≤2 requests per page load (e.g. one `users/piranhap/repos?per_page=100` is too many pages — fetch once, filter client-side) and handle 403/429 as "show baked data", never as an error state.

### Deliberately not recommended for this site
- A full three.js/WebGPU world (Bruno Simon/Samsy): asset payload, build complexity, accessibility and crawlability costs are high, and it fights the terminal concept. Borrow only the achievements/secrets + behind-the-scene page ideas (§3).
- Canvas-only or SPA-only rendering (Samsy, Hardik): invisible without JS/WebGL.
- Any client-side call that needs an API key (LLM chat widget, authenticated GitHub API): keys in static JS are public.

---

## Sources (all fetched 2026-12-21 unless noted)

- https://simonwillison.net/ · https://tools.simonwillison.net/ · https://github.com/simonw/tools · https://simonwillison.net/2021/Jul/28/baked-data/
- https://bladescott.com/
- https://samsonadewale.com/ · https://github.com/sadewale4/agents-on-alert
- https://mavhezha.com/portfolio
- https://zer0arc4.github.io/
- https://nomadicmehul.dev/
- https://www.smithsecurity.biz/ (curl-inspected source)
- https://github.com/lynx6six/Single-file-Terminal-Portfolio · https://lynx6six.github.io/Single-file-Terminal-Portfolio/
- https://hardikgaikwad.vercel.app/ (curl-inspected source)
- https://santosomar.github.io/ → https://omarsantos.io/ (both are redirect stubs; noted as a negative example)
- https://bruno-simon.com/ · https://github.com/brunosimon/folio-2025 (raw `package.json` fetched)
- https://samsy.ninja/ (curl-inspected; award/stack via https://webgpu.com/showcase/gen-02-portfolio-an-immersive-world/)
- https://itomdev.com/
- https://brittanychiang.com/
- https://chiphuyen.com/ (redirect stub; excluded)
- Rate limits: https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api · https://huggingface.co/docs/hub/rate-limits
