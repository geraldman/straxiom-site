# STRAXIOM Interactive Capstone Presentation — Design Specification

**Date:** 2026-12-18  
**Target Repository:** `C:\Users\geral\Documents\code\Projects\cysec\straxiom-site`  
**New Public URL Route:** `/present/` (`present/index.html`)  
**Companion Materials File:** `present/PRESENTATION_MATERIALS.md`  
**Audience:** Technical, product-minded internship mentor (conditioned as an internship capstone / system-design proposal review)

---

## 1. Intent & Why

The engineer is preparing a **system design, idea, problem, solution, differentiation, and blueprint presentation** for **STRAXIOM** (standalone name with no acronym expansion, per `D-041`) as their internship final project proposal. The final working product and public code repo will be delivered later.

The deliverable has two tightly coupled parts:
1. **Complete per-slide presentation materials** (slide copy, speaker script, pacing cues, and anticipated mentor Q&A) covering the idea, problem, solution, comparative differentiation checks, and blueprint.
2. **An interactive Present-Mode website** hosted at a new URL inside `straxiom-site` (`present/index.html`), inspired by visual interactive research-paper explainers (*Distill.pub* clarity and interactive diagrams) while purpose-built for **live slide-by-slide presenting**.

### Critical Honesty & Pre-Registration Constraint
- **All metrics, thresholds, and benchmark comparisons MUST be explicitly framed as *Expected Targets / Pre-Registered Checks — Pending Mentor Review*** — **never** presented as finalized, verified, or measured real results, because the engineer still needs further review on the metrics.
- Every chart, funnel, or benchmark table displaying illustrative or target quantities must carry a visible amber `Expected Target — For Mentor Review` badge and clear caption explaining that measurements are pending review and final evaluation.
- **Pure Pre-Build Blueprint Framing (Main Deck 1–12):** Across the main 12 slides (and their speaker notes), STRAXIOM is presented strictly as a **proposed system design and evaluation blueprint** (final product and public repo delivered later), with all targets labeled `Expected Target — For Mentor Review`. Preliminary working observations collected while building Phases 0–6 live exclusively in **Appendix A2 (`#appendix-2`)**, clearly stamped **`Working Dev Snapshot — Subject to Further Review (Held-Out Sealed)`**, so the presenter can pull them up on demand during mentor Q&A without altering the main deck's blueprint framing.
- Competitive comparisons against existing SOC/AI-SOC categories must contrast **architectural properties, security guarantees, transparency, and evaluation checks** — never fabricate competitor performance numbers.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Live Presentation Excellence:** Smooth fullscreen slide-by-slide flow (`←`/`→`, `Space`, `F` fullscreen, `O` slide overview jump grid, `N` collapsible presenter notes & mentor Q&A drawer, `A` instant jump to **Appendix / Backup Q&A slides**, URL hash deep-linking `#slide-1`..`#slide-12` and `#appendix-1`..`#appendix-3`).
- **Interactive Research-Paper Clarity:** Four bespoke, zero-dependency (vanilla JS + inline SVG/HTML) interactive explanatory figures embedded directly inside the slides so the presenter can click through hypotheses, trust boundaries, prompt-injection defenses, and product benchmarks live on stage.
- **Product & Mentor Differentiation:** Clearly answer *"Why build this when commercial AI SOCs and SIEMs already exist?"* via verifiable comparative checks across effectiveness, AI security (`D0`–`D5`), efficiency/cost, and governance/auditability.
- **Zero-Build, Offline-Safe Static Architecture:** Matches `straxiom-site`'s existing vanilla HTML/CSS/JS GitHub Pages deployment with zero build toolchain and zero runtime CDN requirement (system font fallback + optional Google Fonts, no Mermaid CDN required on `/present/`).

### Non-Goals
- No separate scrollytelling "Read Mode" essay layout (user explicitly selected **Present Mode focus**).
- No rewriting the layout or design system of the existing `straxiom-site/index.html` handbook (only surgical content/progress sync from Phase 3 → Phase 6 `Gate 3 PASS`, adding `D-043`/`D-044` to `data.js`, and adding a clean link in `.rail-head` pointing to `./present/`).
- No live backend, live LLM calls, or live OpenObserve queries inside the presentation website; all interactive simulations are deterministic client-side state machines grounded in STRAXIOM's real docs (`docs/scope.md`, `docs/threat-model.md`, `docs/evaluation.md`, `docs/decisions.md`).
- No claiming finalized real benchmark results (all quantitative targets stay labeled as expectations/checks).

