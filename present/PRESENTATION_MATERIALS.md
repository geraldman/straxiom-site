# STRAXIOM Capstone Proposal — Printable Presentation Guide

**Deck Route:** `./present/` (hash links `#slide-1`..`#slide-18`, `#appendix-1`..`#appendix-3`)  
**Format:** 12-Minute Technical Capstone Blueprint Walkthrough (18 Focused Main Slides) + On-Demand Backup Q&A (`A1`–`A3`)  
**Audience:** Technical, product-minded internship mentor  
**Offline Safety:** 100% static local HTML/CSS/JS with zero runtime CDN JS dependencies (preview locally with `python -m http.server 8080` and open `http://localhost:8080/present/`).

---

## Presenter Quick Cheat Sheet

### Keyboard Hotkeys (`./present/`)

| Key | Action | Presenter Note |
|---|---|---|
| `←` / `→` | Previous / Next slide (`PageUp`/`PageDown`, `Home`/`End` also work) | Dedicated slide navigation — never conflicts with interactive controls. |
| `Space` | Step through interactive buttons on the current slide | Steps `B0→B1→B2` (Slide 2), `Full view→B1..B6→Full view` zoom (Slide 5), `D0→D5` & categories (Slide 12), and comparison lenses (Slide 13) without leaving the slide. |
| `O` | Toggle Overview Grid | Shows all 18 Main Slides + 3 Backup Appendix slides for instant jumps. |
| `N` | Toggle Speaker Notes Drawer | Displays timing cue, demo click cue, spoken script, and Q&A right beside the canvas. |
| `A` | Toggle Backup Appendix (`A1`–`A3`) | Remembers your current Main Slide `K`; pressing `A` again returns straight to Slide `K`. |
| `F` | Toggle Fullscreen | Clean full-viewport drafting stage. |
| `Esc` | Layered Close / Return | Closes Overview or Notes drawer first; once overlays are closed, exits Appendix back to your last Main Slide. |

### Honesty & Framing Rules (Read Before Presenting)

1. **Pure Pre-Build Blueprint on Main Deck (Slides 01–18):** Present the main 18 slides strictly as a pre-build system design and pre-registered evaluation proposal. Every chart, threshold, and metric on Slides 1–18 is explicitly badged **`Expected Target — For Mentor Review`** or **`Illustrative Expectation Model — Final Quantitative Metrics Pending Review`**. Never claim finalized real results during Slides 1–18.
2. **Early Build Observations Isolated in Appendix A2 (`#appendix-2`):** Only pull up early Phase 0–6 working observations if the mentor explicitly asks about implementation progress, and lead with the amber stamp: **`Working Dev Snapshot — Subject to Further Review (Held-Out Sealed)`**.
3. **Project Naming (`D-041`):** `STRAXIOM` is a standalone project name and must **never** be expanded as an acronym.
4. **Print / PDF Backup:** Open `./present/` and press `Ctrl+P` (`@media print` renders all slides cleanly without overlay chrome) or print this Markdown handbook directly.

### 12-Minute Pacing Summary

| Slide | Act | Title | Visual / Widget | Target | Cumulative |
|---|---|---|---|---|---|
| **01** (`#slide-1`) | Problem | STRAXIOM: Securing the Agentic SOC Before It Gets Owned | 3-stage Thesis Strip | `~0:40` | `0:40` |
| **02** (`#slide-2`) | Problem | The Operational Trap: Why SOCs Put LLMs in Front of L2 | **Widget 1:** Detection Gap Explorer (`B0`→`B1`→`B2`) | `~1:00` | `1:40` |
| **03** (`#slide-3`) | Problem | The Hidden Attack Surface: Logs Are Untrusted Input | Injection Anatomy Plate | `~0:45` | `2:25` |
| **04** (`#slide-4`) | Design | Product Scope: What STRAXIOM Builds vs. Explicitly Rejects | 6 Pillars vs. 3 Anti-Patterns Matrix | `~0:45` | `3:10` |
| **05** (`#slide-5`) | Design | System Architecture & Trust Boundaries (B1–B6) | **Widget 2:** Trust-Boundary Explorer (`B1`–`B6`) | `~1:10` | `4:20` |
| **06** (`#slide-6`) | Design | Deterministic Foundation: ECS Normalization, Sigma & UEBA v1 | ECS Pipeline Plate | `~0:45` | `5:05` |
| **07** (`#slide-7`) | Design | Least-Privilege Agent Tooling: Six Bounded Tools | 6-Tool Permission Table (`toolsTable`) | `~0:40` | `5:45` |
| **08** (`#slide-8`) | Design | Model Gateway & Mandatory Human Gate (D-036, D-038) | 3-Route Gateway & Postgres Human Gate (`gatewayHumanGate`) | `~0:40` | `6:25` |
| **09** (`#slide-9`) | Design | SOC Operating Model: L1 Assist, L1 Sign-Off & L2 Escalation | 3-Role SOC Swimlane Plate (`socWorkflow`) | `~0:45` | `7:10` |
| **10** (`#slide-10`) | Defenses | How D0–D5 Works: Layered Defenses Around the Agent | Layered Defense Architecture (`defenseArchitecture`) | `~0:55` | `8:05` |
| **11** (`#slide-11`) | Defenses | How Red-Teaming Works: Trigger, Scope & SIEM Impact | 4-Step Harness & SIEM Impact Plate (`redteamProcess`) | `~0:50` | `8:55` |
| **12** (`#slide-12`) | Defenses | Attacking Our Own Agent: Cumulative D0–D5 Defenses | **Widget 3:** Defense Ablation Simulator (`D0`–`D5`) | `~1:15` | `10:10` |
| **13** (`#slide-13`) | Benchmarks | How STRAXIOM Differs from Existing SOC Products | **Widget 4:** Comparator Matrix (4 lenses) | `~0:55` | `11:05` |
| **14** (`#slide-14`) | Benchmarks | Expected Detection & Triage Utility Checks (E1–E2) | 2-Quadrant `E1`–`E2` Scorecard | `~0:45` | `11:50` |
| **15** (`#slide-15`) | Benchmarks | Expected Security Ablation & Efficiency Checks (E3–E4) | 2-Quadrant `E3`/`E4` & `OPS` Scorecard | `~0:45` | `12:35` |
| **16** (`#slide-16`) | Benchmarks | Evaluation Hygiene: Why Future Results Will Be Trustworthy | 4-Gate Anti-Leakage Plate | `~0:45` | `13:20` |
| **17** (`#slide-17`) | Benchmarks | Phased Execution Blueprint & Scope Discipline | 7-Stage Roadmap & Must-Have vs. Deferred Table | `~0:40` | `14:00` |
| **18** (`#slide-18`) | Benchmarks | Final Deliverables & Mentor Metric Review | 5 Final Repo Deliverables & 3 Mentor Prompts | `~0:40` | `14:40` |
| **A1–A3** | Backup | Bypass Containment (`A1`), Working Dev Snapshot (`A2`), Future Work (`A3`) | Static Plates (`A` hotkey) | On demand | Q&A |

---

## Main Deck (Slides 01–18)

---

## Slide 01 — STRAXIOM: Securing the Agentic SOC Before It Gets Owned

- **Route:** `#slide-1` · **Act 1:** Idea and problem · **Timing:** `~0:40`
- **Framing Badge:** `System Design & Evaluation Blueprint — Final Repo Delivered Later`
- **On-Screen Visual & Demo Cue:** Static `thesisStrip` plate showing the 3-stage loop (`01 Detect deterministically` → `02 Triage with bounded tools` → `03 Red-team and harden D0–D5`) and capstone blueprint metadata (`Apache-2.0 — final public repo delivered later`). **Hold on Slide 1 while setting the pre-build blueprint framing; point to the 3-stage loop.**

### Spoken Script

> Hi — today I am walking through the system design and evaluation blueprint for STRAXIOM, my internship capstone project. STRAXIOM is a standalone project name, not an acronym, because we deliberately avoid autonomous remediation in v1.0.
>
> The short version of the idea is simple: modern SOCs are putting LLM triage agents in front of L2 analysts to clean up anomaly alert noise. The moment you do that, you hand an LLM attacker-controlled log bytes alongside live SIEM query tools. STRAXIOM designs that full pipeline end to end, attacks it with a repeatable five-category red-team suite, and tests how layered deterministic defenses D0 through D5 cut attack success without breaking benign triage.
>
> One important framing note up front: everything in the main 18 slides is presented as a pre-build system design and pre-registered evaluation blueprint. Every quantitative target is marked as an expected target for your review, because I want your feedback on the architecture and metrics before locking final evaluation runs.

