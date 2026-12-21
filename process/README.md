# Process log — homepage eval table + linuxir trace replay

Goal: add two proof pieces to the homepage of piranhap.github.io, and document
every step so Daniel can explain the work himself if asked.

- [1] Homepage eval-results table (verified numbers only)
- [2] Animated trace replay of one linuxir-agent run (prompt → tool call →
  ToolGateway verdict → JSONL line)

This file is written as the work happens, in order. Nothing here is
retroactively invented: each step records what was actually done, why, and
how it was checked.

## Step 0 — Starting point

- Branch: `piranhap/draft-notes` (off `origin/main`), which already carries
  uncommitted blog edits from the previous session (draft-note removal).
- Before this task: `python3 tools/site.py check` → `check ok: 9 pages, 6 posts`.
- The `process/` folder did not exist; created it at Daniel's request.
  Note: `tools/site.py build` only copies a fixed public file list, so
  anything in `process/` is versioned in git but never deployed to the site.

## Step 1 — Ground rules agreed before building

1. **Verified numbers only.** Every figure on the page must trace to a source
   already fetched this session (Hugging Face model card, the repo's own
   blog post). No invented benchmarks.
2. **No live API calls from the visitor's browser.** GitHub's unauthenticated
   limit is 60 requests/hour per IP, so live badges would break for real
   visitors. All data is baked into the HTML/JS shipped with the page.
3. **Honest labelling.** The trace replay is reconstructed from the documented
   ToolGateway rules in the linuxir-agent write-up. It is labelled a replay,
   not a captured live run.
4. **Works without JavaScript.** The page content must read correctly with
   JS off; JavaScript only animates/enhances.
5. **No new dependencies.** Vanilla JS + existing CSS. No framework, no CDN.

## Step 2 — Inspect before touching anything

- Read `script.js` (35 lines: only the project filter IIFE exists; pattern to
  copy is an IIFE that bails if its elements are absent, and toggles a `.js`
  class so content is readable without JS).
- Read `style.css` in full. Design tokens to reuse, not reinvent:
  `--bg #0f0f0d`, `--bg-raised #171714`, `--rule #2c2b26`, `--accent #f0a83a`
  (amber, the only color), IBM Plex Mono everywhere, `.cmd::before` gives
  the `$ ` prefix, links get `[brackets]`, `.sr-only` for screen readers.
  There is **no table CSS yet** — a table needs new rules.
- `index.html` loads `script.js` at the end of `<body>`, so a JS-added
  "ready" class in the new code cannot hide content before JS runs.
- Fetched the real linuxir-agent README + `src/linuxir/gateway.py` +
  `src/linuxir/audit.py` from GitHub to ground the replay in the actual
  schema instead of inventing one:
  - Audit record fields: `ts` (prepended), `tool_call_id`, `kind` =
    `tool_call`/`spoliation_blocked`/`finding`, `agent`, `tool`, `input`,
    `hypothesis`, `decision` = `allowed`/`blocked`, `outcome`, `detail`.
  - Streams: `audit/tool-calls.jsonl` (every call) and
    `audit/spoliation-attempts.jsonl` (blocked mutations only).
  - The offline demo deliberately plants an unsupported "meterpreter" claim
    that the auditor drops — a real, documented detail reused in step 3
    of the replay.
  - Replay values are therefore illustrative, with the real field names;
    the page caption says so explicitly.

## Step 3 — Build the eval-results table (item 1)

Placement: new `<section id="evals">` directly under the hero in
`index.html`, before the workbench, plus a `./evals` nav link (the section
would otherwise be unreachable from the nav). Hand-written HTML, not a
generated region — `site.py sync` only rewrites its marked regions, so this
section survives sync untouched (verified in step 5).

Rows, each with its source in the last column:

| system | result | source |
|---|---|---|
| piranha-dork-2.1 | 20/23 constraints met (12 constrained asks, greedy) | HF model card |
| piranha-dork-2.0 | 15/23 on the same eval | HF model card |
| linuxir-agent spoliation test | 10/10 blocked + logged | blog write-up |
| linuxir-agent real evidence | 0 evidence mutations, 2 runs vs FOR577 | blog write-up |
| piranha-dork-1.5b | no eval yet — train loss is not an eval | blog note (honest row) |

A dim "honest limits" paragraph under the table lists the FOR577 misses
(Day-1 compromise, C2, privesc, beaconing; one false positive through the
auditor; recall/FP rates not quantified). Why include the misses on the
homepage itself: that candor is the credibility signal the AI-engineering
research (Blade Scott, Majed Azar) relies on; hiding it one click deep
would undercut the table.

## Step 4 — Build the trace replay stepper (item 2)

Same section, below the table. Five steps, grounded in step 2's schema:

1. Hypothesis first — mandatory field, logged before the run.
2. Allowed — `ToolGateway.dispatch()` → `ConstraintEnforcer` pass → logged.
3. Finding must cite output — auditor drops unsupported (the demo's planted
   "meterpreter" claim).
4. Blocked — mutation attempt stopped pre-execution, spoliation stream.
5. Audit trail — both JSONL streams named, spoliation test command given.

Caption under the stepper states plainly: field names are real, values
illustrative, not a captured live run, with a link to the repo.

Implementation choices, and why:

- **Progressive enhancement.** All five steps are ordinary HTML list items.
  JS adds a `.ready` class to the container; only then does CSS hide all but
  the active step. With JS off, the whole replay reads as a normal list.
  Controls render only under `.ready`, so no dead buttons without JS.
- **No autoplay.** Playback starts only on an explicit Play press
  (2.6s/step, stops at the last step; pressing Play again pauses; manual
  Prev/Next stops playback). Nothing moves on page load — motion that
  ignores `prefers-reduced-motion` was explicitly avoided by design.
- **Keyboard/screen reader:** real `<button>`s, `aria-live="polite"` status
  ("step N of 5"), Prev/Next disabled at the ends.
- Vanilla JS IIFE appended to `script.js`, same pattern as the existing
  filter code; no dependencies, no CDN.
- CSS reuses existing tokens only (amber accent, `--bg-raised` panel,
  dashed rules, bracketed buttons like the filter tags). New rules:
  `.eval-table`, `.table-scroll` (horizontal scroll on narrow screens so
  the table never forces page overflow), `.trace*`.

## Step 5 — Verification (what was actually run)

1. `python3 tools/site.py sync` → `sync done` (generated regions refreshed;
   the hand-written evals section was not inside a generated region and
   survived untouched, as predicted in step 3).
2. `python3 tools/site.py check` → `check ok: 9 pages, 6 posts`. This is the
   same gate CI runs: HTML well-formedness, internal links (including the
   new `#evals` nav anchor), post metadata, generated regions up to date.
3. `python3 tools/site.py build _site` → built 12 files; confirmed the new
   section is in the built homepage.
4. **Real browser test** (headless Chromium via CDP, script kept in the
   session temp dir, not in the repo), driving the actual buttons:
   - On load: `ready=true`, exactly one step visible ("step 1 of 5"),
     eval table present with 5 rows, first result `20/23 constraints met`.
   - Click **Next** → status became `step 2 of 5`.
   - Click **Play**, waited 3s → `step 3 of 5`, button label `pause`
     (playback really advances).
   - Click **Play** again (pause), waited 2.9s → still `step 3 of 5`
     (pause really stops; no drift).
   - Mobile viewport (390px): table scrolls inside its own wrapper
     (scrollWidth 419 > clientWidth 358) and the document itself does not
     overflow horizontally.
   - Screenshots taken at desktop size and read back: table renders in the
     terminal style, step card + controls legible, caption present.
     One defect found and fixed from the screenshot: long JSON lines in a
     step clipped instead of wrapping → added
     `white-space: pre-wrap; overflow-wrap: anywhere` to `.trace-step pre code`,
     then re-ran check + build + browser test (results above are post-fix).
5. Honest gaps in verification: the no-JS rendering path was verified by
   construction (steps are plain HTML, hidden only under the JS-added
   `.ready` class) and by the CSS, but not by separately disabling JS in
   the browser. Keyboard-only tabbing through the buttons was not
   separately exercised; the buttons are native `<button>` elements, so
   they are focusable/activatable by default.

## Step 6 — How to explain this work (for Daniel)

**30-second version:**
"Under the hero I added an evals section. The table is numbers pulled
straight from my model cards and write-ups — dork 2.1 at 20 of 23
constraints vs 2.0's 15, the linuxir spoliation test blocking 10 of 10
mutation attempts, zero evidence mutations on the FOR577 runs, and an
honest row saying the 1.5B model has no eval yet. Below it is a replay of
one linuxir-agent run: hypothesis logged first, tool call through the
single ToolGateway chokepoint, auditor dropping unsupported findings,
a blocked mutation going to the spoliation stream, and everything landing
in append-only JSONL. It's static HTML/CSS/JS — no live API calls, because
GitHub rate-limits unauthenticated clients at 60/hour per IP."

**Likely questions and short answers:**

- *Is the trace a real captured run?* No — it's reconstructed from the
  documented gateway rules and the actual audit schema (`kind`, `decision`,
  `hypothesis`, `outcome` fields are real; values are illustrative). The
  caption on the page says exactly that. Try `uv run linuxir spoliation-test`
  in the repo to see the real thing.
- *Why are there no live GitHub/Hugging Face counters?* Rate limits and
  reliability: unauthenticated GitHub API is 60 requests/hour per visitor
  IP, so live badges break for real people. Baked numbers with a source
  link never break. (This is Simon Willison's "baked data" pattern.)
- *Why show the FOR577 misses on the homepage?* Because evals you publish
  including failures are the credibility signal; a table that only shows
  wins reads as marketing. The misses are already in the repo's INV-0002.
- *Does it work without JavaScript / on mobile?* Yes — steps are plain
  HTML shown as a list until JS adds the stepper class; the table scrolls
  inside its own wrapper on narrow screens (verified at 390px).
- *Why no autoplay?* So nothing moves before the visitor asks it to, and
  reduced-motion users aren't fighting animation. Play is one click.

**Files changed by this task:** `index.html` (evals section + trace steps +
nav link), `style.css` (table/trace rules), `script.js` (stepper IIFE),
`process/README.md` (this log). Nothing committed yet — review the diff,
then commit/PR when ready. Research notes live in `research/` and are not
deployed (build only copies the fixed public file list).