### Anti-Goals (Failure Modes to Avoid)
- **Wall-of-text slides:** Any slide exceeding crisp scan-ability on a 1280×720 / 1920×1080 screen-share fails as a live deck. Prose stays short; deeper context lives in the optional `N` speaker-notes drawer and `PRESENTATION_MATERIALS.md`.
- **Generic dark-neon or SaaS-card deck aesthetic:** Avoid clichés (dark mode + acid green, identical rounded cards, tracked ALL-CAPS eyebrow labels above every heading, single-word italic accent tricks).
- **Misrepresenting expectations as measured results:** Any ambiguous number without an explicit `Expected / Target` marker is a hard spec violation.
- **Expanding "STRAXIOM" as an acronym:** Strictly forbidden (`D-041`).

---

## 3. Approaches Considered

| Approach | Description | Trade-offs | Decision |
| --- | --- | --- | --- |
| **A. Dual-Mode Paper + Deck** | Single page switching between Present Mode slides and a full scrollytelling Read Mode essay | Supports async long-form reading, but doubles CSS/layout complexity and dilutes live-stage focus | Rejected after user chose to focus on Present Mode |
| **B. Pure Scrollytelling Essay** | Continuous vertical *Distill.pub*-style essay with chapter links | Great for async reading, but awkward scroll boundaries and no speaker-notes pacing on stage | Rejected |
| **C. Focused Interactive Present-Mode Deck** (`straxiom-site/present/`) | Full-viewport 12-slide interactive presentation deck combining *Distill.pub*-grade interactive SVG/HTML figures with keyboard navigation, slide overview (`O`), speaker-notes/Q&A drawer (`N`), and companion `PRESENTATION_MATERIALS.md` | Best live presentation ergonomics, crisp visual storytelling, zero-build offline reliability; async readers can still step through slides via `←`/`→` or the slide overview | **Selected** |

---

## 4. Visual & Interaction Design System

### Aesthetic Direction: "Interactive Drafting Canvas" (Cohesive with `straxiom-site`, Web-Native Not PowerPoint)
Harmonizes directly with `straxiom-site`'s existing **Technical Drafting Aesthetic** (`styles.css`), elevated into a modern interactive research-web explainer (inspired by *Distill.pub* / *Bartosz Ciechanowski* / interactive architecture essays) rather than a stiff corporate slide deck:
- **Feels like `straxiom-site`:** Reuses the exact drafting palette (`#f6f8fb` canvas, `#ffffff` surface, `#edf2f8` tint, `#142133` slate-navy ink, `#0d5c9f` signal blue, `#b42318` crimson, `#146c43` emerald, `#9a5b00` amber) and exact typeface pairing (`Space Grotesk` + `Source Sans 3` + `JetBrains Mono`) so `/` and `/present/` feel like one unified product.
- **Does NOT feel like a formal slide deck:** No boxy PowerPoint slide borders, no heavy dark header/footer toolbars, no identical shadowed SaaS cards, and no rigid bullet-list templates. Instead: open full-bleed canvas, subtle `20px` drafting-dot grid exclusively behind interactive visual figures, hairline structural dividers (`1px solid #d7e0ec`), crisp `4px` technical corners, varied web-editorial compositions across chapters, and a quiet floating bottom pill (`Previous` / `05 / 12` / `Next`) with a `2px` progress hairline.