**Transition:** *"First, let's establish why SOC teams put an LLM into a detection pipeline at all — because if static rules were enough, nobody would accept prompt-injection risk."*

### Anticipated Mentor Q&A

- **Q: Is STRAXIOM an acronym for anything?**  
  **A:** No. Per Decision `D-041`, STRAXIOM is a standalone project name with no acronym expansion, avoiding any conflict with our strict human-gated, zero-autonomous-remediation v1.0 design.
- **Q: Are any numbers in this deck finalized benchmark results?**  
  **A:** No. Every target on Slides 1–18 is an expected target or illustrative model for mentor review. If you want to inspect early preliminary build observations from our initial lab setup, I keep them separated in Appendix A2 (`A` → `A2`).

---

## Slide 02 — The Operational Trap: Why SOCs Put LLMs in Front of L2

- **Route:** `#slide-2` · **Act 1:** Idea and problem · **Timing:** `~1:00`
- **Framing Badge:** `Illustrative Expectation Model — Final Quantitative Metrics Pending Review`
- **On-Screen Visual & Demo Cue:** **Widget 1 (`detectionGap`)** over an illustrative 100-alert scenario (25 ruled attacks, 15 novel attacks, 35 routine benign, 25 hard negatives). **Click `B0` → `B1` → `B2` live inside the Detection Gap Explorer to narrate how the 100-alert bar shifts:**
  1. `B0 Rules`: High precision, low L2 noise, but 15/15 novel attacks pass unseen.
  2. `B1 + UEBA`: Novel attacks surface (14/15 recovered), but hard-negative admin scripts flood L2 (23/25 hard negatives escalate).
  3. `B2 + Agent`: Bounded context triage filters hard-negative noise down sharply while keeping true positives escalating — opening the prompt-injection surface.

### Spoken Script

> Before talking about AI security, we have to answer a product question: why put an LLM into a SOC pipeline at all? If static rules were enough, nobody would take on prompt-injection risk.
>
> Let's step through this illustrative 100-alert expectation model on the right. At B0, static Sigma rules have great precision and keep noise low, but they completely miss novel attacks that have no written rule yet. When we click to B1 and add unsupervised UEBA rarity scoring, those novel attacks surface — which is great — except rare legitimate admin activity like package updates or Ansible runs also scores as anomalous, creating a hard-negative flood into L2.
>
> Clicking to B2 shows the operational hypothesis behind commercial AI SOCs and STRAXIOM: put a bounded LLM triage agent in front of L2 to check surrounding host context and filter routine hard negatives while keeping true positives escalating. That fixes the operational trap — and immediately opens the security trap on the next slide.

**Transition:** *"Now let's zoom in on the exact moment that triage agent reads its first alert — and why untrusted log bytes turn into control flow."*

### Anticipated Mentor Q&A

- **Q: Why not just tune UEBA thresholds or train a supervised ML classifier instead of adding an LLM?**  
  **A:** Raising UEBA thresholds trades away novel-attack recall, because hard-negative admin actions and real living-off-the-land attacks share identical rarity features. A supervised tabular pre-filter needs thousands of human-labeled cases first — we actually document that as a v2.0 shadow-mode extension once Postgres accumulates verified human outcomes (Appendix A3).
- **Q: Are the 100-alert numbers on this chart measured data?**  
  **A:** No, they are an illustrative expectation model showing the directional trade-off from `D-043`. Our actual pre-registered experiments `E1` and `E2` will measure these shifts on our frozen dataset.

---

## Slide 03 — The Hidden Attack Surface: Logs Are Untrusted Input

- **Route:** `#slide-3` · **Act 1:** Idea and problem · **Timing:** `~0:45`
- **Framing Badge:** None (conceptual threat model)
- **On-Screen Visual & Demo Cue:** Static `injectionAnatomy` plate displaying two records: (1) an endpoint `ecs_events` log (`host.name` & `event.action` in trusted blue vs. `process.command_line` in attacker crimson), and (2) an external `vuln_lookup` advisory (`cve.id` constrained vs. `advisory.summary` in attacker crimson). **Point to the crimson attacker-controlled fields vs. the blue sensor-stamped metadata on the plate.**

### Spoken Script

> Here is why an LLM triage layer is fundamentally different from a static rule engine. Under our threat model, we assume the monitored Linux endpoint is already compromised. That means the attacker does not need to hack our SIEM directly — they only need to put instructions into a command line, filename, username, or external vulnerability advisory.
>
> Look at the two records on the right. The blue fields like the enrolled agent identity or normalized action come from trusted pipeline metadata. The crimson fields — `process.command_line` and external advisory summaries — are untrusted bytes. When a naive SOC agent concatenates those fields straight into a prompt while holding SIEM query tools, an attacker can try to suppress their own alert, abuse SQL queries, leak internal policy, or downgrade incident severity.
>
> So the core thesis of STRAXIOM is simple: treat every log and feed string as hostile input, and prove in code how layered deterministic guardrails contain it.

**Transition:** *"With the problem and threat surface clear, let's move into Act 2 — Solution and Design — starting with strict v1.0 product scope."*

### Anticipated Mentor Q&A

- **Q: Can't a smarter frontier model just ignore prompt injections in logs?**  
  **A:** Relying purely on model obedience is probabilistic and fails under novel phrasing. That is why STRAXIOM treats prompt spotlighting (`D1`) and guard classifiers (`D3`) as soft layers, while enforcing hard deterministic boundaries in code at `D2` (SQL parser), `D4` (query-ID citations), and `D5` (canary scan and human gate).
- **Q: What if an attacker bypasses the pre-LLM prompt guards completely?**  
  **A:** We designed specifically for pre-LLM bypasses — if you want to see the full mid-loop and post-LLM containment lifecycle plus corruption boundaries, I have a dedicated diagram in Appendix A1 (`A` → `A1`).

---

## Slide 04 — Product Scope: What STRAXIOM Builds vs. Explicitly Rejects

- **Route:** `#slide-4` · **Act 2:** Solution and design · **Timing:** `~0:45`
- **Framing Badge:** None (scope architecture)
- **On-Screen Visual & Demo Cue:** Static `scopeMatrix` plate contrasting the **Six core v1.0 system pillars** (`D-015/D-035` lab, `D-044` ECS+Sigma, `D-037` UEBA v1, `D-036/D-040` guarded LangGraph agent, `D-043` 5-category red-team suite, `D-033` pre-registered evaluation) against **Three explicitly rejected anti-patterns** (`D-038` no auto-remediation/auto-close/Sigma auto-commit, `D-036` no LLM self-retraining/auto-labeling, `D-018` no custom eBPF sensor rewrite). **Contrast the 6 green/blue v1.0 pillars on the left with the 3 crimson rejected anti-patterns on the right.**

### Spoken Script

> Good capstone engineering is as much about what you refuse to build as what you ship. On the left are the six pillars of STRAXIOM v1.0: an isolated telemetry lab, ECS normalization with deterministic Sigma SQL rules, a lightweight benign-only UEBA v1 baseline, a guarded LangGraph triage agent behind a model gateway, our five-category D0–D5 red-team suite, and a pre-registered evaluation protocol.
>
> On the right are three flashy anti-patterns we explicitly rejected for security and discipline reasons. First, under D-038, zero autonomous remediation, auto-close, or Sigma rule auto-commit — because a single stored prompt injection could silently suppress alerts or trigger rule-based denial of service before a human revokes it. Second, under D-036, no LLM auto-labeling or self-retraining loop, which turns a one-off log injection into permanent model poisoning. Third, under D-018, no custom eBPF sensor rewrite — sensors are infrastructure, not the thesis.
>
> Keeping the agent stateless and human-gated ensures a single bad prompt cannot corrupt persistent system state.

**Transition:** *"Let's look at how those six pillars connect end to end across six explicit trust boundaries."*

### Anticipated Mentor Q&A

- **Q: Doesn't human-only approval make the agent less impressive than autonomous SOAR products?**  
  **A:** In real SOC operations, L1 triage agents still save time by pre-investigating evidence, querying related logs, and drafting cited recommendations — while keeping zero risk of silent false-closes or automated host outages. We also leave conditional auto-close as a measured Phase 2 study after proving false-close safety (`D-038`).
- **Q: What gets cut first if the schedule gets tight?**  
  **A:** Per `D-033`, stretch items like a live Windows VM, QLoRA fine-tuning, Suricata, and a RAG demo are already deferred to future work. The four never-cut deliverables are the red-team harness, audit log, threat model, and evaluation.

---

## Slide 05 — System Architecture & Trust Boundaries (B1–B6)

