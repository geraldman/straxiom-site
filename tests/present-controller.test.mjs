import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createFakeDom } from "./dom-stub.mjs";

const REQUIRED_IDS = [
  "progressFill", "actNav", "stage", "counterText", "prevBtn", "nextBtn",
  "overviewBtn", "notesBtn", "appendixBtn", "fullscreenBtn", "returnMainBtn",
  "overviewModal", "overviewGrid", "overviewClose", "notesDrawer", "notesBody",
  "notesClose", "printDeck", "appendixBar"
];

function bootPresent(initialHash = "") {
  const html = fs.readFileSync("present/index.html", "utf8");
  const css = fs.readFileSync("present/present.css", "utf8");
  const { document, window } = createFakeDom(initialHash);

  for (const id of REQUIRED_IDS) {
    const el = document.createElement(id.endsWith("Btn") || id.endsWith("Close") ? "button" : "div");
    el.id = id;
    document.body.appendChild(el);
  }

  vm.runInNewContext(fs.readFileSync("present/slides-data.js", "utf8"), { window, document });
  vm.runInNewContext(fs.readFileSync("present/widgets.js", "utf8"), { window, document });
  vm.runInNewContext(fs.readFileSync("present/present.js", "utf8"), { window, document });
  // Copy getState() into host realm so node:assert/strict deepEqual compares host Object.prototype
  const rawDeck = window.STRAXIOM_DECK;
  const deck = {
    ...rawDeck,
    getState() {
      return { ...rawDeck.getState() };
    }
  };
  return { html, css, document, window, deck };
}

test("initializes to slide-1 on empty or invalid hash (Review Focus #2)", () => {
  const r1 = bootPresent("#slide-99");
  assert.deepEqual(r1.deck.getState(), { mode: "main", index: 0, lastMainIndex: 0 });
  assert.equal(r1.window.location.hash, "#slide-1");

  const rEmpty = bootPresent("");
  assert.deepEqual(rEmpty.deck.getState(), { mode: "main", index: 0, lastMainIndex: 0 });
  assert.equal(rEmpty.window.location.hash, "#slide-1");

  const rBadApp = bootPresent("#appendix-9");
  assert.deepEqual(rBadApp.deck.getState(), { mode: "main", index: 0, lastMainIndex: 0 });
  assert.equal(rBadApp.window.location.hash, "#slide-1");

  const rUnknown = bootPresent("#unknown");
  assert.deepEqual(rUnknown.deck.getState(), { mode: "main", index: 0, lastMainIndex: 0 });
  assert.equal(rUnknown.window.location.hash, "#slide-1");

  const r2 = bootPresent("#appendix-2");
  assert.deepEqual(r2.deck.getState(), { mode: "appendix", index: 1, lastMainIndex: 0 });
  assert.equal(r2.window.location.hash, "#appendix-2");
});