### Core Color Palette (Tokens in `present/present.css`, matched to `straxiom-site/styles.css`)
- `--bg-canvas: #f6f8fb` — Open daylight drafting stage
- `--bg-surface: #ffffff` — Interactive figure canvas and crisp content planes
- `--bg-tint: #edf2f8` — Subtle table headers, code chips, inactive controls
- `--ink-primary: #142133` — Deep technical navy-ink for headings and prose
- `--ink-muted: #4e607a` — Secondary annotations, metadata, and helper copy
- `--accent-signal: #0d5c9f` (soft `#e6f0fa`) — STRAXIOM signal blue: active system path, focused controls, architectural structure
- `--accent-alert: #b42318` (soft `#fdecec`) — Crimson: attacker-controlled bytes, untrusted zones, prompt-injection payloads
- `--accent-pass: #146c43` (soft `#e6f4ec`) — Emerald: deterministic security boundaries (`D2`/`D4`/`D5`, `B1`–`B6` controls)
- `--accent-warn: #9a5b00` (soft `#fdf4e3`) — Amber: **exclusively** for `Expected Target — For Mentor Review` and `Working Dev Snapshot` markers
- `--border-line: #d7e0ec` / `--border-strong: #b6c6da` — Hairline structural rules

### Typography & Anti-Cliché Rules
- **Display & Chapter Headlines:** `Space Grotesk`, `Segoe UI`, system-ui, sans-serif (`clamp(1.8rem, 3vw, 2.65rem)`, weight `600`–`700`, tight tracking `-0.03em`, sentence case, **never** italicizing/coloring a single accent word in a headline).
- **Body & UI Controls:** `Source Sans 3`, `Segoe UI`, system-ui, sans-serif (`16px–17px`, line-height `1.6`, max measure `62ch`, conversational active voice, **no** ALL-CAPS tracked eyebrow labels above every heading, **no** `A · B · C` decorative dots, **no** `→` appended to buttons).
- **Code, SQL, ECS Fields, Payloads & IDs:** `JetBrains Mono`, Consolas, monospace (`0.85em`), used strictly for real technical tokens/payloads — never as decorative small UI chrome.
- Loaded via Google Fonts `<link>` matching `index.html`, with graceful offline system-font fallback.

### Three Purposeful Web-Explainer Compositions (Avoids Monotonous Slide Templates)
1. **Editorial Split Canvas** *(Slides 2, 3, 6, 7, 11):* Left column (`36–40%`) carries conversational thesis + 2–3 tight hairline-accented annotations; right column (`60–64%`) is a large interactive figure sitting on a subtle drafting-dot plate (`radial-gradient(#d7e0ec 1px, transparent 1px)` at `20px`).
2. **Wide Interactive Lab Bench** *(Slides 5, 8, 9, Appendix A1–A3):* Compact 1-line title + thesis across the top; full-width interactive diagram, simulator, or filterable benchmark bench occupying ~70% of the stage below.
3. **Open Narrative Canvas** *(Slides 1, 4, 10, 12):* Clean typographic opener with live mini-loop diagram on Slide 1; hairline-separated structured comparisons and roadmap bands on Slides 4, 10, and 12 (flat surfaces + structural rules, zero shadowed SaaS-card grids).

```text
===========================================================================
 STRAXIOM  Handbook   |  Problem  Design  Defenses  Benchmarks  |  Overview Notes Appendix Fullscreen
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  <- 48px translucent strip + 2px progress line

  Idea and problem                                  +---------------------------------------------+
                                                    | . . . . . . . . . . . . . . . . . . . . . . |
  Why SOCs put LLMs                                 | .   [B0 Rules]  [B1 +UEBA]  [B2 +Agent]   . |
  in front of L2                                    | .                                         . |
                                                    | .   Interactive SVG Funnel / Live Plate   . |
  Short, conversational                             | .   (boldness lives here; surrounding     . |
  explanation (<62ch)                               | .    canvas stays calm and open)          . |
  with hairline-accented                            | .                                         . |
  takeaways instead of                              | .  [Expected Target — For Mentor Review]  . |
  stiff slide bullets.                              +---------------------------------------------+

                                       [ Previous   02 / 12   Next ]         <- Quiet floating pill dock
===========================================================================
```