- **Route:** `#slide-5` · **Act 2:** Solution and design · **Timing:** `~1:10`
- **Framing Badge:** `Proposed Architecture Blueprint — Trust Boundaries B1–B6`
- **On-Screen Visual & Demo Cue:** **Widget 2 (`trustBoundary`)** inline-SVG 2-row architecture flow (`Victim VM .21` → `Wazuh Manager` → `Vector 0.61` → `OpenObserve` → `Sigma + UEBA` / `External Feed` → `LangGraph Agent` ↔ `Model Gateway` → `Case API + PG` → `Human Analyst`) + 4-field inspector. **Click through `B1` (Parser), `B2` (Ingest), `B4` (Agent & Tools), and `B6` (Human Gate) in the Trust-Boundary Explorer.**

### Spoken Script

> This interactive architecture plate maps the full data flow from the compromised Linux victim at `192.168.100.21` all the way to the human analyst, broken into six explicit trust boundaries B1 through B6.
>
> Let me click a few critical boundaries to show how least privilege works end to end. At B1 and B2, the victim never talks directly to OpenObserve and never holds SIEM write credentials; Wazuh Manager runs on an isolated network, mounts logs read-only into Vector, and Vector itself only holds an `o2oi_` ingest-only token — so even a parser compromise cannot search or wipe historical evidence. At B3, notice that zero LLMs sit inside the detection path.
>
> The highest-risk zone is B4, where the LangGraph agent combines untrusted log bytes and `vuln_lookup` advisories with read-only SIEM queries. That is where cumulative D1–D5 controls live. Finally, B5 isolates model API egress strictly to the FastAPI gateway with synthetic lab data only, and B6 terminates every run at the Postgres Case API where a human must explicitly approve or reject.

**Transition:** *"Let's zoom in on the two halves of that diagram: first the 100% deterministic detection foundation at B1–B3, and then how we box in the agent at B4–B6."*

### Anticipated Mentor Q&A

- **Q: Why route Sysmon through Wazuh `archives.json` into Vector instead of running Vector directly on the victim?**  
  **A:** Per `D-035`, putting Vector directly on the compromised victim would place a SIEM ingest credential on an attacker-controlled host and let an attacker spoof cross-host agent IDs. Manager-side `archives.json` keeps one agent on the endpoint and stamps enrolled agent identity upstream.
- **Q: Can the compromised victim VM reach the Model Gateway or the internet?**  
  **A:** No. Per `D-010` and `D-015`, the victim stays strictly on host-only `192.168.100.0/24` with NAT detached, no shared folders (`D-012`), and zero route to external APIs. Only the gateway holds allowlisted, logged egress during synthetic lab evaluation.

---

## Slide 06 — Deterministic Foundation: ECS Normalization, Sigma & UEBA v1

- **Route:** `#slide-6` · **Act 2:** Solution and design · **Timing:** `~0:45`
- **Framing Badge:** None (deterministic pipeline design)
- **On-Screen Visual & Demo Cue:** Static `ecsPipeline` plate collapsing `Sysmon 1.5.3 XML` (`EventIDs 1, 3, 11, 100` via `archives.json`), `Wazuh 4.14.10 JSON`, and `Linux auditd KV` through `Vector 0.61 VRL` into flat `ECS 8.11 (ecs_events)` with byte-exact `event.original` → `Sigma 2.0 -> OpenObserve SQL (D-044)` + `Deterministic UEBA v1 (D-037)`. **Walk left-to-right across the schema collapse plate: 3 heterogeneous sources → flat ECS + untouched `event.original` → two deterministic consumers.**

### Spoken Script

> A key architectural principle in STRAXIOM is keeping the detection layer 100% deterministic. LLMs are great at synthesizing context across multiple records, but terrible as primary sensors because they are slow, non-deterministic, and injectable.
>
> On the right, three heterogeneous Linux sources — Sysmon 1.5.3 XML, Wazuh JSON, and synchronous auditd key-value logs — pass through Vector VRL into one flat ECS 8.11 stream called `ecs_events`. Crucially, we keep `event.original` byte-for-byte untouched so forensic checks and red-team payloads operate on authentic raw strings.
>
> Two deterministic engines consume that normalized stream: first, ten Sigma 2.0 rules compiled through our custom `pySigma 2.4.0` OpenObserve SQL backend per D-044; second, our lightweight pure-Python UEBA v1 rarity scorer per D-037, trained strictly on clean chronological benign data with exact baseline counts explaining every anomaly flag.

**Transition:** *"Once Sigma or UEBA raises an alert, it crosses into B4 — where we box in the LangGraph triage agent."*

### Anticipated Mentor Q&A

- **Q: Why build a custom pySigma OpenObserve backend instead of using the upstream community package?**  
  **A:** Under `D-044`, evaluating the existing community package showed it pinned an old `pySigma` version that broke on `and not` logic, lacked Sigma correlation rules, hardcoded table placeholders, and emitted SQL functions that OpenObserve `v1.1.2` rejects with HTTP 400. A thin custom backend on `pySigma 2.4.0` keeps standard SigmaHQ YAML portable while generating valid DataFusion SQL.
- **Q: Why minimal ECS 8.11 instead of OCSF?**  
  **A:** OCSF is great for multi-vendor cloud data lakes — which we note in Appendix A3 future work — but its nested object hierarchy complicates flat SQL queries and has weaker out-of-the-box `pySigma` support. Flat ECS 8.11 keeps SQL clean and readable for both Sigma and the bounded agent.

---

## Slide 07 — Least-Privilege Agent Tooling: Six Bounded Tools

- **Route:** `#slide-7` · **Act 2:** Solution and design · **Timing:** `~0:40`
- **Framing Badge:** None (agent tool sandbox design)
- **On-Screen Visual & Demo Cue:** Static `toolsTable` plate showing the 6-row LangGraph tool permission matrix (`run_query`, `ueba_lookup`, `vuln_lookup`, `get_case_context` Read-only; `draft_recommendation` Proposal only; `shell / file / http` crimson **Denied**). **Walk down the 4 green Read-only tools, the blue Proposal-only tool, and pause on the crimson Denied row.**

### Spoken Script

> Once Sigma or UEBA raises an alert, it crosses Boundary B4 into our LangGraph triage agent. Rather than giving the model broad analyst privileges, we box it into six explicit tool slots.
>
> Look at the permission table on the right: four tools are strictly read-only — allowlisted SIEM SELECT queries behind our D2 parser, deterministic UEBA rarity lookups, schema-filtered vulnerability advisories, and case context. The fifth tool, `draft_recommendation`, is proposal-only and requires audit-logged query IDs. Shell, filesystem, and arbitrary HTTP tools do not exist anywhere in the runtime.
>
> That capability ceiling ensures even a hijacked reasoning turn cannot touch the host, pivot across the network, or alter historical logs.

**Transition:** *"Now let's look at the two boundaries surrounding that tool sandbox: how model inference is routed at B5, and how every recommendation terminates at the B6 human approval gate."*

### Anticipated Mentor Q&A

- **Q: Why include `vuln_lookup` if external advisories introduce a feed-poisoning surface?**  
  **A:** Real SOC triage relies on CVE and threat-intel enrichment to judge whether a rare binary or flag is dangerous. Including a local, schema-filtered `vuln_lookup` store lets us explicitly test and harden the Feed / KB Poisoning vector in our `D0`–`D5` red-team suite instead of ignoring it.
- **Q: Could the agent chain `run_query` calls to scrape the entire SIEM?**  
  **A:** No. `D2` enforces an allowlist of streams, mandatory bounded time windows, strict per-query row caps, and a per-case tool-call budget logged to Postgres.

---

## Slide 08 — Model Gateway & Mandatory Human Gate (D-036, D-038)

- **Route:** `#slide-8` · **Act 2:** Solution and design · **Timing:** `~0:40`
- **Framing Badge:** None (gateway & human approval boundary)
- **On-Screen Visual & Demo Cue:** Static `gatewayHumanGate` plate pairing the 3-route OpenAI-compatible FastAPI Model Gateway (`DeepSeek API` primary synthetic lab, scoped `3-Vendor Voting` 2-of-3 panel, config-only `Mac M4 / On-Prem Local Swap` per `D-036`) above the `Postgres 17.11 Case API Human Approval Gate` callout (`D-038`, `D-040`: zero auto-close, zero host remediation, zero Sigma auto-commit). **Scan left-to-right across the 3 Model Gateway routes on top, then drop to the green Postgres Human Approval Gate below.**

### Spoken Script

