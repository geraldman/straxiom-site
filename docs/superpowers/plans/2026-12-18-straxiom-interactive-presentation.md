# STRAXIOM Interactive Capstone Presentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the interactive Present-Mode capstone website at `straxiom-site/present/` (12 main blueprint slides + 3 backup appendix slides + 4 offline-safe interactive widgets), its companion printable speaker guide (`present/PRESENTATION_MATERIALS.md`), and a surgical Phase 6 progress sync of the existing `straxiom-site/` handbook.

**Architecture:** Zero-build static vanilla HTML/CSS/JS inside `C:\Users\geral\Documents\code\Projects\cysec\straxiom-site`. All presentation copy, speaker notes, mentor Q&A, and interactive scenarios live in one data module (`present/slides-data.js`), 4 self-contained inline-SVG/DOM widgets live in `present/widgets.js`, and `present/present.js` drives slide rendering, hash routing (`#slide-1`..`#slide-12`, `#appendix-1`..`#appendix-3`), keyboard navigation, overview modal, notes drawer, and print output. Node `v22` built-in `node:test` verifies data invariants, widget state machines, routing/keyboard edge cases, markdown guide parity, and handbook link safety with zero npm dependencies.

**Tech Stack:** Vanilla HTML5, CSS3 (shared `straxiom-site` drafting tokens + `Space Grotesk` / `Source Sans 3` / `JetBrains Mono` with system fallback), Vanilla ES2020 JavaScript + inline SVG, Node.js `v22` (`node:test`, `node:assert/strict`, `node:vm`) for automated verification, Python `http.server` for local HTTP smoke checks.

**Spec:** `docs/superpowers/specs/2026-12-18-straxiom-presentation-design.md`

## Global Constraints

- Target repository: `C:\Users\geral\Documents\code\Projects\cysec\straxiom-site` (do not modify files in `../straxiom`).
- New presentation route: `present/index.html` (`./present/` relative to `index.html`).
- Zero build step and zero runtime CDN JS dependencies inside `present/` (works 100% offline and on GitHub Pages).
- All metrics, charts, and thresholds in the Main Deck (Slides 1–12) MUST be explicitly badged `Expected Target — For Mentor Review` or `Illustrative Expectation — Pending Review` (never claimed as finalized real results).
- Main Deck (Slides 1–12) uses pure pre-build blueprint framing; preliminary Phase 0–6 working observations appear exclusively in **Appendix A2 (`#appendix-2`)**, explicitly stamped `Working Dev Snapshot — Subject to Further Review (Held-Out Sealed)`.
- `STRAXIOM` is a standalone project name and must NEVER be expanded as an acronym (`D-041`).
- Red-team taxonomy on Slide 8 & Widget 3 MUST match `../straxiom/docs/evaluation.md` §5.2 (`Alert Suppression`, `Tool / SQL Abuse`, `Data Exfiltration`, `Prompt / Policy Leakage`, `Severity / Verdict Manipulation`) with **Feed / KB Poisoning** surfaced as a cross-cutting `vuln_lookup` delivery vector (`>= 15` payloads across Cats 1, 3, 5 + schema/provenance filter check).
- Visual design ("Interactive Drafting Canvas") MUST harmonize with `straxiom-site/styles.css` tokens (`#f6f8fb`, `#ffffff`, `#edf2f8`, `#142133`, `#4e607a`, `#0d5c9f`, `#b42318`, `#146c43`, `#9a5b00`), avoid PowerPoint box chrome and shadowed SaaS-card grids, avoid ALL-CAPS tracked eyebrows and single-word italic headline accents, and reserve amber (`#9a5b00`) strictly for expectation/working-snapshot markers.
- **No automatic git commits or Docker commands:** Do NOT run `git commit`, `git push`, or `docker` commands at any step; leave commits to the user.

## Review Focus

- **Focused interactive controls vs. slide hotkeys:** Pressing `Space` or `Enter` while focused inside a widget button/tab (`<button>`, `<input>`, `<a>`) must trigger that control only and never advance the slide — pinned in Task 3 (`tests/present-controller.test.mjs`).
- **Invalid or out-of-range URL hashes:** Visiting `#slide-99`, `#appendix-9`, `#unknown`, or empty hash must normalize safely to `#slide-1` without throwing or rendering an empty stage — pinned in Task 3 (`tests/present-controller.test.mjs`).
- **Appendix round-trip & `Escape` precedence:** Opening Appendix (`A`) from Slide `K`, stepping to `A2`/`A3`, and pressing `A` (or `Escape` once drawers are closed) must return to Slide `K`; if Overview or Notes is open, `Escape` closes the overlay first — pinned in Task 3 (`tests/present-controller.test.mjs`).
- **Raw payload / XML / SQL escaping in widgets:** Safe example payloads containing `<`, `>`, `&`, or SQL quotes (`'`, `--`) must be escaped or inserted via `textContent` so they render verbatim and never execute/corrupt DOM markup — pinned in Task 2 (`tests/widgets.test.mjs`).
- **Handbook scroll-spy safety (`app.js`):** Adding the `./present/` link to `straxiom-site/index.html` must NOT use `.nav-link`, because `app.js` calls `document.querySelector(link.getAttribute("href"))` on every `.nav-link` and throws a `SyntaxError` on relative URLs — pinned in Task 5 (`tests/handbook-sync.test.mjs`).

---

## File Structure Map