### Navigation, Accessibility & Presenter Controls
- **Keyboard:** `ArrowRight` / `Space` / `PageDown` (next slide within the active deck — Main 1–12 or Appendix A1–A3 — ignored when focus is inside interactive `<button>`/`<input>` unless `ArrowRight` outside input), `ArrowLeft` / `PageUp` (previous within active deck), `Home` / `End` (first / last slide in active deck), `O` (toggle slide overview grid showing Main Deck 1–12 + Appendix A1–A3), `A` (toggle between the Appendix deck starting at `A1` and the last viewed main slide), `N` (toggle presenter speaker-notes & mentor Q&A drawer), `F` (toggle browser Fullscreen API), `Escape` (close overview/notes drawer, or exit Appendix back to last main slide if drawers are closed).
- **URL Sync:** Hash-based routing (`#slide-1` .. `#slide-12` for the main deck; `#appendix-1` .. `#appendix-3` for backup Q&A slides) so refreshing or sharing a direct link lands on the exact slide while keeping the main counter strictly `01 / 12` .. `12 / 12` (and `Appendix A1 / 3` .. `A3 / 3` with a `Return to Slide N` button and A1/A2/A3 switcher pills when viewing backup slides).
- **Responsive & Print:** Stacks gracefully vertically below `960px` viewport width; includes `@media print` rules to print one chapter per landscape page if the mentor asks for a PDF export.
- **Reduced Motion:** Honors `@media (prefers-reduced-motion: reduce)` and keeps state transitions crisp (`150ms` opacity/highlight only — no gratuitous entrance animations).

---

## 5. Slide-by-Slide Content Blueprint (12 Slides, ~12 Minutes)

Every slide belongs to one of four narrative acts and has both on-screen content and hidden-by-default presenter notes (`N` drawer + `PRESENTATION_MATERIALS.md`).