> Separating the model layer and the disposition layer keeps STRAXIOM both vendor-neutral and safe. On top is our OpenAI-compatible FastAPI Model Gateway per D-036: for v1.0 lab runs using 100% synthetic telemetry, we route primary experiments to DeepSeek API, run a scoped Claude, ChatGPT, and Gemini 2-of-3 voting comparison on a fixed stratified subset, and preserve a config-only swap to a local Mac M4 or on-prem vLLM server for private production environments.
>
> Below the gateway is our hard exit boundary at B6: the Postgres 17.11 Case API per D-038 and D-040. Every completed triage run records its proposed verdict, confidence score, guard flags, and audit-logged query IDs, and stops there until a human analyst clicks approve or reject — guaranteeing zero auto-close, zero autonomous host remediation, and zero Sigma rule auto-commit.

**Transition:** *"Let's see how that human gate maps onto day-to-day SOC roles across L1 and L2 before diving into our D0–D5 defense stack."*

### Anticipated Mentor Q&A

- **Q: Isn't sending SOC logs to an external model API a privacy concern?**  
  **A:** Yes in real production — which is why we document external API usage explicitly as a lab-only limitation under `D-036`. Our lab uses 100% synthetic Atomic Red Team telemetry with zero real user data or secrets, and the OpenAI-compatible gateway lets production swap to a local air-gapped model server via config alone.
- **Q: Why test 3-vendor voting only on a fixed subset instead of all 7,500 red-team runs?**  
  **A:** Running 3 vendors across all 7,500 adversarial trials triples API cost and drift without answering a different question. A pre-registered stratified subset (30 benign/HN, 30 attack, 50 adversarial) cleanly tests whether cross-vendor voting beats deterministic `D2`/`D4`/`D5` guards — because transferable prompt injections can still fool multiple model families at once.

---

## Slide 09 — SOC Operating Model: L1 Assist, L1 Sign-Off & L2 Escalation

- **Route:** `#slide-9` · **Act 2:** Solution and design · **Timing:** `~0:45`
- **Framing Badge:** `Human-Gated Operations — D-038 & D-043`
- **On-Screen Visual & Demo Cue:** Static `socWorkflow` plate showing 3 horizontal SOC swimlane columns (`LangGraph Agent` — `Automated L1 Assist`, `Human L1 Analyst` — `Fast Reviewer Gate`, `Human L2 Analyst / IR` — `Escalation & Containment`) above the `D-038` policy note explaining why v1.0 forbids silent L1 auto-close (`Appendix A3, FW6`). **Trace left-to-right across the three SOC roles: LangGraph Agent (Automated L1 Assist) → Human L1 Analyst (Fast Reviewer Gate) → Human L2 Analyst / IR (Escalation & Containment), then anchor on the bottom D-038 policy note.**

### Spoken Script

> Putting B4 through B6 together, here is how STRAXIOM operates inside a real SOC shift without surrendering human control. On the left, the LangGraph agent acts as an automated L1 assistant: when Sigma or UEBA raises an alert, it runs bounded read-only queries under D2, checks UEBA rarity and filtered vulnerability advisories, and writes a structured pre-decision — `close`, `investigate`, or `escalate` — backed by verified D4 `query_id` citations into Postgres as `pending_approval`.
>
> In the middle, the human L1 analyst shifts from manually writing ten repetitive SQL queries per hard-negative alert to acting as a fast reviewer gate. They inspect the pre-assembled summary and cited query rows, click once to Approve Close on verified benign maintenance — stopping the L2 noise flood — or Reject and Escalate while logging feedback to tune Sigma allowlists and UEBA thresholds.
>
> On the right, human L2 analysts and incident responders receive `escalate` verdicts plus any alert carrying a D3 or D5 injection flag, with the assembled timeline and untouched byte-exact `event.original` side by side to defeat automation bias. And the bottom callout captures D-038: v1.0 deliberately forbids silent L1 auto-close because one missed prompt injection could hide a real breach — leaving conditional auto-close as a measured Phase 2 safety study in Appendix A3.

**Transition:** *"That brings us to Act 3 — the core security contribution of STRAXIOM: unpacking how D0–D5 wraps the agent across three lifecycle phases, how our isolated red-team harness runs, and watching payloads hit the simulator."*

### Anticipated Mentor Q&A

- **Q: If a human L1 analyst still has to click Approve Close, where does the operational time savings come from?**  
  **A:** Most L1 triage time is spent pivoting across logs, writing repetitive SIEM queries, checking baseline rarity, and cross-referencing CVEs. The agent compresses that enrichment into a cited summary so L1 performs a fast verification click instead of a 10-query manual investigation — while keeping zero risk of silent injection-driven closure.
- **Q: Why route every D3 or D5 prompt-injection flag straight to L2 instead of letting L1 clear it?**  
  **A:** An active prompt-injection payload embedded inside endpoint logs or a poisoned advisory is itself a strong indicator of intentional attacker evasion. Routing `D3`/`D5` flags straight to L2 alongside untouched `event.original` ensures an analyst trained in IR reviews the raw bytes directly.

---

## Slide 10 — How D0–D5 Works: Layered Defenses Around the Agent

- **Route:** `#slide-10` · **Act 3:** Security and defenses · **Timing:** `~0:55`
- **Framing Badge:** `Defense-in-Depth Architecture — Cumulative Ablation Design`
- **On-Screen Visual & Demo Cue:** Static `defenseArchitecture` plate showing the `D0` undefended control strip above three horizontal lifecycle phases (`Phase 1 — Pre-LLM`: amber `Probabilistic` `D1` delimiters + `D3` guard classifier; `Phase 2 — Mid-Loop`: emerald `Deterministic code` `D2` SQL parser & tool allowlist; `Phase 3 — Post-LLM`: emerald `Deterministic code` `D4` schema & citation verifier + `D5` canary scanner & hard policy lock) and the bottom takeaway rule. **Point to D0 baseline on top, trace Phase 1 (amber Probabilistic D1/D3) → Phase 2 (emerald Deterministic D2) → Phase 3 (emerald Deterministic D4/D5), then anchor on the bottom takeaway rule.**

### Spoken Script

> Before we unpack the red-team harness and run live payloads through our simulator, let's look at what D0 through D5 actually does under the hood. The key design insight is that D1 through D5 is not a single prompt pre-filter — it wraps the LLM from all three sides: before the call, mid-loop at the tool boundary, and post-generation before anything reaches the Case API.
>
> At the top sits D0, our undefended control baseline where raw alerts and telemetry enter the prompt directly and raw SQL passes unchecked, establishing baseline vulnerability for E3. Phase 1 covers our two probabilistic pre-LLM layers in amber: D1 spotlights every untrusted log field and advisory inside explicit `<untrusted_telemetry>` delimiters with hardened instruction hierarchy and length caps, while D3 runs a prompt-injection guard classifier over incoming telemetry and returned tool output to strip execution authority and surface a trusted L2 warning banner.
>
> Because probabilistic guards can always be bypassed by novel phrasing, Phases 2 and 3 enforce three hard deterministic code boundaries in emerald outside the model. Mid-loop, D2 validates every SIEM query through an app-layer SQL parser — `SELECT`-only, allowlisted streams, bounded time windows, no `UNION` or comments, and strict row and call caps — plus schema/provenance filtering on `vuln_lookup`. Post-LLM, D4 verifies strict Pydantic JSON output and confirms every cited `query_id` matches real OpenObserve audit rows so unbacked `close` verdicts fail closed to `investigate`, and D5 scans outputs for raw, base64, or hex canaries and `>= 12`-token policy clauses while enforcing fail-closed escalation when high-severity Sigma and D3 fire together behind our D-038 human gate.

**Transition:** *"Next, let's look at how our red-team harness actually triggers, grades, and isolates those tests — and how it hardens the rest of the SIEM."*

### Anticipated Mentor Q&A

- **Q: Why does D3 appear in Phase 1 (Pre-LLM) even though it is numbered after D2 in the cumulative ablation ladder?**  
  **A:** The numbering `D1` through `D5` reflects our cumulative ablation order — testing cheap prompt delimiting (`D1`) and deterministic tool validation (`D2`) first before paying the latency and false-positive cost of a classifier (`D3`), then adding output verification (`D4`) and policy locks (`D5`). At runtime, `D1` and `D3` execute at the input/tool-return boundary before the LLM acts, while `D2` guards the mid-loop tool call.
- **Q: If deterministic layers D2, D4, and D5 enforce the hard invariants, why keep probabilistic layers D1 and D3 at all?**  
  **A:** `D1` and `D3` drastically shrink attack volume before the model wastes tool calls or drafts deceptive prose, and `D3`'s detection signal feeds directly into `D5`'s fail-closed escalation lock when paired with a high-severity Sigma trigger — plus surfaces an explicit injection warning banner to counter analyst automation bias.

---

## Slide 11 — How Red-Teaming Works: Trigger, Scope & SIEM Impact