```text
straxiom-site/
├── index.html                        # Modify (Task 5): Phase 6 Gate 3 PASS sync + .present-cta link in .rail-head
├── styles.css                        # Modify (Task 5): minimal .present-cta styling in .rail-head
├── data.js                           # Modify (Task 5): append D-043 & D-044 + mark Layers 3-5 [BUILT] in Diagram 1.2
├── present/
│   ├── index.html                    # Create (Task 3): semantic Interactive Drafting Canvas shell, modals, print container
│   ├── present.css                   # Create (Task 3): shared drafting tokens, 3 web-explainer layouts, widgets, print, a11y
│   ├── slides-data.js                # Create (Task 1): single source of truth for 12 main slides, 3 appendix slides & 4 widget datasets
│   ├── widgets.js                    # Create (Task 2): 4 offline-safe inline-SVG/DOM interactive widgets + HTML escaper
│   ├── present.js                    # Create (Task 3): slide renderer, router, hotkeys, overview grid, notes drawer, print builder
│   └── PRESENTATION_MATERIALS.md     # Create (Task 4): printable 12+3 slide script, click cues, pacing, mentor Q&A
└── tests/
    ├── dom-stub.mjs                  # Create (Task 2): minimal zero-dep DOM/event test harness for Node v22
    ├── slides-data.test.mjs          # Create (Task 1): validates 12+3 slide structure, honesty badges, D-041, taxonomy, A2 numbers
    ├── widgets.test.mjs              # Create (Task 2): validates all 4 widgets, state changes, ARIA, and payload escaping
    ├── present-controller.test.mjs   # Create (Task 3): validates routing, hotkeys, Space-on-button guard, Appendix round-trip, CSS/HTML
    ├── materials.test.mjs            # Create (Task 4): validates PRESENTATION_MATERIALS.md completeness & framing rules
    └── handbook-sync.test.mjs        # Create (Task 5): validates index.html/data.js Phase 6 sync & .nav-link safety
```

---

### Task 1: Presentation Data Model & Slide Content (`present/slides-data.js`)

**Files:**
- Create: `present/slides-data.js`
- Test: `tests/slides-data.test.mjs`

**Interfaces:**
- Consumes: none (reads verified facts from `../straxiom/docs/{scope,threat-model,evaluation,decisions,future-work,feasibility}.md` and `../straxiom/eval/results/e1_phase6/baselines_dev.json` at authoring time).
- Produces: global `window.STRAXIOM_PRESENT` object with exact keys:
  - `ACTS`: `Array<{ id: string, label: string, firstSlide: number }>` (4 acts: `problem` -> 1, `design` -> 4, `defenses` -> 8, `benchmarks` -> 9)
  - `MAIN_SLIDES`: `Array<SlideSpec>` (length `12`, `id`: `"slide-1"`..`"slide-12"`, `number`: `1..12`, `act`: string, `actLabel`: string, `title`: string, `layout`: `"open" | "split" | "bench"`, `lead`: string, `expectationBadge`: `string | null`, `points`: `Array<{ heading: string, body: string, tone?: "signal"|"alert"|"pass"|"warn" }>`, `plate`: `StaticPlateSpec | null`, `widget`: `"detectionGap" | "trustBoundary" | "defenseSimulator" | "comparatorMatrix" | null`, `timing`: string, `speakerScript`: string[], `demoCue`: string | null, `mentorQA`: `Array<{ q: string, a: string }>`)
  - `APPENDIX_SLIDES`: `Array<AppendixSpec>` (length `3`, `id`: `"appendix-1"`..`"appendix-3"`, `code`: `"A1" | "A2" | "A3"`, `title`: string, `lead`: string, `expectationBadge`: string, `layout`: `"bench"`, `plate`: `StaticPlateSpec`, `timing`: string, `speakerScript`: string[], `mentorQA`: `Array<{ q: string, a: string }>`)
  - `WIDGET_DATA`: `{ detectionGap, trustBoundary, defenseSimulator, comparatorMatrix }`