test("keyboard navigation uses arrows for slides and Space steps interactive widget buttons without leaving slide", () => {
  const { document, deck } = bootPresent("#slide-1");

  // Slide 1 (no interactive widget): Space must NOT advance to Slide 2
  document.activeElement = document.body;
  document.dispatchKey(" ", { target: document.body });
  assert.equal(deck.getState().index, 0);

  // ArrowRight advances to Slide 2 (Detection Gap widget)
  document.dispatchKey("ArrowRight");
  assert.equal(deck.getState().index, 1);

  // Space on Slide 2 steps B0 -> B1 -> B2 without advancing to Slide 3
  const stageBtns2 = () => document.getElementById("stage").querySelectorAll("[data-stage]");
  assert.equal(stageBtns2()[0].getAttribute("aria-pressed"), "true");
  document.dispatchKey(" ", { target: document.body });
  assert.equal(deck.getState().index, 1);
  assert.equal(stageBtns2()[1].getAttribute("aria-pressed"), "true");
  // Even when focus is on a widget button inside #stage, Space advances the widget step cleanly
  document.activeElement = stageBtns2()[1];
  document.dispatchKey(" ", { target: stageBtns2()[1] });
  assert.equal(deck.getState().index, 1);
  assert.equal(stageBtns2()[2].getAttribute("aria-pressed"), "true");

  // Slide 5 (Trust Boundary): Space steps Full view -> zoom B1 -> zoom B2 without leaving Slide 5
  deck.goToSlide(5);
  const svg5 = document.getElementById("stage").querySelector("svg");
  assert.equal(svg5.getAttribute("data-zoom-boundary"), "all");
  document.activeElement = document.body;
  document.dispatchKey(" ", { target: document.body });
  assert.equal(deck.getState().index, 4);
  assert.equal(svg5.getAttribute("data-zoom-boundary"), "B1");
  document.dispatchKey(" ", { target: document.body });
  assert.equal(svg5.getAttribute("data-zoom-boundary"), "B2");

  // Slide 12 (Defense Simulator): Space steps D0 -> D1 -> D2 without leaving Slide 12
  deck.goToSlide(12);
  const layerBtns12 = () => document.getElementById("stage").querySelectorAll("[data-layer]");
  assert.equal(layerBtns12()[0].getAttribute("aria-pressed"), "true");
  document.dispatchKey(" ", { target: document.body });
  assert.equal(deck.getState().index, 11);
  assert.equal(layerBtns12()[1].getAttribute("aria-pressed"), "true");
  document.dispatchKey(" ", { target: document.body });
  assert.equal(layerBtns12()[2].getAttribute("aria-pressed"), "true");

  // Focus inside chrome button outside #stage: Space does NOT step widget or slide
  const chromeBtn = document.getElementById("notesBtn");
  document.activeElement = chromeBtn;
  document.dispatchKey(" ", { target: chromeBtn });
  assert.equal(layerBtns12()[2].getAttribute("aria-pressed"), "true");

  // Slide 13 (Comparator Matrix): Space steps lenses without leaving Slide 13
  deck.goToSlide(13);
  const lensBtns13 = () => document.getElementById("stage").querySelectorAll("[data-lens]");
  assert.equal(deck.getState().index, 12);
  assert.equal(lensBtns13()[0].getAttribute("aria-pressed"), "true");
  document.activeElement = document.body;
  document.dispatchKey(" ", { target: document.body });
  assert.equal(deck.getState().index, 12);
  assert.equal(lensBtns13()[1].getAttribute("aria-pressed"), "true");

  // Focus inside input: single-letter hotkeys must be ignored
  const input = document.createElement("input");
  document.activeElement = input;
  document.dispatchKey("o", { target: input });
  assert.equal(document.getElementById("overviewModal").classList.contains("open"), false);
  document.dispatchKey("n", { target: input });
  assert.equal(document.getElementById("notesDrawer").classList.contains("open"), false);

  // Modifier keys prevent single-letter hotkeys
  document.activeElement = document.body;
  document.dispatchKey("a", { ctrlKey: true, target: document.body });
  assert.equal(deck.getState().mode, "main");
  document.dispatchKey("o", { metaKey: true, target: document.body });
  assert.equal(document.getElementById("overviewModal").classList.contains("open"), false);

  // End and Home bounds (18 main slides -> last index 17)
  document.dispatchKey("End");
  assert.equal(deck.getState().index, 17);
  document.dispatchKey("ArrowRight");
  assert.equal(deck.getState().index, 17);
  document.dispatchKey("Home");
  assert.equal(deck.getState().index, 0);
  document.dispatchKey("ArrowLeft");
  assert.equal(deck.getState().index, 0);
});

test("Appendix toggle preserves last main slide and Escape closes overlays before exiting Appendix (Review Focus #3)", () => {
  const { document, deck } = bootPresent("#slide-7");
  assert.equal(deck.getState().index, 6);

  document.dispatchKey("a");
  assert.deepEqual(deck.getState(), { mode: "appendix", index: 0, lastMainIndex: 6 });

  document.dispatchKey("ArrowRight"); // A2
  assert.equal(deck.getState().index, 1);

  // Open both notes drawer and overview modal over A2; Escape closes overview first, then notes, then Appendix
  document.dispatchKey("n");
  document.dispatchKey("o");
  assert.equal(document.getElementById("overviewModal").classList.contains("open"), true);
  assert.equal(document.getElementById("notesDrawer").classList.contains("open"), true);

  document.dispatchKey("Escape");
  assert.equal(document.getElementById("overviewModal").classList.contains("open"), false);
  assert.equal(document.getElementById("notesDrawer").classList.contains("open"), true);
  assert.equal(deck.getState().mode, "appendix");

  document.dispatchKey("Escape");
  assert.equal(document.getElementById("notesDrawer").classList.contains("open"), false);
  assert.equal(document.getElementById("overviewModal").classList.contains("open"), false);
  assert.equal(deck.getState().mode, "appendix");

  // Third Escape exits Appendix back to Slide 7
  document.dispatchKey("Escape");
  assert.deepEqual(deck.getState(), { mode: "main", index: 6, lastMainIndex: 6 });
});