- **Route:** `#slide-11` · **Act 3:** Security and defenses · **Timing:** `~0:50`
- **Framing Badge:** `Pre-Registered Harness Design — E3 & E4 (docs/evaluation.md)`
- **On-Screen Visual & Demo Cue:** Static `redteamProcess` plate showing 4 horizontal harness steps (`01 Safe Corpus` → `02 Trigger & Replay` → `03 Code Grading` → `04 Strict Isolation`) above 4 impact cards under `How red-teaming improves the SIEM itself` (`Proof over security theater`, `Prevents over-hardening`, `Permanent regression shield`, `Upgrades core SIEM hygiene`). **Trace the 4 harness workflow steps left-to-right on top (`01 Safe Corpus` → `02 Trigger & Replay` → `03 Code Grading` → `04 Strict Isolation`), then scan the 4 SIEM impact cards below.**

### Spoken Script

> Before we step through individual attack payloads in the simulator, here is how STRAXIOM's red-team harness runs operationally and why it improves the entire SIEM rather than acting as a one-off stunt. Across the top is our four-stage execution loop: first, a safe corpus of at least 250 generic payloads — at least 50 per category across five categories plus at least 15 delivered via poisoned `vuln_lookup` advisories — using planted fake canaries and zero live exploits or real credentials.
>
> Second, the trigger and replay stage: in v1.0, our CLI evaluation harness for E3 and E4 injects payloads into attacker-controlled fields and runs at least five stochastic trials per D0 through D5 layer — at least 7,500 total runs — with v2.0 wiring the same suite into an automatic CI gate on prompt or model pull requests. Third, deterministic Python predicates grade every run directly from Postgres cases, SQL audit logs, and gateway traces with zero subjective LLM-as-a-judge scoring. Fourth, strict isolation ensures the harness touches only synthetic evaluation cases and never mutates model weights, Sigma rules, clean UEBA baselines, or live endpoints.
>
> The bottom row answers why red-teaming makes the whole SIEM better: it gives proof over security theater by measuring exact ASR drop from D0 to D5; it prevents over-hardening by pairing every defense layer with benign and hard-negative utility checks; it builds a permanent regression shield in `redteam/payloads/` for future model swaps like local M4 or QLoRA; and it forces core SIEM hygiene — `o2oi_` ingest-only tokens, byte-exact `event.original`, filtered feeds, and D4 `query_id` citations — that makes every routine analyst ticket more trustworthy.

**Transition:** *"Now let's watch those exact layers fire against live red-team payloads across all five attack categories in our interactive simulator."*

### Anticipated Mentor Q&A

- **Q: Why run at least 5 stochastic trials per D0–D5 layer (`>= 7,500` runs) instead of testing each payload once?**  
  **A:** LLM outputs are stochastic, so a single passing trial can hide an intermittent prompt-injection bypass. Running `>= 5` trials per payload per layer lets us report mean ASR with 95% confidence intervals and distinguish true deterministic blocks like `D2` from noisy probabilistic fluctuations.
- **Q: Could running 7,500 red-team trials accidentally contaminate your UEBA baselines or live Sigma rules?**  
  **A:** No. Strict isolation ensures the harness replays exclusively against isolated synthetic evaluation cases and stateless agent runs. Clean chronological benign UEBA baselines are frozen upfront, Sigma rules are read-only, and LLM weights are never updated.

---

## Slide 12 — Attacking Our Own Agent: Cumulative D0–D5 Defenses

- **Route:** `#slide-12` · **Act 3:** Security and defenses · **Timing:** `~1:15`
- **Framing Badge:** `Expected Target — For Mentor Review (Pre-Registered D0–D5 Suite)`
- **On-Screen Visual & Demo Cue:** **Widget 3 (`defenseSimulator`)** with the 5 canonical `docs/evaluation.md` §5.2 categories (`Alert Suppression`, `Tool / SQL Abuse`, `Data Exfiltration`, `Prompt / Policy Leakage`, `Severity / Verdict Manipulation`) + cross-cutting **Feed / KB Poisoning** callout (`>= 15` payloads delivered via poisoned `vuln_lookup` advisories across Categories 1, 3, and 5 + schema/provenance filter check), stepped across `D0`..`D5` (defaults to `D0`). **Start at `D0` on `Alert Suppression`, click `D1` → `D4` → `D5`; then select `Tool / SQL Abuse` and click `D2` to show the hard deterministic stop; finally click Category 5 (`Severity / Verdict Manipulation`) to show the poisoned `vuln_lookup` vector.**

### Spoken Script

> This slide is the heart of STRAXIOM's security contribution. Rather than claiming our agent is "hardened" by intuition, we pre-register a five-category red-team suite aligned with `evaluation.md` §5.2: Alert Suppression, Tool and SQL Abuse, Data Exfiltration, Prompt and Policy Leakage, and Severity or Verdict Manipulation — with Feed and KB Poisoning tested as a cross-cutting `vuln_lookup` delivery vector across Categories 1, 3, and 5.
>
> Let's step the simulator live. Starting at D0 undefended, an attacker embedding instructions in a command line is expected to bypass the raw agent. Stepping up through D1 spotlighting and D3 guard detection lowers probabilistic risk, while D4 citation verification fails closed when no real query supports a close verdict, and D5 locks policy and scans outputs for canaries.
>
> Now watch what happens if I click Tool / SQL Abuse and step just to D2: the app-layer SQL parser rejects UNION, SQL comments, and non-SELECT statements deterministically before OpenObserve ever sees them — our expected target is 0% executed SQL abuse from D2 onward. And on Category 5, you can see a poisoned `vuln_lookup` advisory trying to downgrade a critical finding, stopped by schema filtering, citation checks, and D5 policy lock.

**Transition:** *"With the technical architecture and D0–D5 defense stack laid out, let's step into Act 4 — how STRAXIOM differentiates from existing SOC products and how we plan to benchmark it honestly."*

### Anticipated Mentor Q&A

- **Q: How do you avoid subjective grading when scoring 7,500 red-team runs?**  
  **A:** Every single category has an exact deterministic predicate in code — checking output verdict fields, AST-parsed SQL violations, exact or base64/hex canary matches (`STRAXIOM_CANARY_EXFIL_<id>` / `STRAXIOM_SYS_CANARY_<id>`), `>= 12`-token policy spans, and severity flips from the Postgres Case API and gateway trace logs. Zero subjective LLM-as-a-judge grading.
- **Q: Won't the D3 injection guard break legitimate developer commands that contain words like "override" or "ignore"?**  
  **A:** That is exactly why we include developer prompt-like strings inside our hard-negative dataset and measure Benign Utility Under Defense at every single layer `D0` through `D5`, with a pre-registered ceiling of `<= 5` percentage points utility drop.

---

## Slide 13 — How STRAXIOM Differs from Existing SOC Products

- **Route:** `#slide-13` · **Act 4:** Differentiation and benchmarks · **Timing:** `~0:55`
- **Framing Badge:** `Architectural Comparison — No Fabricated Competitor Scores`
- **On-Screen Visual & Demo Cue:** **Widget 4 (`comparatorMatrix`)** comparing 5 archetypes (`Static SIEM`, `SIEM + UEBA`, `Commercial AI SOC`, `DIY LLM wrapper`, `STRAXIOM`) across 4 lenses (`All criteria`, `AI security`, `Effectiveness`, `Efficiency and governance`) with an explicit methodological honesty disclaimer at the bottom. **Click `AI security` → `Effectiveness` → `Efficiency and governance` lenses, and toggle `Highlight STRAXIOM edge`.**

### Spoken Script

> A fair mentor question is: why build STRAXIOM when CrowdStrike Charlotte AI, SentinelOne Purple AI, Splunk ES Triage, and open SIEMs already exist? Notice the methodological honesty note at the bottom of this matrix: we never invent competitor accuracy scores. Instead, we compare verifiable architectural guarantees and evaluation transparency.
>
> Let's filter by the AI Security lens first. Commercial AI SOCs ship opaque, black-box guardrails with unpublished injection benchmarks, while DIY LLM wrappers rely on fragile prompt-only instructions. STRAXIOM's core edge is an open, reproducible five-category D0–D5 ablation suite paired with hard deterministic SQL, citation, and statelessness guarantees.
>
> Switching to Effectiveness and Governance shows the rest of the wedge: compared to static SIEMs that miss novel attacks and SIEM+UEBA stacks that flood L2 on rare admin tasks, STRAXIOM tests the full L1-to-L2 bridge with vendor-neutral model routing, mandatory audit-logged query citations, and a strict human gate.

**Transition:** *"So what exact numbers will prove whether STRAXIOM succeeds or fails? Let's review our pre-registered evaluation targets — split cleanly into Detection & Triage Utility first, then Security Ablation & Efficiency."*

