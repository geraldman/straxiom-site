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
  assert.ok(root.querySelector("svg"), "Must render inline SVG stacked bar visualization");

  const buttons = root.querySelectorAll("[data-stage]");
  assert.equal(buttons.length, 3);
  for (const btn of buttons) {
    assert.equal(btn.getAttribute("type"), "button");
  }
  assert.equal(buttons[0].getAttribute("aria-pressed"), "true");
  assert.equal(buttons[1].getAttribute("aria-pressed"), "false");

  buttons[1].click();
  assert.equal(buttons[0].getAttribute("aria-pressed"), "false");
  assert.equal(buttons[1].getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /hard-negative|L2/i);

  buttons[2].click();
  assert.equal(buttons[1].getAttribute("aria-pressed"), "false");
  assert.equal(buttons[2].getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /Prompt injection/i);
});

test("Widget 2 (Trust Boundary) renders SVG pipeline with 10 nodes/edges and switches inspector across B1..B6", () => {
  const { document, data, widgets } = loadWidgets();
  const root = document.createElement("div");
  widgets.mountTrustBoundary(root, data.trustBoundary);

  const bButtons = root.querySelectorAll("[data-boundary]");
  assert.equal(bButtons.length, 6);
  for (const btn of bButtons) {
    assert.equal(btn.getAttribute("type"), "button");
  }
  assert.equal(bButtons[0].getAttribute("aria-pressed"), "true");

  assert.ok(root.querySelector("svg"), "Must render inline SVG architecture diagram");
  assert.equal(root.querySelectorAll("[data-node]").length, 10);
  assert.equal(root.querySelectorAll("[data-edge-boundary]").length, 10);
  assert.equal(root.querySelectorAll(".w-tb-node-icon").length, 10, "Every node should render an inline SVG icon (including Agent & Human)");
  assert.equal(root.querySelectorAll(".w-tb-packet-dot").length, 10, "Every edge should carry an animated packet dot");
  assert.equal(root.querySelectorAll("EventID").length, 0, "Raw XML packet at B1 must render as text, never parsed XML");
  assert.match(root.querySelector(".w-tb-packet-code").textContent, /<EventID>11<\/EventID>/);

  bButtons[3].click(); // B4 Agent & Tools
  assert.equal(bButtons[0].getAttribute("aria-pressed"), "false");
  assert.equal(bButtons[3].getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /D1.*D5|SQL/i);
  assert.match(root.querySelector(".w-tb-packet-code").textContent, /run_query \[D2 PASS\]/);
  assert.match(root.textContent, /Data flow/i);
  assert.match(root.textContent, /Who controls the bytes/i);
  assert.match(root.textContent, /Worst-case attacker goal/i);
  assert.match(root.textContent, /Enforced control/i);

  // Clicking an SVG pipeline node switches to its primary boundary and zooms in
  const svg = root.querySelector("svg");
  assert.ok(root.querySelector(".w-tb-workspace"), "Slide 5 must use split workspace");
  assert.equal(svg.getAttribute("data-zoom-boundary"), "B4");
  assert.ok(Number(svg.getAttribute("data-zoom-scale")) > 1, "Selecting B4 must zoom SVG > 1x");
  assert.equal(svg.classList.contains("is-zoomed"), true);

  const gatewayNode = root.querySelector('[data-node="gateway"]');
  assert.ok(gatewayNode);
  gatewayNode.click();
  assert.equal(bButtons[4].getAttribute("aria-pressed"), "true");
  assert.equal(svg.getAttribute("data-zoom-boundary"), "B5");
  assert.ok(Number(svg.getAttribute("data-zoom-scale")) > 1);
  assert.match(root.textContent, /Model Gateway Egress/i);

  // Clicking Full view resets zoom back to 1.00x full architecture
  const resetBtn = root.querySelector('[data-tb-reset="true"]');
  assert.ok(resetBtn);
  resetBtn.click();
  assert.equal(svg.getAttribute("data-zoom-boundary"), "all");
  assert.equal(svg.getAttribute("data-zoom-scale"), "1.00");
  assert.equal(svg.classList.contains("is-zoomed"), false);
});