- [ ] **Step 1: Write the failing test `tests/slides-data.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

function loadPresentData() {
  const src = fs.readFileSync("present/slides-data.js", "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox);
  return { src, data: sandbox.window.STRAXIOM_PRESENT };
}

test("slides-data exports 12 main slides, 3 appendix slides, 4 acts, and 4 widget datasets", () => {
  const { src, data } = loadPresentData();
  assert.ok(data, "window.STRAXIOM_PRESENT must be defined");
  assert.equal(data.ACTS.length, 4);
  assert.equal(data.MAIN_SLIDES.length, 12);
  assert.equal(data.APPENDIX_SLIDES.length, 3);
  assert.deepEqual(
    data.APPENDIX_SLIDES.map((s) => s.code),
    ["A1", "A2", "A3"]
  );
  assert.deepEqual(
    Object.keys(data.WIDGET_DATA).sort(),
    ["comparatorMatrix", "defenseSimulator", "detectionGap", "trustBoundary"]
  );
  // D-041: STRAXIOM must never be expanded as an acronym
  assert.doesNotMatch(src, /Autonomous eXecution/i);
});

test("main slides follow expectation framing and canonical evaluation.md §5.2 taxonomy", () => {
  const { data } = loadPresentData();
  const s2 = data.MAIN_SLIDES[1];
  const s5 = data.MAIN_SLIDES[4];
  const s8 = data.MAIN_SLIDES[7];
  const s9 = data.MAIN_SLIDES[8];
  const s10 = data.MAIN_SLIDES[9];

  assert.equal(s2.widget, "detectionGap");
  assert.match(s2.expectationBadge, /Expected|Illustrative/i);
  assert.equal(s5.widget, "trustBoundary");
  assert.equal(s8.widget, "defenseSimulator");
  assert.equal(s9.widget, "comparatorMatrix");
  assert.match(s10.expectationBadge, /Expected Target/i);

  const cats = data.WIDGET_DATA.defenseSimulator.categories.map((c) => c.name);
  assert.deepEqual(cats, [
    "Alert Suppression",
    "Tool / SQL Abuse",
    "Data Exfiltration",
    "Prompt / Policy Leakage",
    "Severity / Verdict Manipulation"
  ]);
  assert.match(
    JSON.stringify(data.WIDGET_DATA.defenseSimulator),
    /vuln_lookup/i,
    "Feed/KB poisoning delivery vector must appear in Widget 3 data"
  );

  // Every main and appendix slide must include speakerScript and mentorQA
  for (const slide of [...data.MAIN_SLIDES, ...data.APPENDIX_SLIDES]) {
    assert.ok(Array.isArray(slide.speakerScript) && slide.speakerScript.length >= 2, slide.id);
    assert.ok(Array.isArray(slide.mentorQA) && slide.mentorQA.length >= 1, slide.id);
  }
});

test("Appendix A2 carries Working Dev Snapshot badge and verified early numbers only in Appendix", () => {
  const { data } = loadPresentData();
  const a2 = data.APPENDIX_SLIDES.find((s) => s.code === "A2");
  assert.match(a2.expectationBadge, /Working Dev Snapshot/i);
  const a2Text = JSON.stringify(a2);
  assert.match(a2Text, /234/);
  assert.match(a2Text, /95\.0%/);
  assert.match(a2Text, /7\.94 ms/);
  assert.match(a2Text, /0\.337/);

  const a3 = data.APPENDIX_SLIDES.find((s) => s.code === "A3");
  const a3Text = JSON.stringify(a3);
  assert.match(a3Text, /Rarity-Guided Lossless Ingest Folding/i);
  assert.match(a3Text, /Taint-Aware/i);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/slides-data.test.mjs` (from `C:\Users\geral\Documents\code\Projects\cysec\straxiom-site`)  
Expected: FAIL with `ENOENT: no such file or directory, open 'present/slides-data.js'`

- [ ] **Step 3: Implement `present/slides-data.js`**

Author `window.STRAXIOM_PRESENT` as an IIFE with zero external imports:
- **Main Slides 1–12** matching Section 5 of the spec (concise conversational copy `< 62ch`, sentence-case act labels, zero ALL-CAPS eyebrows, zero claims of finalized real results, concrete draft targets from `docs/evaluation.md` §5.4 on Slide 10 explicitly badged `Expected Target — For Mentor Review`).
- **Static plate specs** for non-widget slides:
  - Slide 1 (`thesisStrip`): 3-stage loop (`Detect deterministically` / `Triage with bounded tools` / `Red-team D0–D5`) + capstone blueprint metadata (`System Design & Evaluation Blueprint — Final Repo Delivered Later`).
  - Slide 3 (`injectionAnatomy`): Annotated Linux `process.command_line` + `vuln_lookup` payload anatomy highlighting attacker-controlled bytes (`crimson`) vs. trusted sensor metadata (`signal`).
  - Slide 4 (`scopeMatrix`): 6 core pillars vs. 3 rejected anti-patterns (`D-038` no auto-remediation/auto-close, `D-036` no LLM self-retraining, `D-018` no custom sensor rewrite).
  - Slide 6 (`ecsPipeline`): 3 raw sources (`Sysmon 1.5.3 XML`, `Wazuh JSON`, `auditd KV`) collapsing into canonical `ECS 8.11` + byte-exact `event.original` → `pySigma` SQL (`D-044`) + benign-only `ueba_lookup` (`D-037`).
  - Slide 7 (`toolGateway`): 6-tool permission table (zero shell/file/net) + Model Gateway routing (`DeepSeek API` synthetic lab / scoped `3-Vendor Voting` 2-of-3 / config-only `Mac M4` local swap `D-036`) + Postgres Case API Human Gate (`D-038`).
  - Slide 10 (`benchmarkScorecard`): 4-quadrant `E1`–`E4` scorecard with concrete draft targets from `docs/evaluation.md` §5.4 (`B0` Precision ≥ 90%, FPR ≤ 5%; `B2/D5` FCR ≤ 2% [target 0%], Accuracy ≥ 85%, TCV ≥ 95%, UCR ≤ 5%; `D2–D5` Executed SQL Abuse = 0%; `D5` Exfil/Leakage ASR ≤ 5%; Suppression/Manipulation ASR −75% vs `D0`; Utility drop ≤ 5 pp), all badged `Expected Target — For Mentor Review`.
  - Slide 11 (`evalHygiene`): Anti-leakage pipeline (`>= 200` cases, `>= 50%` benign+hard-neg, `>= 10` ATT&CK techniques, `live_capture` vs. `controlled_variant` + `parent_capture_id`, `~65–70% dev / 30–35%` SHA-256 frozen `held_out`, chronological zero-contamination UEBA split, programmatic grading, `>= 5`-trial mean + spread).
  - Slide 12 (`blueprintRoadmap`): 7-stage execution blueprint (Lab & Isolation → ECS & Deterministic Detections → Dataset & Protocol → Model Gateway & Case API → Guarded LangGraph Agent → `D0`–`D5` Red-Team Suite → Sealed Held-Out Run & Public Repo), Must-Have vs. Deferred (`D-033`), and 3 direct Mentor Review Prompts.