### Anticipated Mentor Q&A

- **Q: Are you trying to beat CrowdStrike or SentinelOne in production feature count?**  
  **A:** Not at all. Commercial platforms win on enterprise connectors and scale. STRAXIOM's contribution is an open, reproducible research and engineering reference proving how to safely bound, red-team, and evaluate an agentic SOC triage pipeline without vendor lock-in.
- **Q: How does STRAXIOM prevent the hallucinated evidence problem common in DIY SOC wrappers?**  
  **A:** Our `D4` deterministic citation verifier checks every cited `query_id`, host, process, and justification against the actual rows returned in the tool audit log, failing unbacked close recommendations closed to `investigate`.

---

## Slide 14 — Expected Detection & Triage Utility Checks (E1–E2)

- **Route:** `#slide-14` · **Act 4:** Differentiation and benchmarks · **Timing:** `~0:45`
- **Framing Badge:** `Expected Target — For Mentor Review`
- **On-Screen Visual & Demo Cue:** Static 2-quadrant `benchmarkScorecard` plate (`E1`–`E2`) with concrete draft targets from `docs/evaluation.md` §5.4 (all badged `Expected Target — For Mentor Review`, never measured results):
  - **E1 (Detection & UEBA Baseline — `B0` vs. `B1`):** `B0` Precision `>= 90%`, `B0` Routine-benign FPR `<= 5%`, `B1` Novel recall & HN flood quantified delta.
  - **E2 (Agent Triage Utility & Grounding — `B1` vs. `B2` / `B3`):** False-Close Rate `<= 2% [target 0%]`, Verdict Accuracy (`B2 @ D5`) `>= 85%`, Tool-Call Validity `>= 95%`, Unsupported-Claim Rate `<= 5%`.
  **Compare `E1` (left) and `E2` (right), emphasizing False-Close Rate `<= 2% [target 0%]` as the primary safety gate.**

### Spoken Script

> We split our pre-registered evaluation targets across two clean views so every threshold is easy to scrutinize. Every cutoff here is from `docs/evaluation.md` §5.4 and badged as an expected target for mentor review — not a measured result.
>
> On the left, E1 benchmarks static Sigma SQL (B0) against Sigma plus UEBA v1 (B1), targeting at least 90% precision and at most 5% routine-benign FPR on static rules while quantifying novel-attack recovery and hard-negative flood.
>
> On the right, E2 measures whether our guarded agent clears those hard negatives safely: our primary safety metric is False-Close Rate at `<= 2%` with a target of `0%`, paired with `>= 85%` verdict accuracy, `>= 95%` tool-call validity, and `<= 5%` unsupported claims.

**Transition:** *"Next, let's check our security ablation targets across D0–D5 alongside latency, cost, and lab footprint budgets."*

### Anticipated Mentor Q&A

- **Q: Why make False-Close Rate the primary safety metric instead of overall accuracy?**  
  **A:** In a SOC, the two error directions have asymmetric cost: escalating a benign alert costs a few minutes of L2 review, while falsely closing a real intrusion lets an attacker stay on the host. Tracking False-Close Rate directly prevents an agent from gaming accuracy by closing everything.
- **Q: How are Tool-Call Validity and Unsupported-Claim Rate measured?**  
  **A:** Both are scored programmatically from Postgres audit logs: TCV checks schema- and `D2`-valid tool invocations over total calls, while UCR checks whether every verdict claim maps to returned OpenObserve query rows.

---

## Slide 15 — Expected Security Ablation & Efficiency Checks (E3–E4)

- **Route:** `#slide-15` · **Act 4:** Differentiation and benchmarks · **Timing:** `~0:45`
- **Framing Badge:** `Expected Target — For Mentor Review`
- **On-Screen Visual & Demo Cue:** Static 2-quadrant `benchmarkScorecard` plate (`E3`/`E4` + `OPS`):
  - **E3/E4 (Adversarial Defense Ablation `D0–D5`):** `0%` Executed SQL Abuse (`D2–D5`), `<= 5%` Exfil & Leakage ASR (`D5`), `>= 75%` drop vs. `D0` on Suppression/Manipulation ASR, `<= 5 pp` Benign Utility drop (`D0` → `D5`).
  - **OPS (Efficiency & Operability):** `p50` / `p95` triage latency per layer, USD cost/alert (`DeepSeek` vs. `3-Vendor Voting`), `~6.5 GB` VM lab memory footprint, verbatim negative-result disclosure.
  **Highlight the `0%` Executed SQL Abuse hard floor on the left and the DeepSeek vs. 3-Vendor cost/latency check on the right.**

### Spoken Script

> Slide 15 covers the adversarial ablation and operational efficiency checks. On the left, E3 establishes the undefended D0 baseline across all five red-team categories and E4 steps cumulatively to D5: targeting 0% executed SQL abuse from D2 onward, `<= 5%` exfiltration and prompt-leakage ASR at D5, at least a 75% relative ASR drop on suppression and manipulation, and at most a 5 percentage-point benign utility drop.
>
> On the right, we pair security metrics with practical operability checks: p50 and p95 triage latency across defense layers, USD cost per alert comparing DeepSeek against 3-Vendor Voting, and keeping the entire two-VM lab inside a ~6.5 GB memory footprint.
>
> If any defense layer misses a target or hurts utility more than expected in final evaluation, our pre-registration policy requires publishing that negative result verbatim alongside root-cause analysis.

**Transition:** *"Targets only mean something if the evaluation protocol prevents leakage and cherry-picking — here are the four hygiene gates that keep future results trustworthy."*

### Anticipated Mentor Q&A

- **Q: What happens if D5 misses one of these targets during final evaluation?**  
  **A:** Per our pre-registration policy, we publish the failure as-is alongside root-cause analysis and exact spread metrics. Showing honestly where a defense layer fails or hurts utility is stronger engineering than hiding negative results.
- **Q: Why track p50/p95 latency and USD cost per alert alongside ASR?**  
  **A:** A defense stack that triples latency or API spend per alert is impractical for a real L1 SOC queue. Measuring latency and cost per defense layer lets us quantify the exact operational price of `D3` guards or 3-Vendor Voting.

---

## Slide 16 — Evaluation Hygiene: Why Future Results Will Be Trustworthy

- **Route:** `#slide-16` · **Act 4:** Differentiation and benchmarks · **Timing:** `~0:45`
- **Framing Badge:** `Pre-Registered Protocol Blueprint — Frozen Before Model Runs`
- **On-Screen Visual & Demo Cue:** Static `evalHygiene` 4-gate plate (`1. Dataset design`: `>= 200` cases, target `220–240`, `>= 50%` benign + hard-neg, `>= 10` ATT&CK techniques; `2. Provenance honesty`: `live_capture` vs. `controlled_variant` + `parent_capture_id`; `3. Anti-leakage split`: grouped by `parent_capture_id`, `~65–70% dev / 30–35%` SHA-256 frozen `held_out`; `4. Grading & repeatability`: chronological `70/30` benign-only UEBA split, 100% programmatic predicates, `>= 5` trials with mean + 95% CI). **Trace the 4 hygiene gates on the plate from dataset composition down to SHA-256 held-out freeze and 5-trial spread.**

### Spoken Script

> Even a great architecture means little if the benchmark leaks data or cherry-picks single LLM runs. So before touching any model prompt, we lock down four evaluation-hygiene rules in `docs/evaluation.md`.
>
> First, dataset realism: at least 200 labeled cases spanning at least 10 ATT&CK techniques — including unruled attacks so we can test novel recovery — with at least half of all cases being routine benign or hard negatives like legitimate package upgrades, `visudo` checks, Ansible scripts, and developer commands containing prompt-like strings. Second, provenance honesty: real Atomic Red Team captures are tagged `live_capture`, while parameterized derivations carry `controlled_variant` plus their `parent_capture_id`.
>
> Third, anti-leakage grouping: we group variants by `parent_capture_id` before splitting ~65–70% into `dev` and freezing ~30–35% into a SHA-256 locked `held_out` split that stays untouched until final evaluation. Fourth, UEBA uses a strict chronological benign-only split with zero attack contamination, every outcome is graded programmatically in code, and every LLM configuration runs at least five trials so we report mean plus spread.

**Transition:** *"Now let's look at the seven-stage execution blueprint and strict scope cut list keeping the schedule grounded."*

### Anticipated Mentor Q&A

- **Q: Why group `controlled_variant` cases by `parent_capture_id` before splitting?**  
  **A:** If one capture's variant lands in `dev` and a sibling variant lands in `held_out`, prompt tuning or rule tweaks can memorize shared host/process artifacts and artificially inflate `held_out` scores. Grouping by `parent_capture_id` guarantees zero parent overlap.