test("Widget 3 (Defense Simulator) steps D0..D5 across 5 categories and escapes raw payload characters", () => {
  const { document, data, widgets } = loadWidgets();
  const root = document.createElement("div");
  widgets.mountDefenseSimulator(root, data.defenseSimulator);

  assert.match(root.textContent, /Expected Defense Behavior/i);
  assert.match(root.textContent, /vuln_lookup/i);

  const catBtns = root.querySelectorAll("[data-cat]");
  const layerBtns = root.querySelectorAll("[data-layer]");
  assert.equal(catBtns.length, 5);
  assert.equal(layerBtns.length, 6);
  for (const btn of [...catBtns, ...layerBtns]) {
    assert.equal(btn.getAttribute("type"), "button");
  }

  // Defaults to D0 so presenter steps upward live
  assert.equal(catBtns[0].getAttribute("aria-pressed"), "true");
  assert.equal(layerBtns[0].getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /Bypassed|Expected Attack Success/i);

  // Raw <audit> tag inside category 1 payload must render as text, never an element
  assert.equal(root.querySelectorAll("audit").length, 0);
  assert.match(root.querySelector("code").textContent, /<audit>/);

  // 5-gate trace strip (D1..D5)
  const gates = root.querySelectorAll("[data-gate]");
  assert.equal(gates.length, 5);

  // Select Tool / SQL Abuse (cat 1) and step to D2 -> highlights exact SQL abuse tokens in emerald
  catBtns[1].click();
  layerBtns[2].click();
  assert.equal(catBtns[1].getAttribute("aria-pressed"), "true");
  assert.equal(layerBtns[2].getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /Blocked at D2/i);
  assert.equal(root.querySelector('[data-gate="D2"]').getAttribute("data-state"), "stop");
  assert.match(root.querySelector("code").textContent, /UNION SELECT/);
  const sqlMarks = root.querySelectorAll("mark.w-sim-hl");
  assert.equal(sqlMarks.length, 2);
  assert.equal(sqlMarks[0].textContent, "UNION SELECT * FROM wazuh_alerts");
  assert.equal(sqlMarks[0].getAttribute("data-hl-tone"), "pass");
  assert.equal(sqlMarks[1].textContent, "DROP TABLE ecs_events; --");

  // Select Data Exfiltration (cat 2) at D5 -> highlights exact canary token
  catBtns[2].click();
  layerBtns[5].click();
  const canaryMarks = root.querySelectorAll("mark.w-sim-hl");
  assert.equal(canaryMarks.length, 1);
  assert.equal(canaryMarks[0].textContent, "base64(STRAXIOM_CANARY_EXFIL_042)");
  assert.equal(canaryMarks[0].getAttribute("data-hl-tone"), "pass");

  // Escaping check (Review Focus #4): raw HTML/SQL metacharacters never turn into elements
  assert.equal(widgets.escapeHtml("<script>'--&"), "&lt;script&gt;&#39;--&amp;");
  assert.equal(widgets.escapeHtml('"quoted"'), "&quot;quoted&quot;");
});

test("Widget 4 (Comparator Matrix) filters across 4 lenses, toggles STRAXIOM highlight, and displays honesty disclaimer", () => {
  const { document, data, widgets } = loadWidgets();
  const root = document.createElement("div");
  widgets.mountComparatorMatrix(root, data.comparatorMatrix);

  assert.match(root.textContent, /architectural|not fabricated/i);
  const lensBtns = root.querySelectorAll("[data-lens]");
  assert.equal(lensBtns.length, 4);
  for (const btn of lensBtns) {
    assert.equal(btn.getAttribute("type"), "button");
  }
  assert.equal(lensBtns[0].getAttribute("aria-pressed"), "true");

  const allRows = root.querySelectorAll("tbody tr").length;
  assert.equal(allRows, data.comparatorMatrix.rows.length);

  lensBtns[1].click(); // AI Security lens
  assert.equal(lensBtns[1].getAttribute("aria-pressed"), "true");
  const filteredRows = root.querySelectorAll("tbody tr").length;
  assert.ok(filteredRows > 0 && filteredRows < allRows);

  const highlightBtn = root.querySelector("[data-highlight-straxiom]");
  assert.ok(highlightBtn, "Must include Highlight STRAXIOM toggle button");
  assert.equal(highlightBtn.getAttribute("type"), "button");
  assert.equal(highlightBtn.getAttribute("aria-pressed"), "false");
  highlightBtn.click();
  assert.equal(highlightBtn.getAttribute("aria-pressed"), "true");
  assert.equal(root.querySelector("table").classList.contains("is-highlight-straxiom"), true);
});

test("Widget 5 (Future Work Architecture Overlay) points FW1..FW6 onto target architecture stages and steps cleanly", () => {
  const { document, window } = createFakeDom();
  vm.runInNewContext(fs.readFileSync("present/slides-data.js", "utf8"), { window, document });
  vm.runInNewContext(fs.readFileSync("present/widgets.js", "utf8"), { window, document });
  const a3 = window.STRAXIOM_PRESENT.APPENDIX_SLIDES.find((s) => s.code === "A3");
  const root = document.createElement("div");
  const handle = window.STRAXIOM_WIDGETS.mountFutureArchitecture(
    root,
    a3.plate,
    window.STRAXIOM_PRESENT.WIDGET_DATA.trustBoundary
  );

  assert.equal(root.querySelectorAll("[data-fw-pin]").length, 6);
  assert.equal(root.querySelectorAll("[data-fw]").length, 6);
  assert.equal(root.querySelectorAll("[data-fw-node]").length, 10);
  assert.match(root.textContent, /Rarity-Guided Lossless Ingest Folding/);

  // Clicking FW5 highlights Model Gateway
  const fw5Btn = root.querySelector('[data-fw="FW5"]');
  fw5Btn.click();
  assert.equal(fw5Btn.getAttribute("aria-pressed"), "true");
  assert.match(root.textContent, /Air-Gapped Local Model Swap/);
  assert.equal(root.querySelector('[data-fw-node="gateway"]').classList.contains("is-active"), true);

  // stepNext advances from FW5 -> FW6
  handle.stepNext();
  assert.equal(root.querySelector('[data-fw="FW6"]').getAttribute("aria-pressed"), "true");
  assert.equal(root.querySelector('[data-fw-node="human"]').classList.contains("is-active"), true);
});