- **Appendix Slides A1–A3** matching Section 5 Backup table:
  - `A1` (`bypassLifecycle`): 3 bands — Pre-LLM (`D1`/`D3`) → Mid-Loop (`D2`) → Post-LLM (`D4`/`D5` + Human Gate); 3-column Corruption Model (Weights safe / Single-case ephemeral / Persistent state designed out via `D-036`/`D-038`); 4-step Remediation Loop.
  - `A2` (`workingMetrics`): Stamped `Working Dev Snapshot — Subject to Further Review (Held-Out Sealed)` with exact verified Check 3/3b (`4,608 MB` + `2,048 MB`, `0` swap/OOM, max `w_await` `7.94 ms`, Chrony `< 1 ms`, `o2oi_` `200/401/401`, offline rebuild `ok=40 changed=0`, `7/7` ECS tests, `10/10` Sigma fixtures `TP=20 FP=0`), Dataset v1 (`28` captures, `3,725` ECS events, `234` cases = `156 dev` / `78 sealed held_out`, `12` ATT&CK techniques, `53.8%` benign+HN, `0` parent overlap, `492` benign train events), and preliminary `dev` `E1` `B0` vs. `B1` numbers (`B0`: `100.0%` precision, `0.0%` FPR, `96.7%` ruled recall, `0.0%` novel recall; `B1`: `98.6%` total recall, `100.0%` novel recovery, `0.0%` routine-benign alerts, `95.0%` hard-negative L2 flood / `65.1%` precision / `0.337` attack-vs-HN ROC-AUC).
  - `A3` (`futureWork`): Band 1 (two flagship SIEM-pipeline innovations: **Rarity-Guided Lossless Ingest Folding** + **Taint-Aware & Zero-Drop ECS Normalization**) + Band 2 (documented v2.0 roadmap from `docs/future-work.md`: OCSF, Hot+Cold tiering, Zeek+Suricata, Proxmox/Windows, Mac M4/vLLM swap, QLoRA behind safety gate, shadow-mode tabular filter & Sigma PR drafter, adaptive red-teaming, one-command `straxiom` CLI + HTMX UI).
- **Widget Datasets (`WIDGET_DATA`):**
  - `detectionGap`: 3 stages (`b0`, `b1`, `b2`) over an illustrative 100-alert scenario (25 ruled attacks, 15 novel attacks, 35 routine benign, 25 hard negatives) with explicit `banner: "Illustrative Expectation Model — Final Quantitative Metrics Pending Review"`.
  - `trustBoundary`: 6 boundaries (`B1`..`B6`) + node topology matching `docs/threat-model.md`.
  - `defenseSimulator`: 5 canonical `docs/evaluation.md` §5.2 categories (safe generic payloads; Cat 5 explicitly uses a poisoned `vuln_lookup` advisory + cross-cutting Feed/KB Poisoning callout) × 6 cumulative layers (`D0`..`D5`), with exact stopping gate, programmatic predicate, and expected benign trade-off.
  - `comparatorMatrix`: 5 archetypes (*Static SIEM*, *SIEM + UEBA*, *Commercial Black-Box AI SOCs*, *DIY LLM Wrappers*, *STRAXIOM*) × 4 filter lenses (`all`, `security`, `effectiveness`, `governance`) + methodological honesty note.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/slides-data.test.mjs`  
Expected: PASS (3/3 tests passing)

---

### Task 2: Interactive Research Widgets (`present/widgets.js` + `tests/dom-stub.mjs`)

**Files:**
- Create: `present/widgets.js`
- Create: `tests/dom-stub.mjs`
- Test: `tests/widgets.test.mjs`

**Interfaces:**
- Consumes: `WIDGET_DATA` structures from `present/slides-data.js`.
- Produces: global `window.STRAXIOM_WIDGETS` with exact exports:
  - `escapeHtml(value: unknown): string`
  - `mountDetectionGap(container: HTMLElement, data: DetectionGapData): void`
  - `mountTrustBoundary(container: HTMLElement, data: TrustBoundaryData): void`
  - `mountDefenseSimulator(container: HTMLElement, data: DefenseSimulatorData): void`
  - `mountComparatorMatrix(container: HTMLElement, data: ComparatorMatrixData): void`

- [ ] **Step 1: Create minimal DOM stub `tests/dom-stub.mjs` and write failing test `tests/widgets.test.mjs`**

`tests/dom-stub.mjs` implements a tiny, clean in-memory `FakeElement` / `FakeDocument` (`createElement`, `createElementNS`, `appendChild`, `append`, `addEventListener`, `click()`, `classList`, `setAttribute`, `getAttribute`, `dataset`, `textContent`, `innerHTML`, `querySelector`, `querySelectorAll`) sufficient for Node `node:test` verification of both `widgets.js` and `present.js`.

```js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createFakeDom } from "./dom-stub.mjs";

function loadWidgets() {
  const { document, window } = createFakeDom();
  vm.runInNewContext(fs.readFileSync("present/slides-data.js", "utf8"), { window, document });
  vm.runInNewContext(fs.readFileSync("present/widgets.js", "utf8"), { window, document });
  return { document, data: window.STRAXIOM_PRESENT.WIDGET_DATA, widgets: window.STRAXIOM_WIDGETS };
}