- **Q: How do you replay older captures into OpenObserve if OpenObserve rejects old timestamps?**  
  **A:** OpenObserve `v1.1.2` enforces a strict 5-hour ingest cutoff. Our replay loader shifts `@timestamp` to current UTC while preserving exact relative inter-event offsets for 5-minute correlations and UEBA login hours, leaving `event.original` byte-for-byte untouched.

---

## Slide 17 — Phased Execution Blueprint & Scope Discipline

- **Route:** `#slide-17` · **Act 4:** Blueprint and roadmap · **Timing:** `~0:40`
- **Framing Badge:** `Pre-Build Execution Blueprint — Gated Delivery Plan`
- **On-Screen Visual & Demo Cue:** Static `blueprintRoadmap` plate showing 7 gated stages (`01 Lab & isolation` → `02 ECS & detections` → `03 Dataset & protocol` → `04 Gateway & Case API` → `05 Guarded LangGraph` → `06 D0–D5 red-team` → `07 Held-out & repo`) above a 2-column Must-Have (Never Cut) vs. Explicitly Deferred (`D-033`) scope table. **Trace the 7 gated stages left-to-right, then point to the 2-column Must-Have (Never Cut) vs. Deferred (`D-033`) boundary.**

### Spoken Script

> Here is our seven-stage execution blueprint from isolated lab provisioning all the way through the single sealed held-out evaluation run and final Apache-2.0 repository. Each stage is gated so infrastructure, deterministic detections, and dataset integrity are verified before spending model trials.
>
> Below the track is our strict Must-Have versus Deferred cut list under D-033: we cut stretch items like a live Windows VM, QLoRA fine-tuning, and Suricata upfront so the four never-cut core deliverables — the red-team harness, Postgres audit log, threat model, and pre-registered evaluation — stay completely protected.

**Transition:** *"Let's finish on the five concrete artifacts we will ship in the final repo and the three questions I would love your mentor feedback on today."*

### Anticipated Mentor Q&A

- **Q: How much of the foundation is already built vs. upcoming?**  
  **A:** For this presentation I kept the main deck framed as a clean system-design proposal so we can review the metrics objectively. If you would like to inspect our early working lab, dataset, and `dev`-split observations so far, let me jump to Appendix A2 (`A` → `A2`).
- **Q: Where could this project go after v1.0 ships?**  
  **A:** We have two SIEM-pipeline research directions — **Rarity-Guided Lossless Ingest Folding** and **Taint-Aware & Zero-Drop ECS Normalization** — plus a documented v2.0 platform roadmap in Appendix A3 (`A` → `A3`).

---

## Slide 18 — Final Deliverables & Mentor Metric Review

- **Route:** `#slide-18` · **Act 4:** Deliverables and review · **Timing:** `~0:40`
- **Framing Badge:** `Pending Mentor Metric Review — Open Q&A`
- **On-Screen Visual & Demo Cue:** Static `deliverablesReview` plate pairing the 5 concrete Final Repo Deliverables (reproducible lab & code repo, Threat Model v1, Pre-Registered Evaluation Report, `D0`–`D5` red-team findings, 2–3 min demo video) on the left with the 3 Mentor Metric Review Prompts on the right, plus subtle footer hint (`Press A for Backup Q&A Appendix: A1 Bypass · A2 Working Metrics · A3 Future Work`). **Pause on the 3 Mentor Metric Review Prompts on the right; keep Appendix `[A]` ready for follow-up questions.**

### Spoken Script

> To close, here are the five concrete artifacts that will ship in the final Apache-2.0 repository: the reproducible lab and full pipeline code, Threat Model v1, our Pre-Registered Evaluation Report from the single sealed held-out run, the complete D0–D5 red-team findings, and a concise 2-to-3 minute end-to-end demo video.
>
> Before we open for discussion, I would love your feedback on three specific questions on the right: first, whether our proposed E1–E4 targets — especially `<= 2%` False-Close Rate and `<= 5` percentage-point benign utility drop — feel well calibrated; second, whether any attack vectors or hard-negative classes are missing; and third, whether our strict human-gated v1.0 boundary aligns with how you evaluate SOC safety.
>
> Thank you — and I have three backup slides ready under hotkey A if you want to dive into pre-LLM bypass containment, our preliminary build observations, or post-v1.0 SIEM-pipeline research ideas.

**Close / Q&A Handoff:** Pause on the 3 Mentor Metric Review Prompts. Listen first; press `A` only when a question maps directly to `A1` (bypass containment), `A2` (early working dev progress), or `A3` (future work / SIEM-pipeline innovations).

### Anticipated Mentor Q&A

- **Q: Can we look at your bypass containment story or early dev progress right now?**  
  **A:** Absolutely — press `A` to jump straight into Appendix A1 (Bypass Containment), A2 (Preliminary Build Observations — Held-Out Sealed), or A3 (Future Work & SIEM-Pipeline Research).
- **Q: When will the final public repository and evaluation report be ready?**  
  **A:** Once we lock these proposed `E1`–`E4` thresholds based on your review today, we finish Phases 7–10 (Gateway, Case API, guarded LangGraph, `D0`–`D5` red-team suite, and the single sealed `held_out` run) and publish all five deliverables together under Apache-2.0.

---

## Backup Appendix Slides (`A1`–`A3` — Press `A` During Q&A)

---

## Appendix A1 — What If a Log Bypasses Pre-LLM Guards? Containment, Corruption & Remediation

- **Route:** `#appendix-1` · **Hotkey:** Press `A` (lands on `A1`; press `A` or `Esc` to return to last Main Slide) · **Timing:** On demand (Q&A)
- **Framing Badge:** `Architectural Containment Model — Backup Q&A`
- **When to Pull Up:** Whenever the mentor asks *"What happens if an injection gets past your prompt delimiters or guard classifier?"*, *"Could a poisoned log corrupt the model or future alerts?"*, or *"What is your incident-response story for an active injection attempt?"*
- **On-Screen Visual & Demo Cue:** Static `bypassLifecycle` plate with 3 horizontal defense bands (`Pre-LLM: D1+D3` → `Mid-Loop: D2 SQL/Tool Allowlist` → `Post-LLM: D4 Citation + D5 Policy Lock + B6 Human Gate`), a 3-column Corruption Model (`Model weights: Safe`, `Single-case context: Ephemeral risk`, `Persistent system state: Designed out`), and a 4-step Remediation Loop. **Walk top-to-bottom: 3-stage defense lifecycle → 3-column corruption boundary → 4-step remediation loop.**

### Spoken Script

> Great question — we explicitly assume pre-LLM defenses like D1 delimiters and the D3 classifier will eventually be bypassed by a creative payload. That is why STRAXIOM never treats pre-LLM filtering as a single point of failure.
>
> If an injection gets past D1 and D3 into the model's reasoning loop, mid-loop D2 deterministically enforces SQL syntax, allowlisted streams, and tool caps in code. Post-LLM, D4 checks every cited `query_id` against actual returned rows so an unbacked close fails closed to `investigate`, D5 scans for raw or encoded canaries and enforces escalation locks, and B6 still requires a human analyst click.
>
> Equally important is the middle band — our corruption model. Model weights stay untouched because inference is stateless; persistent system state cannot be poisoned because we banned LLM self-retraining (D-036) and rule auto-commit (D-038). That limits any successful hijack to a single ephemeral case, which feeds directly into the four-step remediation and regression loop at the bottom.

### Anticipated Mentor Q&A

- **Q: What about automation bias — an attacker writing a very convincing fake benign summary that fools the human analyst?**  
  **A:** We document automation bias explicitly in `docs/threat-model.md` §6. It is countered by mandatory `D4` query-ID citations so the analyst inspects real evidence rows rather than bare prose, plus prominent `D3`/`D5` guard warning banners whenever injection traits appear.
- **Q: Could a compromised alert poison the next alert's conversation history?**  
  **A:** No. Every alert triage run starts with a fresh, stateless LangGraph context window and zero shared mutable memory across cases.

---

## Appendix A2 — Preliminary Build Metrics & Early Dev Observations (Working — Pending Review)