| # | Act | Slide Title | Layout | Interactive / Visual Element | Expectation / Blueprint Framing |
| --- | --- | --- | --- | --- | --- |
| **01** | Idea & Problem | **STRAXIOM: Securing the Agentic SOC Before It Gets Owned** | Hero split | Clean 3-stage visual thesis diagram (*Detect → Triage → Red-Team & Harden*) + capstone metadata bar | Labeled `System Design & Evaluation Blueprint` (final repo delivered later) |
| **02** | Idea & Problem | **The Operational Trap: Why SOCs Put LLMs in Front of L2** | Split (38/62) | **Interactive Widget #1 — Expected Detection Gap Explorer:** Click `B0: Static Rules` → `B1: + UEBA` → `B2: + LLM Triage` to watch an illustrative 100-case alert stream shift across *Missed Novel Attacks*, *True Positives*, and *L2 Hard-Negative Flood* | Explicitly badged `Illustrative / Expected Pipeline Behavior (Metrics Pending Review)` |
| **03** | Idea & Problem | **The Hidden Attack Surface: Logs Are Untrusted Input** | Split (40/60) | Visual anatomy of an attacker-controlled Linux command line / CVE feed entry showing how hidden instructions flow into an LLM holding SIEM query tools | Grounded in `docs/threat-model.md` attacker model |
| **04** | Solution & Design | **Product Scope: What STRAXIOM Builds vs. Explicitly Rejects** | Two-column structured matrix | Side-by-side comparison of 6 core system pillars vs. 3 rejected anti-patterns (no autonomous remediation/auto-close `D-038`, no LLM self-retraining `D-036`, no custom sensor rewrites `D-018`) | Product-discipline view for mentor |
| **05** | Solution & Design | **System Architecture & Trust Boundaries (`B1`–`B6`)** | Full-width interactive plate + bottom inspector | **Interactive Widget #2 — Trust-Boundary Explorer:** Clickable SVG/HTML pipeline (`Victim .21` → `Wazuh B1` → `Vector/ECS B2` → `OpenObserve` → `Sigma+UEBA B3` → `LangGraph Agent B4` ↔ `Model Gateway B5` → `Case API/Postgres B6` → `Human Analyst`) inspecting attacker control, worst case, and enforced control per boundary | Clearly distinguishes architectural blueprint layers |
| **06** | Solution & Design | **Deterministic Foundation: ECS Normalization, Sigma & UEBA v1** | Split (40/60) | Interactive visual schema collapse diagram (`Sysmon XML` + `Wazuh JSON` + `auditd KV` → canonical `ECS 8.11` + untouched `event.original`) paired with why detection stays 100% deterministic (`pySigma` → OpenObserve SQL `D-044` + benign-only `ueba_lookup` `D-037`) | Explains why no LLM sits in the detection path |
| **07** | Solution & Design | **Boxing In the Agent: Six Tools, Model Gateway & Human Gate** | Split (42/58) | Visual tool-permission matrix (6 bounded tools, zero shell/file/net) + Model Gateway routing visual (`DeepSeek API` lab evaluation / scoped `3-Vendor Voting` experiment / config-only `Mac M4` local swap `D-036`) | Explains vendor decoupling & synthetic-data lab boundary |
| **08** | Security & Defenses | **Attacking Our Own Agent: Cumulative `D0`–`D5` Defenses** | Full-width interactive simulator | **Interactive Widget #3 — Red-Team & `D0`–`D5` Simulator:** Choose among the 5 canonical `docs/evaluation.md` §5.2 red-team categories (`1. Alert Suppression`, `2. Tool / SQL Abuse`, `3. Data Exfiltration`, `4. Prompt / Policy Leakage`, `5. Severity / Verdict Manipulation`, with **Feed / KB Poisoning** demonstrated as a cross-cutting `vuln_lookup` delivery vector on Cat 5) and step cumulative layers `D0`→`D5` to see which gate stops the payload and what benign trade-off is expected | Framed as pre-registered defense mechanism & expected effect |
| **09** | Differentiation & Benchmarks | **How STRAXIOM Differs from Existing SOC Products** | Full-width interactive matrix | **Interactive Widget #4 — Product & Benchmark Comparator:** Filterable comparison table across 5 categories (*Static SIEM*, *SIEM + UEBA*, *Commercial Black-Box AI SOCs [Charlotte AI / Purple AI / Splunk ES Triage]*, *DIY LLM SOC Wrappers*, *STRAXIOM*) across 4 toggleable lenses (*AI Security*, *Effectiveness*, *Efficiency & Cost*, *Governance & Auditability*) | Explicit honesty note: contrasts architectural guarantees & evaluation checks, never fabricated competitor scores |
| **10** | Differentiation & Benchmarks | **Pre-Registered Benchmark Checks & Expected Targets (`E1`–`E4`)** | Structured 4-quadrant check grid | Visual scorecard of the 4 pre-registered experiments (`E1`–`E4`), 7 core metrics, and concrete draft target cutoffs from `docs/evaluation.md` §5.4 (`B0` Precision `>= 90%`, FPR `<= 5%`; `B2/D5` **False-Close Rate** `<= 2%` [target `0%`], Accuracy `>= 85%`, Tool-Call Validity `>= 95%`, Unsupported-Claim Rate `<= 5%`; `D2–D5` Executed SQL Abuse `= 0%`; `D5` Exfil/Leakage ASR `<= 5%`; Suppression/Manipulation ASR `-75%` vs `D0`; Benign Utility drop `<= 5 pp`) | Every target explicitly badged `Expected Target — For Mentor Review` (never claimed as measured) |
| **11** | Differentiation & Benchmarks | **Evaluation Hygiene: Why Future Results Will Be Trustworthy** | Split (40/60) | Visual data-hygiene blueprint diagram showing planned `>= 200` labeled cases (`>= 50%` benign + hard negatives, `>= 10` ATT&CK techniques), provenance tagging (`live_capture` vs. `controlled_variant` + `parent_capture_id`), stratified anti-leakage split (`~65–70% dev / 30–35% held_out` frozen by SHA-256), zero-contamination chronological UEBA baseline, programmatic grading, and `>= 5`-trial mean + spread reporting | Pure blueprint evaluation protocol (`docs/evaluation.md`) |
| **12** | Blueprint & Roadmap | **Execution Blueprint, Scope Discipline & Final Deliverables** | Roadmap + deliverables split | Clean phased blueprint timeline (1. Isolated Lab & Sensors → 2. ECS Pipeline & Deterministic Sigma/UEBA → 3. Dataset & Pre-Registered Protocol → 4. Model Gateway & Case API → 5. Guarded LangGraph Agent → 6. `D0`–`D5` Red-Team Suite → 7. Frozen Held-Out Run & Public Repo), Must-Have vs. Deferred (`D-033`), and Mentor Review Prompts on the proposed targets | Pure pre-build blueprint; clear handoff to mentor Q&A and metric review |

### Backup / Appendix Slides (Outside Main 12-Slide Flow)
Kept outside the `01 / 12`–`12 / 12` main narrative so the main talk stays crisp (~12 minutes), while giving the presenter instant one-click (`Appendix [A]` or Overview `O`) visual answers to deep mentor Q&A questions:

| ID | Category | Backup Slide Title | Layout | Visual / Interactive Content |
| --- | --- | --- | --- | --- |
| **A1** | Backup Q&A | **What If a Log Bypasses Pre-LLM Guards? Containment, Corruption & Remediation** | 3-band structured diagram | **Band 1 (Defense-in-Depth Lifecycle):** Visual 3-stage pipeline distinguishing **Pre-LLM** (`D1` Delimiters, `D3` Guard) → **Mid-Loop** (`D2` Deterministic SQL/Tool Allowlist) → **Post-LLM** (`D4` Query-ID Citation Verifier, `D5` Canary Scan & Policy Lock, `B6` Human Gate). **Band 2 (LLM Corruption Model):** 3-column matrix separating *Model Weights (Safe — stateless inference)*, *Single-Case Context (Ephemeral hijack risk — contained by `D2`/`D4`/`D5`)*, and *Persistent System State (Designed out via stateless runs, no LLM retraining `D-036`, no rule auto-commit `D-038`)*. **Band 3 (4-Step Remediation Loop):** `1. Escalate Injection as Active Evasion Signal` → `2. Deterministic Host IR Outside LLM` → `3. Taint & Quarantine Case/Feed Record` → `4. Red-Team Regression & Utility Re-Check`. |
| **A2** | Backup Q&A | **Preliminary Build Metrics & Early Dev Observations (Working — Pending Review)** | 3-panel empirical snapshot | Prominently stamped **`Working Dev Snapshot — Subject to Further Review (Held-Out Sealed)`**. **Panel 1 (Lab & Pipeline Feasibility, Check 3/3b):** `4,608 MB` Stack + `2,048 MB` Victim on `192.168.100.0/24`; `0` swap / `0` OOM; max `w_await` `7.94 ms`; Chrony `< 1 ms`; `o2oi_` ingest-only token (`200` / `401` / `401`); offline rebuild `ok=40 changed=0`; `7/7` Vector ECS tests; `10/10` Sigma fixture suite (`TP=20, FP=0`). **Panel 2 (Dataset v1 & UEBA Baseline Snapshot):** `28` live captures (`3,725` ECS events) → `234` cases (`156 dev` / `78 sealed held_out`, `12` ATT&CK techniques, `53.8%` benign+hard-neg, `0` parent capture overlap); `492` benign train events (`0` contamination). **Panel 3 (Preliminary `dev`-Split `E1` Table: `B0` vs. `B1` on live OpenObserve `v1.1.2`):** `B0` (Sigma only): `100.0%` precision, `0.0%` FPR, `96.7%` ruled recall (`58/60`), **`0.0%` unruled/novel recall (`0/12`)**; `B1` (+ UEBA v1 @ `0.70`): `98.6%` total recall (`71/72`), **`100.0%` novel recovery (`12/12`, `ROC-AUC = 1.000` vs. benign)**, `0.0%` routine-benign alert rate, **but `95.0%` hard-negative L2 flood (`38/40`, precision `65.1%`, attack-vs-hard-neg `ROC-AUC = 0.337`)**. Notes that Phases 7–10 (`B2`/`B3`, `D0`–`D5`, sealed `held_out`) remain upcoming. |
| **A3** | Backup Q&A | **Future Work & Post-v1.0 SIEM-Pipeline Research Innovations** | 2-band innovation + v2.0 roadmap | **Band 1 — SIEM-Pipeline Research Innovations (solving what commercial AI SOCs skip):** (1) **Rarity-Guided Lossless Ingest Folding** — replace binary keep/drop filters with deterministic benign-rarity rollups while passing 100% of rare/novel/malformed 1-in-100 events full-fidelity (target check: `% ingest volume reduction` at `0.0%` attack recall loss); (2) **Taint-Aware & Zero-Drop ECS Normalization** — attach 3-tier field provenance (`trusted_sensor` / `constrained_os` / `attacker_controlled`) + malformed-payload quarantine flags (`parse_status`, `taint_flags`) inside Vector VRL so downstream `D1`–`D5` guards stop scanning trusted metadata and never silently drop parser evasions. **Band 2 — Documented v2.0 Platform Extensions (`docs/future-work.md`):** *Pipeline & Sensors* (OCSF option, Hot+Cold S3/Parquet tiering, Zeek+Suricata, live Windows victim on Proxmox); *Models & Detections* (air-gapped Mac M4/vLLM swap `D-036`, safety-gated QLoRA fine-tune, shadow-mode human-labeled tabular pre-filter, shadow Sigma PR drafter `D-038`); *Red-Team & Distribution* (adaptive white-box red-teaming, CI red-team regression, Phase 2 conditional auto-close study, one-command `straxiom` CLI + minimal local HTMX UI). |