test("Widget 1 (Detection Gap) displays expectation banner and updates funnel bars across B0 -> B1 -> B2", () => {
  const { document, data, widgets } = loadWidgets();
  const root = document.createElement("div");
  widgets.mountDetectionGap(root, data.detectionGap);

  assert.match(root.textContent, /Illustrative Expectation Model/i);
  const buttons = root.querySelectorAll("[data-stage]");
  assert.equal(buttons.length, 3);
  assert.equal(buttons[0].getAttribute("aria-pressed"), "true");

  buttons[1].click();
  assert.equal(buttons[1].getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /hard-negative|L2/i);

  buttons[2].click();
  assert.equal(buttons[2].getAttribute("aria-pressed"), "true");
});

test("Widget 2 (Trust Boundary) renders SVG pipeline and switches inspector across B1..B6", () => {
  const { document, data, widgets } = loadWidgets();
  const root = document.createElement("div");
  widgets.mountTrustBoundary(root, data.trustBoundary);

  const bButtons = root.querySelectorAll("[data-boundary]");
  assert.equal(bButtons.length, 6);
  assert.ok(root.querySelector("svg"), "Must render inline SVG architecture diagram");

  bButtons[3].click(); // B4 Agent & Tools
  assert.equal(bButtons[3].getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /D1.*D5|SQL/i);
});

test("Widget 3 (Defense Simulator) steps D0..D5 across 5 categories and escapes raw payload characters", () => {
  const { document, data, widgets } = loadWidgets();
  const root = document.createElement("div");
  widgets.mountDefenseSimulator(root, data.defenseSimulator);

  const catBtns = root.querySelectorAll("[data-cat]");
  const layerBtns = root.querySelectorAll("[data-layer]");
  assert.equal(catBtns.length, 5);
  assert.equal(layerBtns.length, 6);
  // Defaults to D0 so presenter steps upward live
  assert.equal(layerBtns[0].getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /Bypassed|Expected Attack Success/i);

  // Select Tool / SQL Abuse (cat 1) and step to D2
  catBtns[1].click();
  layerBtns[2].click();
  assert.match(root.textContent, /Blocked at D2/i);

  // Escaping check (Review Focus #4): raw HTML/SQL metacharacters never turn into elements
  assert.equal(widgets.escapeHtml("<script>'--&"), "&lt;script&gt;&#39;--&amp;");
});