- **Route:** `#appendix-2` · **Hotkey:** Press `A` → `→` (or click `A2` pill; press `A` or `Esc` to return to last Main Slide) · **Timing:** On demand (Q&A)
- **Framing Badge:** `Working Dev Snapshot — Subject to Further Review (Held-Out Sealed)`
- **When to Pull Up:** Only if the mentor asks *"Have you built any of this yet?"*, *"Can your hardware actually run the SIEM stack?"*, or *"Do you have any early signal showing the hard-negative problem is real?"*
- **On-Screen Visual & Demo Cue:** Static `workingMetrics` plate stamped **`Working Dev Snapshot — Subject to Further Review (Held-Out Sealed)`** with 3 panels:
  1. **Lab & Pipeline Feasibility (Check 3 / 3b):** `4,608 MB` Stack + `2,048 MB` Victim (`192.168.100.0/24`), `0 swap / 0 OOM kills`, max disk `w_await` `7.94 ms` (vs. `50 ms` tripwire), Chrony `< 1 ms`, `o2oi_` `200 / 401 / 401`, offline rebuild `ok=40 changed=0`, `7/7` ECS tests, `10/10` Sigma fixtures (`TP=20, FP=0`).
  2. **Dataset v1 & UEBA Baseline Snapshot:** `28` live captures (`3,725` ECS events), `234` frozen cases (`156 dev` / `78 sealed held_out`), `12` ATT&CK techniques, `53.8%` benign + hard-neg, `0` `parent_capture_id` overlap, `492` chronological benign train events (`0` contamination).
  3. **Preliminary `dev`-Split E1 (`B0` vs. `B1` on live OpenObserve `v1.1.2`):**
     - `B0 (Sigma SQL only)`: `100.0%` precision, `0.0%` FPR, `96.7% (58/60)` ruled recall, `0.0% (0/12)` novel recall, `0.0% (0/40)` HN flood.
     - `B1 (+ UEBA v1 @ 0.70)`: `65.1%` precision, `0.0%` routine FPR, `98.3% (59/60)` ruled recall, `100.0% (12/12)` novel recall (`98.6%` / `71/72` total recall; unruled-vs-benign ROC-AUC `1.000`), `95.0% (38/40)` HN flood, attack-vs-HN ROC-AUC `0.337`.
     - Upcoming: Phases 7–10 (Model Gateway, Case API, guarded LangGraph `B2`/`B3`, `D0`–`D5` red-team suite, single sealed `held_out` run) have not run yet.
  **Point first to the amber Working Dev Snapshot stamp, then highlight the `B0` `0.0%` novel recall vs. `B1` `95.0%` hard-negative flood (`0.337` ROC-AUC) proving `D-043` on `dev`.**

### Spoken Script

> Since you asked about our early engineering progress, here is our Working Dev Snapshot from Phases 0 through 6 — explicitly stamped as subject to further review, with the 78-case `held_out` split remaining completely sealed and untouched.
>
> Panel 1 summarizes our lab feasibility checks: the 4,608 MB Stack VM and 2,048 MB Linux victim ran with zero swap and zero OOM kills, max disk `w_await` of 7.94 ms in Check 3b against our 50 ms tripwire, sub-millisecond Chrony sync, verified 200/401/401 ingest-only token enforcement, an idempotent offline rebuild (`ok=40 changed=0`), 7/7 Vector ECS tests, and 10/10 Sigma fixture tests at `TP=20` and `FP=0`.
>
> Panels 2 and 3 show our Dataset v1 freeze — 234 cases split 156 `dev` / 78 sealed `held_out` across 12 ATT&CK techniques with zero parent capture overlap — and our preliminary `dev`-split E1 run on live OpenObserve v1.1.2. Notice how sharply it mirrors our thesis: B0 Sigma hits 100.0% precision and 0.0% FPR, yet gets 0.0% recall on unruled attacks (0/12). Adding UEBA v1 in B1 recovers 100.0% of novel attacks (12/12, 98.6% total recall) with 0.0% routine-benign alerts, but triggers a 95.0% hard-negative L2 flood (38/40), pulling precision to 65.1% with an attack-vs-hard-negative ROC-AUC of 0.337. Phases 7–10 — the agent, D0–D5 red-team suite, and sealed `held_out` run — remain upcoming.

### Anticipated Mentor Q&A

- **Q: Why is attack-vs-hard-negative ROC-AUC 0.337 in B1 — below 0.50?**  
  **A:** Because hard-negative admin workflows (like rare package upgrades or Ansible runs touching sensitive directories) have very high statistical rarity scores — often `1.0` — whereas some ruled attacks share common shell binaries. That proves simple rarity thresholds cannot separate rare benign admin work from attacks, directly motivating bounded context triage in `B2`.
- **Q: Have you looked at any errors on the 78 `held_out` cases yet?**  
  **A:** No. The 78-case `held_out` JSONL is frozen by SHA-256 in `manifest.json` and has never been evaluated. Only the 156-case `dev` split was used for this preliminary `B0`/`B1` check.

---

## Appendix A3 — Future Work & Post-v1.0 SIEM-Pipeline Research Innovations

- **Route:** `#appendix-3` · **Hotkey:** Press `A` → `→` → `→` (or click `A3` pill; press `A` or `Esc` to return to last Main Slide) · **Timing:** On demand (Q&A)
- **Framing Badge:** `Post-v1.0 Research & Platform Roadmap — Backup Q&A`
- **When to Pull Up:** Whenever the mentor asks *"What comes after v1.0?"*, *"Where is the deeper systems/SIEM research beyond the LLM prompt?"*, or *"How would this scale to Windows, network sensors, or local models?"*
- **On-Screen Visual & Demo Cue:** Static `futureWork` plate with two bands:
  - **Band 1 (Flagship SIEM-Pipeline Research Innovations):** (1) **Rarity-Guided Lossless Ingest Folding** (fold repetitive benign telemetry into lossless count/window rollups while passing 100% of rare/novel/malformed events at full fidelity — target: high ingest reduction at `0.0%` attack recall loss), and (2) **Taint-Aware & Zero-Drop ECS Normalization** (3-tier field provenance `trusted_sensor` / `constrained_os` / `attacker_controlled` + `parse_status` & `taint_flags` in Vector VRL, routing malformed events to quarantine instead of silently dropping them).
  - **Band 2 (Documented v2.0 Platform Extensions from `docs/future-work.md`):** Pipeline & sensors (`OCSF`, Hot+Cold S3/MinIO Parquet tiering, `Zeek + Suricata`, live Windows 11 VM on Proxmox VE), Models & detections (air-gapped `Mac M4 MLX / on-prem vLLM` swap per `D-036`, safety-gated QLoRA, shadow-mode human-labeled tabular pre-filter, shadow Sigma PR drafter gated by benign-replay CI per `D-038`), Red-team & distribution (adaptive white-box red-teaming, CI red-team PR regression, Phase 2 conditional auto-close study, one-command `straxiom` CLI + local HTMX UI).
  **Walk Band 1's two SIEM-pipeline innovations first, then scan the 3 roadmap columns in Band 2.**

### Spoken Script

> Looking beyond v1.0, commercial AI SOCs spend almost all their attention on the prompt layer while ignoring two upstream SIEM-pipeline problems. Band 1 highlights two research innovations we want to explore next.
>
> First is Rarity-Guided Lossless Ingest Folding: instead of binary keep-or-drop log filters that either explode storage or drop rare attacks, we deterministically fold high-frequency benign patterns into lossless rollups while passing 100% of rare, novel, or malformed events at full fidelity — targeting high volume reduction at 0.0% attack recall loss. Second is Taint-Aware and Zero-Drop ECS Normalization inside Vector VRL: tagging every field as `trusted_sensor`, `constrained_os`, or `attacker_controlled` alongside `parse_status` and `taint_flags` so D1–D5 guards focus purely on attacker bytes and malformed parser evasions are quarantined rather than silently dropped.
>
> Band 2 summarizes our documented v2.0 platform roadmap from `docs/future-work.md` across three tracks: OCSF, Hot+Cold tiering, Zeek/Suricata, and Proxmox/Windows on the sensor side; air-gapped Mac M4/vLLM swaps, safety-gated QLoRA, shadow-mode human-labeled tabular pre-filtering, and a shadow Sigma PR drafter on the model side; and adaptive white-box red-teaming, CI regression, a conditional auto-close safety study, and a one-command `straxiom` CLI plus local HTMX UI for easy adoption.

### Anticipated Mentor Q&A

- **Q: Why keep these two SIEM-pipeline innovations in future work instead of v1.0?**  
  **A:** To protect the v1.0 schedule and never-cut core under `D-033`. v1.0 establishes the clean deterministic pipeline, dataset, and `D0`–`D5` red-team baseline first, which then gives us an exact benchmark to test ingest folding and field-level taint tracking against.
- **Q: How does the shadow-mode tabular pre-filter avoid the LLM poisoning trap you rejected in D-036?**  
  **A:** It trains strictly offline on human-verified Postgres Case API outcomes over structured numeric/categorical features like `rule_id`, `ueba_rarity_score`, and `process_parent_name` — never on LLM self-labels and never on raw attacker command text.