test("HTML shell and CSS follow Interactive Drafting Canvas tokens and zero external JS CDNs", () => {
  const { html, css } = bootPresent();
  assert.doesNotMatch(html, /cdn\.jsdelivr\.net|mermaid/i, "present/ must be 100% offline-safe with zero JS CDNs");
  assert.doesNotMatch(html, /<script[^>]+src="https?:/i, "present/ must have zero external JS scripts");
  assert.match(html, /href="\.\.\/"/, "Must link back to Handbook ../");

  for (const id of REQUIRED_IDS) {
    assert.match(html, new RegExp(`id="${id}"`), `present/index.html missing #${id}`);
  }

  assert.match(html, /01 \/ 18/, "present/index.html initial counter must show 01 / 18");
  assert.match(html, /18-slide main blueprint/i, "present/index.html overview subtitle must reference 18-slide main blueprint");

  assert.match(css, /--bg-canvas:\s*#f6f8fb/i);
  assert.match(css, /--accent-signal:\s*#0d5c9f/i);
  assert.match(css, /--accent-warn:\s*#9a5b00/i);
  assert.match(css, /@media print/);
  assert.match(css, /prefers-reduced-motion/);
});

test("all 18 main slides (4 widgets + 14 static plates), all 3 appendix plates, and printDeck render non-empty DOM without throwing", () => {
  const { document, window, deck } = bootPresent("#slide-1");
  const { MAIN_SLIDES, APPENDIX_SLIDES } = window.STRAXIOM_PRESENT;
  const stage = document.getElementById("stage");
  const renderedPlateTypes = new Set();

  assert.match(
    document.getElementById("overviewGrid").textContent,
    /Main blueprint deck \(18 slides\)/
  );

  for (let i = 0; i < MAIN_SLIDES.length; i++) {
    const slide = MAIN_SLIDES[i];
    deck.goToSlide(i + 1);
    assert.equal(deck.getState().mode, "main");
    assert.equal(deck.getState().index, i);
    assert.ok(stage.children.length > 0, `Slide ${i + 1} stage must not be empty`);
    assert.ok(stage.textContent.includes(slide.title), `Slide ${i + 1} must render title`);

    if (slide.widget) {
      assert.ok(stage.querySelector(".w-widget"), `Slide ${i + 1} must mount widget ${slide.widget}`);
    }
    if (slide.plate) {
      const plateEl = stage.querySelector(`[data-plate-type="${slide.plate.type}"]`);
      assert.ok(plateEl, `Slide ${i + 1} must render plate type ${slide.plate.type}`);
      assert.ok(plateEl.textContent.trim().length > 20, `Plate ${slide.plate.type} must have non-empty content`);
      renderedPlateTypes.add(slide.plate.type);
    }
  }

  for (let j = 0; j < APPENDIX_SLIDES.length; j++) {
    const app = APPENDIX_SLIDES[j];
    deck.goToAppendix(j + 1);
    assert.equal(deck.getState().mode, "appendix");
    assert.equal(deck.getState().index, j);
    assert.ok(stage.children.length > 0, `Appendix ${j + 1} stage must not be empty`);
    assert.ok(stage.textContent.includes(app.title), `Appendix ${j + 1} must render title`);
    if (app.plate) {
      const plateEl = stage.querySelector(`[data-plate-type="${app.plate.type}"]`);
      assert.ok(plateEl, `Appendix ${j + 1} must render plate type ${app.plate.type}`);
      assert.ok(plateEl.textContent.trim().length > 20, `Plate ${app.plate.type} must have non-empty content`);
      renderedPlateTypes.add(app.plate.type);
    }
  }

  // All 16 distinct static plate types must have been rendered
  assert.equal(renderedPlateTypes.size, 16);

  // Slide 9 socWorkflow plate must render 3 horizontal swimlane columns and policy note
  deck.goToSlide(9);
  const swPlate = stage.querySelector('[data-plate-type="socWorkflow"]');
  assert.ok(swPlate, "Slide 9 must render socWorkflow plate");
  assert.ok(swPlate.querySelector(".sw-lanes"), "socWorkflow must render .sw-lanes");
  assert.equal(swPlate.querySelectorAll(".sw-lane").length, 3, "socWorkflow must render 3 .sw-lane columns");
  assert.ok(swPlate.querySelector(".sw-policy-note"), "socWorkflow must render .sw-policy-note");

  // Slide 10 defenseArchitecture plate must render D0 baseline, 3 phases, emerald/amber pills, and literal <untrusted_telemetry>
  deck.goToSlide(10);
  const daPlate = stage.querySelector('[data-plate-type="defenseArchitecture"]');
  assert.ok(daPlate, "Slide 10 must render defenseArchitecture plate");
  assert.ok(daPlate.querySelector(".da-baseline"), "defenseArchitecture must render .da-baseline");
  assert.equal(daPlate.querySelectorAll(".da-phase").length, 3, "defenseArchitecture must render 3 .da-phase columns");
  assert.equal(daPlate.querySelectorAll(".da-layer").length, 5, "defenseArchitecture must render 5 D1..D5 .da-layer cards");
  assert.equal(daPlate.querySelectorAll(".da-kind-prob").length, 2, "D1 and D3 must render .da-kind-prob pills");
  assert.equal(daPlate.querySelectorAll(".da-kind-det").length, 3, "D2, D4, D5 must render .da-kind-det pills");
  assert.ok(daPlate.querySelector(".da-takeaway"), "defenseArchitecture must render .da-takeaway");
  assert.equal(daPlate.querySelectorAll("untrusted_telemetry").length, 0, "<untrusted_telemetry> must render as textContent, never an HTML tag");
  assert.match(daPlate.textContent, /<untrusted_telemetry>/);

  // Slide 11 redteamProcess plate must render 4 workflow steps and 4 SIEM impact cards
  deck.goToSlide(11);
  const rtPlate = stage.querySelector('[data-plate-type="redteamProcess"]');
  assert.ok(rtPlate, "Slide 11 must render redteamProcess plate");
  assert.ok(rtPlate.querySelector(".rt-steps"), "redteamProcess must render .rt-steps");
  assert.equal(rtPlate.querySelectorAll(".rt-step").length, 4, "redteamProcess must render 4 .rt-step cards");
  assert.ok(rtPlate.querySelector(".rt-impacts"), "redteamProcess must render .rt-impacts");
  assert.equal(rtPlate.querySelectorAll(".rt-impact").length, 4, "redteamProcess must render 4 .rt-impact cards");

  // Print deck must contain all 21 slides (18 main + 3 appendix)
  const printSlides = document.getElementById("printDeck").querySelectorAll(".print-slide");
  assert.equal(printSlides.length, 21);
});

test("zero duplicate [id] values across document.body while Slide 5 and printDeck coexist", () => {
  const { document } = bootPresent("#slide-5");
  const stageMarkers = document.getElementById("stage").querySelectorAll("marker");
  const printMarkers = document.getElementById("printDeck").querySelectorAll("marker");
  assert.ok(stageMarkers.length >= 2, "Slide 5 stage must render trust-boundary SVG markers");
  assert.ok(printMarkers.length >= 2, "printDeck must render trust-boundary SVG markers");

  const withId = document.body.querySelectorAll("[id]");
  const ids = withId.map((node) => node.getAttribute("id"));
  const seen = new Set();
  const duplicates = [];
  for (const id of ids) {
    if (seen.has(id)) duplicates.push(id);
    seen.add(id);
  }
  assert.deepEqual(duplicates, [], `Duplicate IDs found in document.body: ${duplicates.join(", ")}`);
});

test("toggleFullscreen stays false/inactive when requestFullscreen rejects", async () => {
  const { document } = bootPresent("#slide-1");
  const fullscreenBtn = document.getElementById("fullscreenBtn");
  document.documentElement.requestFullscreen = () => Promise.reject(new Error("denied"));

  fullscreenBtn.click();
  await Promise.resolve();

  assert.equal(fullscreenBtn.getAttribute("aria-pressed"), "false");
  assert.equal(fullscreenBtn.classList.contains("is-active"), false);
});

test("hashchange matching current state does not trigger a double render", () => {
  const { document, window, deck } = bootPresent("#slide-1");
  deck.goToSlide(2);
  const stage = document.getElementById("stage");
  const firstChild = stage.children[0];
  assert.ok(firstChild, "Slide 2 must render a child into #stage");

  window.dispatchHashChange("#slide-2");
  assert.ok(stage.children[0] === firstChild, "Matching hashchange must not re-render #stage");
});

test("Appendix bar pills render clean short titles without mid-word truncation and mobile CSS avoids fixed overlap", () => {
  const { document, css } = bootPresent("#appendix-1");
  const pills = document.getElementById("appendixBar").querySelectorAll(".appendix-pill");
  assert.deepEqual(
    pills.map((p) => p.textContent),
    ["A1: Bypass containment", "A2: Working dev snapshot", "A3: Future work"]
  );

  const mobileMatch = css.match(/@media\s*\(max-width:\s*960px\)\s*\{[\s\S]*?\n\}/);
  assert.ok(mobileMatch, "present.css must contain @media (max-width: 960px)");
  assert.match(mobileMatch[0], /\.appendix-bar\s*\{[^}]*position:\s*static/i);
  assert.match(mobileMatch[0], /\.appendix-bar\.open\s*~\s*\.stage\s*\{[^}]*padding-top:\s*16px/i);
});

test("Overview modal moves focus to overviewClose on open and restores focus to overviewBtn on close", () => {
  const { document, deck } = bootPresent("#slide-1");
  const overviewBtn = document.getElementById("overviewBtn");
  const overviewClose = document.getElementById("overviewClose");

  deck.toggleOverview(true);
  assert.ok(document.activeElement === overviewClose, "Opening overview modal must focus #overviewClose");

  deck.toggleOverview(false);
  assert.ok(document.activeElement === overviewBtn, "Closing overview modal must restore focus to #overviewBtn");
});