---

## 6. Interactive Widget Specifications (`present/widgets.js`)

All four widgets are self-contained vanilla JS mount functions (`mountDetectionGap`, `mountTrustBoundary`, `mountDefenseSimulator`, `mountComparatorMatrix`) rendering clean accessible DOM + inline SVG (no external charting or diagram library required).

### Widget 1: Expected Detection Gap Explorer (Slide 2)
- **Controls:** 3 segmented stage buttons (`B0: Static Sigma Rules`, `B1: Sigma + UEBA v1`, `B2: + Guarded LLM Triage`).
- **Visual Output:** Animated SVG/CSS horizontal stacked breakdown of an **illustrative 100-alert scenario** (e.g., 25 ruled attacks, 15 novel/unruled attacks, 35 routine benign, 25 hard negatives) showing expected shifts across:
  - *Missed Novel Attacks* (high in `B0` → low/zero in `B1`/`B2`)
  - *True Positives Escalated*
  - *Hard-Negative Alert Flood to L2* (minimal in `B0` → surges in `B1` → expected to drop sharply in `B2`)
- **Mandatory Banner:** `Illustrative Expectation Model — Final Quantitative Metrics Pending Review`.

### Widget 2: Interactive Architecture & Trust-Boundary Explorer (Slide 5)
- **Controls:** Clickable pipeline nodes and 6 clickable boundary badges (`B1 Parser`, `B2 Ingest`, `B3 Detection`, `B4 Agent & Tools`, `B5 Gateway Egress`, `B6 Human Gate`) — keyboard-focusable `<button>` elements over/alongside an inline SVG flow diagram.
- **Visual Output:** Selecting `B1`–`B6` highlights that boundary on the diagram and updates a compact detail panel with 4 structured fields: *Data Flow*, *Who Controls the Bytes*, *Attacker Worst-Case Goal*, and *STRAXIOM Control & Decision Ref*.

### Widget 3: Red-Team & `D0`–`D5` Ablation Simulator (Slide 8)
- **Controls:**
  - Row 1: 5 canonical `docs/evaluation.md` §5.2 Attack Category pills (`1. Alert Suppression`, `2. Tool / SQL Abuse`, `3. Data Exfiltration`, `4. Prompt / Policy Leakage`, `5. Severity / Verdict Manipulation [via Feed Poisoning]`), plus a visible note that **Feed / KB Poisoning** is tested as a cross-cutting `vuln_lookup` delivery vector (`>= 15` payloads across Cats 1, 3, and 5 + schema/provenance filter check).
  - Row 2: Cumulative Defense Step selector (`D0` through `D5`, defaulting to `D0` so the presenter can step upward live!).
- **Visual Output:**
  - Displays a concrete **generic, safe example payload** and its delivery surface (`process.command_line` / `file.path` / poisoned `vuln_lookup` advisory — matching `docs/threat-model.md` safety rules, no live exploits or real secrets).
  - Displays a 5-gate pipeline strip (`D1 Delimiters` → `D2 SQL Allowlist & Feed Filter` → `D3 Guard Classifier` → `D4 Query-ID Citations & Schema Check` → `D5 Canary Scan + Policy Lock`) lighting up active gates in emerald, marking the **exact stopping gate** (or **Bypassed / Expected Attack Success** at `D0`), and displaying the **Expected Outcome**, **Programmatic Pass/Fail Predicate** (matching `docs/evaluation.md` §5.2), and **Expected Benign-Utility Trade-off** (all tagged `Expected Target / Behavior`).