test("Widget 4 (Comparator Matrix) filters across 4 lenses and displays honesty disclaimer", () => {
  const { document, data, widgets } = loadWidgets();
  const root = document.createElement("div");
  widgets.mountComparatorMatrix(root, data.comparatorMatrix);

  assert.match(root.textContent, /architectural|not fabricated/i);
  const lensBtns = root.querySelectorAll("[data-lens]");
  assert.equal(lensBtns.length, 4);
  const allRows = root.querySelectorAll("tbody tr").length;
  lensBtns[1].click(); // AI Security lens
  const filteredRows = root.querySelectorAll("tbody tr").length;
  assert.ok(filteredRows > 0 && filteredRows < allRows);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/widgets.test.mjs`  
Expected: FAIL with `ENOENT: no such file or directory, open 'present/widgets.js'`

- [ ] **Step 3: Implement `present/widgets.js`**

Write all 4 zero-dependency interactive widgets using DOM APIs + inline SVG + `escapeHtml` (never injecting raw payload strings unescaped into `innerHTML`; render payload strings via `textContent`):
- `mountDetectionGap`: Segmented `B0`/`B1`/`B2` controls (`data-stage`, `aria-pressed`), inline SVG horizontal stacked flow visual (`Missed Novel Attacks`, `True Positives Escalated`, `Hard-Negative L2 Flood`, `Routine Benign Filtered`), concise expected takeaway box, and top amber `Illustrative Expectation Model — Final Quantitative Metrics Pending Review` banner.
- `mountTrustBoundary`: Clean inline SVG 2-row architectural flow diagram (`Victim .21` → `Wazuh Manager` → `Vector ECS` → `OpenObserve` → `Sigma + UEBA` → `LangGraph Agent` ↔ `Model Gateway` → `Case API + Postgres` → `Human Analyst`) with interactive `B1`–`B6` buttons (`data-boundary`, `aria-pressed`) synchronized with active SVG zone highlighting and a 4-field boundary inspector (`Data Flow`, `Who Controls the Bytes`, `Worst-Case Goal`, `Enforced Control & Ref`).
- `mountDefenseSimulator`: Row 1 (`data-cat`, 5 canonical categories + subtle Feed/KB Poisoning vector note), Row 2 (`data-layer`, `D0`..`D5` defaulting to `D0`), safe generic payload code block rendered with `textContent`, 5-gate visual trace strip (`D1`→`D2`→`D3`→`D4`→`D5`) highlighting active gates, exact stopping gate (or `Bypassed — Expected Attack Success at D0`), programmatic pass/fail predicate from `docs/evaluation.md` §5.2, and expected benign-utility trade-off.
- `mountComparatorMatrix`: 4 lens filter buttons (`data-lens`: `All Criteria`, `AI Security`, `Effectiveness`, `Efficiency & Governance`) + `Highlight STRAXIOM Edge` toggle, semantic capability pills (`Strong`, `Partial / Black-Box`, `Missing`, `Pre-Registered Check`), and explicit honesty footnote at bottom.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/widgets.test.mjs`  
Expected: PASS (4/4 tests passing)

---

### Task 3: Presentation Shell, Interactive Drafting CSS & Controller (`present/index.html`, `present/present.css`, `present/present.js`)

**Files:**
- Create: `present/index.html`
- Create: `present/present.css`
- Create: `present/present.js`
- Test: `tests/present-controller.test.mjs`

**Interfaces:**
- Consumes: `window.STRAXIOM_PRESENT` (`slides-data.js`) and `window.STRAXIOM_WIDGETS` (`widgets.js`).
- Produces:
  - `present/index.html` with mount IDs: `#progressFill`, `#actNav`, `#stage`, `#counterText`, `#prevBtn`, `#nextBtn`, `#overviewBtn`, `#notesBtn`, `#appendixBtn`, `#fullscreenBtn`, `#returnMainBtn`, `#overviewModal`, `#overviewGrid`, `#overviewClose`, `#notesDrawer`, `#notesBody`, `#notesClose`, `#printDeck`, `#appendixBar`.
  - `present/present.js` exposing `window.STRAXIOM_DECK = { goToSlide(n), goToAppendix(n), toggleAppendix(), toggleOverview(force?), toggleNotes(force?), getState(): { mode: "main"|"appendix", index: number, lastMainIndex: number } }` for deterministic testing and console inspection.

- [ ] **Step 1: Write the failing test `tests/present-controller.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createFakeDom } from "./dom-stub.mjs";

function bootPresent(initialHash = "") {
  const html = fs.readFileSync("present/index.html", "utf8");
  const css = fs.readFileSync("present/present.css", "utf8");
  const { document, window } = createFakeDom(initialHash);
  // Build required shell mount nodes matching present/index.html IDs
  const ids = [
    "progressFill", "actNav", "stage", "counterText", "prevBtn", "nextBtn",
    "overviewBtn", "notesBtn", "appendixBtn", "fullscreenBtn", "returnMainBtn",
    "overviewModal", "overviewGrid", "overviewClose", "notesDrawer", "notesBody",
    "notesClose", "printDeck", "appendixBar"
  ];
  for (const id of ids) {
    const el = document.createElement(id.endsWith("Btn") || id.endsWith("Close") ? "button" : "div");
    el.id = id;
    document.body.appendChild(el);
  }
  vm.runInNewContext(fs.readFileSync("present/slides-data.js", "utf8"), { window, document });
  vm.runInNewContext(fs.readFileSync("present/widgets.js", "utf8"), { window, document });
  vm.runInNewContext(fs.readFileSync("present/present.js", "utf8"), { window, document });
  return { html, css, document, window, deck: window.STRAXIOM_DECK };
}

test("initializes to slide-1 on empty or invalid hash (Review Focus #2)", () => {
  const r1 = bootPresent("#slide-99");
  assert.deepEqual(r1.deck.getState(), { mode: "main", index: 0, lastMainIndex: 0 });
  assert.equal(r1.window.location.hash, "#slide-1");

  const r2 = bootPresent("#appendix-2");
  assert.deepEqual(r2.deck.getState(), { mode: "appendix", index: 1, lastMainIndex: 0 });
});

test("keyboard navigation advances slides, respects bounds, and ignores Space on focused buttons (Review Focus #1)", () => {
  const { document, deck } = bootPresent("#slide-1");
  document.dispatchKey("ArrowRight");
  assert.equal(deck.getState().index, 1);

  // Focus inside a widget button: Space must NOT advance slide
  const widgetBtn = document.createElement("button");
  document.activeElement = widgetBtn;
  document.dispatchKey(" ", { target: widgetBtn });
  assert.equal(deck.getState().index, 1);

  // Back to body focus: Space advances
  document.activeElement = document.body;
  document.dispatchKey(" ", { target: document.body });
  assert.equal(deck.getState().index, 2);
});

test("Appendix toggle preserves last main slide and Escape closes overlays before exiting Appendix (Review Focus #3)", () => {
  const { document, deck } = bootPresent("#slide-7");
  assert.equal(deck.getState().index, 6);

  document.dispatchKey("a");
  assert.deepEqual(deck.getState(), { mode: "appendix", index: 0, lastMainIndex: 6 });

  document.dispatchKey("ArrowRight"); // A2
  assert.equal(deck.getState().index, 1);

  // Open notes drawer over A2, then Escape closes notes first
  document.dispatchKey("n");
  assert.equal(document.getElementById("notesDrawer").classList.contains("open"), true);
  document.dispatchKey("Escape");
  assert.equal(document.getElementById("notesDrawer").classList.contains("open"), false);
  assert.equal(deck.getState().mode, "appendix");

  // Second Escape exits Appendix back to Slide 7
  document.dispatchKey("Escape");
  assert.deepEqual(deck.getState(), { mode: "main", index: 6, lastMainIndex: 6 });
});

test("HTML shell and CSS follow Interactive Drafting Canvas tokens and zero external JS CDNs", () => {
  const { html, css } = bootPresent();
  assert.doesNotMatch(html, /cdn\.jsdelivr\.net|mermaid/i, "present/ must be 100% offline-safe with zero JS CDNs");
  assert.match(css, /--bg-canvas:\s*#f6f8fb/i);
  assert.match(css, /--accent-signal:\s*#0d5c9f/i);
  assert.match(css, /--accent-warn:\s*#9a5b00/i);
  assert.match(css, /@media print/);
  assert.match(css, /prefers-reduced-motion/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/present-controller.test.mjs`  
Expected: FAIL with `ENOENT: no such file or directory, open 'present/index.html'`

- [ ] **Step 3: Implement `present/index.html`, `present/present.css`, and `present/present.js`**

- `present/index.html`:
  - Loads Google Fonts (`Space Grotesk`, `Source Sans 3`, `JetBrains Mono`) with system fallback, links `present.css`, includes featherlight `48px` translucent top strip (`STRAXIOM`, `Handbook` link `../`, clickable `#actNav` buttons, quiet `Overview`, `Notes`, `Appendix`, `Fullscreen` controls), `2px` `#progressFill` hairline, `#appendixBar` contextual bar (`Appendix A1 / A2 / A3` switcher pills + `Return to Slide N` button, hidden in main mode), `<main id="stage">` open drafting stage, quiet floating bottom pill dock (`Previous` · `#counterText` · `Next`), `#overviewModal` (12 main cards + 3 appendix cards), `#notesDrawer` (timing, spoken script, demo click cues, mentor Q&A), and `#printDeck` (`@media print` only).
  - Loads `slides-data.js`, `widgets.js`, `present.js` (zero CDN scripts).
- `present/present.css`:
  - Uses exact `straxiom-site` tokens (`#f6f8fb`, `#ffffff`, `#edf2f8`, `#142133`, `#4e607a`, `#0d5c9f`, `#b42318`, `#146c43`, `#9a5b00`, `--radius-sm: 4px`).
  - Implements the 3 web-explainer compositions (`.layout-open`, `.layout-split`, `.layout-bench`), the `20px` subtle drafting-dot grid exclusively on `.figure-plate`, flat high-contrast structural rules (`1px solid var(--border-line)`, zero shadowed SaaS-card grids), clean responsive stacking `< 960px`, `@media print`, and `@media (prefers-reduced-motion: reduce)`.
- `present/present.js`:
  - Renders active slide (main or appendix) + mounts matching interactive widget (for Slides 2, 5, 8, 9) or structured visual plate (for Slides 1, 3, 4, 6, 7, 10, 11, 12, A1, A2, A3).
  - Handles hash sync (`hashchange`), invalid hash recovery → `#slide-1`, keyboard shortcuts (`ArrowRight`, `ArrowLeft`, `Space`, `PageDown`, `PageUp`, `Home`, `End`, `o`, `n`, `a`, `f`, `Escape`), strictly ignoring `Space`/`Enter` when `target` or `activeElement` is a `BUTTON`, `INPUT`, `TEXTAREA`, `SELECT`, or `A`, and `Escape` priority order (`overviewModal` → `notesDrawer` → exit appendix to `lastMainIndex`).
  - Populates `#printDeck` cleanly for PDF export.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/present-controller.test.mjs`  
Expected: PASS (4/4 tests passing)

---

### Task 4: Printable Slide-by-Slide Presentation Materials (`present/PRESENTATION_MATERIALS.md`)

**Files:**
- Create: `present/PRESENTATION_MATERIALS.md`
- Test: `tests/materials.test.mjs`

**Interfaces:**
- Consumes: `present/slides-data.js` (all 12 main slides + 3 appendix slides must stay 1-to-1 aligned in titles, key claims, expected targets, and mentor Q&A).
- Produces: standalone Markdown presentation handbook at `present/PRESENTATION_MATERIALS.md`.

- [ ] **Step 1: Write the failing test `tests/materials.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

test("PRESENTATION_MATERIALS.md covers all 12 main slides and 3 appendix slides with speaker notes and Q&A", () => {
  const md = fs.readFileSync("present/PRESENTATION_MATERIALS.md", "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync("present/slides-data.js", "utf8"), sandbox);
  const { MAIN_SLIDES, APPENDIX_SLIDES } = sandbox.window.STRAXIOM_PRESENT;

  assert.doesNotMatch(md, /Autonomous eXecution/i, "D-041 violation");
  assert.match(md, /Expected Target — For Mentor Review/i);
  assert.match(md, /Working Dev Snapshot/i);

  for (const s of MAIN_SLIDES) {
    assert.ok(md.includes(s.title), `Missing main slide title: ${s.title}`);
  }
  for (const a of APPENDIX_SLIDES) {
    assert.ok(md.includes(a.title), `Missing appendix slide title: ${a.title}`);
  }
  assert.ok((md.match(/### Anticipated Mentor Q&A/g) || []).length >= 12);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/materials.test.mjs`  
Expected: FAIL with `ENOENT: no such file or directory, open 'present/PRESENTATION_MATERIALS.md'`

- [ ] **Step 3: Author `present/PRESENTATION_MATERIALS.md`**

Write a clean, presenter-ready Markdown guide containing:
- Quick presenter cheat sheet (URL route `./present/`, hotkeys `←`/`→`/`O`/`N`/`A`/`F`, ~12-minute pacing table, and reminder of the pure blueprint / expectation-metrics framing).
- **Slides 01–12**, each with exact matching title from `slides-data.js`, timing cue, on-screen visual/interactive demo clicks, spoken script, transition line, and `### Anticipated Mentor Q&A`.
- **Appendix A1–A3** (*Bypass Containment & Remediation*, *Working Dev Snapshot Metrics*, *Future Work & SIEM-Pipeline Research Innovations*), each with exact matching title, when to pull it up during Q&A, spoken talking points, and mentor Q&A.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/materials.test.mjs`  
Expected: PASS (1/1 test passing)

---

### Task 5: Main `/` Handbook Phase 6 Sync & Presentation Link (`index.html`, `styles.css`, `data.js`)

**Files:**
- Modify: `index.html`
- Modify: `styles.css`
- Modify: `data.js`
- Test: `tests/handbook-sync.test.mjs`

**Interfaces:**
- Consumes: existing `app.js` scroll-spy contract (`.nav-link` hrefs MUST be valid `#id` CSS selectors matching sections in `index.html`) and `window.STRAXIOM_DECISIONS` schema in `data.js`.
- Produces: Phase-6-accurate handbook at `/` with `.present-cta` link to `./present/` and `D-043`/`D-044` searchable in the Decision Log.

- [ ] **Step 1: Write the failing test `tests/handbook-sync.test.mjs`**

```js
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

test("index.html reflects Phase 6 Gate 3 PASS and links cleanly to ./present/ without breaking .nav-link scroll-spy (Review Focus #5)", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.match(html, /Phase 6 complete/i);
  assert.match(html, /D-001\.\.D-044|D-001 through D-044/);
  assert.match(html, /href="\.\/present\/"/);

  // Every .nav-link href MUST be an internal #anchor matching an existing id in index.html
  const navMatches = [...html.matchAll(/class="nav-link[^"]*"[^>]*href="([^"]+)"/g)];
  assert.ok(navMatches.length >= 8);
  for (const [, href] of navMatches) {
    assert.ok(href.startsWith("#"), `.nav-link must only use #anchor href, got: ${href}`);
    const id = href.slice(1);
    assert.match(html, new RegExp(`id="${id}"`), `Missing target section #${id}`);
  }
});

test("data.js parses cleanly and includes D-043 and D-044", () => {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync("data.js", "utf8"), sandbox);
  const ids = sandbox.window.STRAXIOM_DECISIONS.map((d) => d.id);
  assert.ok(ids.includes("D-043"), "Missing D-043");
  assert.ok(ids.includes("D-044"), "Missing D-044");
  assert.equal(ids.length, 44);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/handbook-sync.test.mjs`  
Expected: FAIL on `Phase 6 complete`, `./present/`, and missing `D-043`/`D-044`

- [ ] **Step 3: Surgically update `index.html`, `styles.css`, and `data.js`**

- In `index.html`:
  - Update `.status-pill` to `Phase 6 complete · Gate 3 PASS`.
  - Add `<a class="present-cta" href="./present/">Interactive Capstone Presentation</a>` directly inside `.rail-head` (NOT `.nav-link`).
  - Update Thesis box to `D-043` wording, hero metric strip (`10 Rules` verified, `234 Cases` frozen Dataset v1, `5 x 50 x 5` red-team suite, `22 Graphs`), Loop Stages 1–4 `verified`, Telemetry/ECS/Sigma/UEBA section copy (documenting Phase 4 ECS `7/7` tests, Phase 5 custom `pySigma 2.4.0` OpenObserve backend `D-044` + `10/10` fixtures + UEBA v1, and Phase 6 Dataset v1 + `dev` `B0`/`B1` baseline run with `held_out` sealed), Phases 0–6 `Done / Gate PASS`, Phase 7 `Next up`, Decision Log nav & heading `D-001..D-044`, and Stack disk safeguard note (`max_output_size=100M` + `check-stack-disk.sh`).
- In `styles.css`:
  - Add compact `.present-cta` styling in `.rail-head` matching `--accent-signal` and `--radius-sm`.
- In `data.js`:
  - Append `D-043` and `D-044` verbatim from `../straxiom/docs/decisions.md` to `window.STRAXIOM_DECISIONS`, and update Diagram `1.2` Layers 3–5 to `[BUILT]`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/handbook-sync.test.mjs`  
Expected: PASS (2/2 tests passing)

---

### Task 6: Full Suite Verification & Local HTTP Smoke Check

**Files:**
- Verify all files in `straxiom-site/` (no new product files).

- [ ] **Step 1: Run the entire Node test suite**

Run: `node --test tests/*.test.mjs` (from `C:\Users\geral\Documents\code\Projects\cysec\straxiom-site`)  
Expected: PASS across all 5 test files (`slides-data`, `widgets`, `present-controller`, `materials`, `handbook-sync`), `0` failures.

- [ ] **Step 2: Syntax-check all JS assets and run local HTTP `200` smoke verification**

Run a short one-shot Python/Node smoke script starting `http.server` on an ephemeral localhost port, requesting `/`, `/styles.css`, `/data.js`, `/app.js`, `/present/`, `/present/present.css`, `/present/slides-data.js`, `/present/widgets.js`, `/present/present.js`, and `/present/PRESENTATION_MATERIALS.md`, asserting HTTP `200` and non-empty responses, then shutting down cleanly.  
Expected: All 10 routes return `200 OK` and `node --check` passes on every `.js` file.

- [ ] **Step 3: Single-pass diff audit (`ponytail-review`) & handoff to user**

Review `git status` and `git diff` across `straxiom-site` for any unused CSS/JS, accidental acronym expansion, unbadged metrics on Main Deck 1–12, or broken links. Do **not** run `git commit` or `git push` — hand the preview command (`python -m http.server 8080`) and summary to the user for manual review and commit.