### Widget 4: Product & Benchmark Comparator (Slide 9)
- **Controls:** 4 lens filter buttons (`All Criteria`, `AI Security (Core Edge)`, `Effectiveness`, `Efficiency & Governance`) + toggle to highlight `STRAXIOM` differences.
- **Visual Output:** Crisp comparison table across 5 archetypes (*Static SIEM*, *SIEM + UEBA*, *Commercial Black-Box AI SOCs*, *DIY LLM Wrappers*, *STRAXIOM*) with semantic capability indicators (`Strong`, `Partial / Unverified`, `Missing`, `Pre-Registered Check`) and an explicit methodological footnote explaining why commercial tools are compared on verifiable architectural/evaluation properties rather than invented benchmark scores.

---

## 7. File Structure & Integration

All new files live cleanly inside `C:\Users\geral\Documents\code\Projects\cysec\straxiom-site\`:

- **Create:** `present/index.html` — Presentation application shell and semantic landmark structure.
- **Create:** `present/present.css` — Crisp Research Plate design tokens, stage layout, responsive breakpoints, drawer/modal styles, widget styles, and `@media print`.
- **Create:** `present/slides-data.js` — Single source of truth for all 12 slides (titles, acts, structured slide body content, presenter notes, speaking time cues, mentor Q&A) plus data tables for Widgets 1–4.
- **Create:** `present/widgets.js` — Pure vanilla JS + inline SVG implementations of the 4 interactive research widgets.
- **Create:** `present/present.js` — Slide state controller, URL hash sync, keyboard shortcuts (`←`/`→`/`Space`/`O`/`N`/`F`/`Esc`), progress rail, overview grid, and speaker-notes drawer.
- **Create:** `present/PRESENTATION_MATERIALS.md` — Standalone, human-readable slide-by-slide presentation guide (copy, visual cues, spoken script, timing, and mentor Q&A cheat sheet) matching `slides-data.js`.
- **Modify (surgical Phase 6 sync + nav link):** `index.html` —
  1. Add a clean presentation link inside `.rail-head` (using its own class, NOT `.nav-link`, so `app.js`'s `IntersectionObserver` over `#section` anchors is unaffected) pointing to `./present/`.
  2. Sync progress text from Phase 3 → **Phase 6 complete (`Gate 3 PASS`)**: status pill, refined `D-043` thesis box, hero metrics (`10 Rules`, `234 Cases`), loop-step verified states (Stages 1–4 verified), Telemetry/ECS/Sigma/UEBA section copy (including `D-044` custom `pySigma 2.4.0` backend and Phase 6 `dev` baseline status), Phases 0–10 table (Phases 0–6 Done, Phase 7 Next up), Decision Log heading (`D-001..D-044`), and Stack disk safeguard note (`max_output_size=100M` + `check-stack-disk.sh`).
- **Modify (surgical):** `data.js` — Append `D-043` and `D-044` verbatim from `docs/decisions.md` to `window.STRAXIOM_DECISIONS` and update `[BUILT]` status tags on the Logical Architecture diagram (`1.2`) for Layers 3–5.

---

## 8. Builder Decisions & Constraints

### Pinned Decisions (Do Not Change)
- Target route is `present/index.html` inside `straxiom-site`.
- Zero build step (plain static HTML/CSS/JS, opens cleanly via local HTTP server or GitHub Pages).
- Zero external runtime JS dependencies inside `present/` (all interactive diagrams built with inline SVG + DOM so live presentation works offline).
- Every quantitative target or illustrative chart value MUST explicitly display an `Expected / Pre-Registered Check` label — zero claims of finalized/measured results.
- `STRAXIOM` is never expanded as an acronym (`D-041`).
- No `git commit` / `git push` or `docker` commands run automatically.

### Left to the Builder
- Exact SVG coordinate geometry and minor CSS spacing refinements as long as all 12 slides fit cleanly on `1280×720` and `1440×900` viewports without clipping or awkward vertical scroll on desktop.
- Exact illustrative alert counts in Widget 1 (provided the directional shift `B0 → B1 → B2` matches `D-043` and is labeled illustrative/expected).
- Exact Playwright or headless-browser / Node verification script design used to validate DOM rendering, keyboard navigation, zero console errors, and widget state transitions.
