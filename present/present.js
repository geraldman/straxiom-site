(function () {
  "use strict";

  const DATA = window.STRAXIOM_PRESENT;
  const WIDGETS = window.STRAXIOM_WIDGETS;
  if (!DATA) return;

  const MAIN_SLIDES = DATA.MAIN_SLIDES || [];
  const APPENDIX_SLIDES = DATA.APPENDIX_SLIDES || [];
  const ACTS = DATA.ACTS || [];
  const WIDGET_DATA = DATA.WIDGET_DATA || {};

  const els = {
    progressFill: document.getElementById("progressFill"),
    actNav: document.getElementById("actNav"),
    stage: document.getElementById("stage"),
    counterText: document.getElementById("counterText"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    overviewBtn: document.getElementById("overviewBtn"),
    notesBtn: document.getElementById("notesBtn"),
    appendixBtn: document.getElementById("appendixBtn"),
    fullscreenBtn: document.getElementById("fullscreenBtn"),
    returnMainBtn: document.getElementById("returnMainBtn"),
    overviewModal: document.getElementById("overviewModal"),
    overviewGrid: document.getElementById("overviewGrid"),
    overviewClose: document.getElementById("overviewClose"),
    notesDrawer: document.getElementById("notesDrawer"),
    notesBody: document.getElementById("notesBody"),
    notesClose: document.getElementById("notesClose"),
    printDeck: document.getElementById("printDeck"),
    appendixBar: document.getElementById("appendixBar")
  };

  const state = {
    mode: "main",
    index: 0,
    lastMainIndex: 0
  };

  let overviewOpen = false;
  let notesOpen = false;
  let actButtons = [];
  let appendixPills = [];
  let activeWidgetHandle = null;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function isExpectationTone(badgeText) {
    return /Expected|Illustrative|Working Dev Snapshot|Pre-Registered|Pre-Build|Blueprint/i.test(
      badgeText || ""
    );
  }

  function isInteractiveControl(node) {
    let cursor = node;
    while (cursor && cursor.nodeType === 1) {
      const tag = (cursor.tagName || "").toUpperCase();
      if (
        tag === "BUTTON" ||
        tag === "A" ||
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT"
      ) {
        return true;
      }
      if (cursor.getAttribute && cursor.getAttribute("role") === "button") {
        return true;
      }
      if (cursor.getAttribute && cursor.getAttribute("contenteditable") === "true") {
        return true;
      }
      cursor = cursor.parentElement;
    }
    return false;
  }

  function isTextInput(node) {
    let cursor = node;
    while (cursor && cursor.nodeType === 1) {
      const tag = (cursor.tagName || "").toUpperCase();
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return true;
      }
      if (cursor.getAttribute && cursor.getAttribute("contenteditable") === "true") {
        return true;
      }
      cursor = cursor.parentElement;
    }
    return false;
  }

  function isInsideStage(node) {
    if (!els.stage || !node) return false;
    let cursor = node;
    while (cursor) {
      if (cursor === els.stage) return true;
      cursor = cursor.parentElement;
    }
    return false;
  }

  function getActiveSlide() {
    if (state.mode === "appendix") {
      return APPENDIX_SLIDES[state.index] || APPENDIX_SLIDES[0];
    }
    return MAIN_SLIDES[state.index] || MAIN_SLIDES[0];
  }

  // ---------------------------------------------------------------------------
  // Widget mounting
  // ---------------------------------------------------------------------------
  function mountSlideWidget(container, widgetKey) {
    if (!WIDGETS || !widgetKey) return null;
    if (widgetKey === "detectionGap") {
      return WIDGETS.mountDetectionGap(container, WIDGET_DATA.detectionGap) || null;
    } else if (widgetKey === "trustBoundary") {
      return WIDGETS.mountTrustBoundary(container, WIDGET_DATA.trustBoundary) || null;
    } else if (widgetKey === "defenseSimulator") {
      return WIDGETS.mountDefenseSimulator(container, WIDGET_DATA.defenseSimulator) || null;
    } else if (widgetKey === "comparatorMatrix") {
      return WIDGETS.mountComparatorMatrix(container, WIDGET_DATA.comparatorMatrix) || null;
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  // Static plate renderers (16 plate.type values)
  // ---------------------------------------------------------------------------
  function renderThesisStrip(plate) {
    const wrap = el("div", "plate-thesis");
    const grid = el("div", "thesis-stages");
    const stages = plate.stages || [];
    for (let i = 0; i < stages.length; i++) {
      const st = stages[i];
      const item = el("div", "thesis-stage tone-" + (st.tone || "signal"));
      item.appendChild(el("span", "thesis-step", st.step));
      item.appendChild(el("h3", "thesis-stage-title", st.title));
      item.appendChild(el("p", "thesis-stage-body", st.body));
      grid.appendChild(item);
    }
    wrap.appendChild(grid);

    if (Array.isArray(plate.meta) && plate.meta.length > 0) {
      const metaRow = el("div", "thesis-meta");
      for (let i = 0; i < plate.meta.length; i++) {
        const m = plate.meta[i];
        const cell = el("div", "thesis-meta-cell");
        cell.appendChild(el("span", "thesis-meta-label", m.label));
        cell.appendChild(el("span", "thesis-meta-value", m.value));
        metaRow.appendChild(cell);
      }
      wrap.appendChild(metaRow);
    }
    return wrap;
  }

  function renderInjectionAnatomy(plate) {
    const wrap = el("div", "plate-anatomy");
    if (plate.title) {
      wrap.appendChild(el("div", "plate-head-title", plate.title));
    }

    const records = plate.records || [];
    for (let i = 0; i < records.length; i++) {
      const rec = records[i];
      const box = el("div", "anatomy-record");
      const recHead = el("div", "anatomy-record-head");
      recHead.appendChild(el("span", "anatomy-source", rec.source));
      recHead.appendChild(el("code", "anatomy-stream", rec.stream));
      box.appendChild(recHead);

      const fieldList = el("div", "anatomy-fields");
      const fields = rec.fields || [];
      for (let f = 0; f < fields.length; f++) {
        const fld = fields[f];
        const row = el("div", "anatomy-field trust-" + (fld.trust || "constrained"));
        const top = el("div", "anatomy-field-top");
        top.appendChild(el("code", "anatomy-key", fld.key));
        top.appendChild(el("span", "anatomy-trust-note", fld.note));
        row.appendChild(top);
        const valPre = el("pre", "anatomy-val");
        valPre.appendChild(el("code", null, fld.value));
        row.appendChild(valPre);
        fieldList.appendChild(row);
      }
      box.appendChild(fieldList);
      wrap.appendChild(box);
    }

    if (plate.flowSummary) {
      wrap.appendChild(el("div", "anatomy-flow", plate.flowSummary));
    }
    return wrap;
  }

  function renderScopeMatrix(plate) {
    const wrap = el("div", "plate-scope");
    const builtCol = el("div", "scope-col scope-built");
    builtCol.appendChild(el("h3", "scope-col-head", plate.builtHeading));
    const builtList = el("div", "scope-list");
    const built = plate.built || [];
    for (let i = 0; i < built.length; i++) {
      const item = built[i];
      const row = el("div", "scope-item");
      const head = el("div", "scope-item-head");
      head.appendChild(el("span", "scope-item-title", item.title));
      if (item.ref) head.appendChild(el("code", "scope-ref", item.ref));
      row.appendChild(head);
      row.appendChild(el("p", "scope-item-body", item.body));
      builtList.appendChild(row);
    }
    builtCol.appendChild(builtList);

    const rejCol = el("div", "scope-col scope-rejected");
    rejCol.appendChild(el("h3", "scope-col-head", plate.rejectedHeading));
    const rejList = el("div", "scope-list");
    const rejected = plate.rejected || [];
    for (let i = 0; i < rejected.length; i++) {
      const item = rejected[i];
      const row = el("div", "scope-item is-rejected");
      const head = el("div", "scope-item-head");
      head.appendChild(el("span", "scope-item-title", item.title));
      if (item.ref) head.appendChild(el("code", "scope-ref is-alert", item.ref));
      row.appendChild(head);
      row.appendChild(el("p", "scope-item-body", item.body));
      rejList.appendChild(row);
    }
    rejCol.appendChild(rejList);

    wrap.append(builtCol, rejCol);
    return wrap;
  }

  function renderEcsPipeline(plate) {
    const wrap = el("div", "plate-ecs");

    const srcCol = el("div", "ecs-col");
    srcCol.appendChild(el("div", "ecs-col-label", "Raw Linux sources"));
    const sources = plate.sources || [];
    for (let i = 0; i < sources.length; i++) {
      const s = sources[i];
      const card = el("div", "ecs-node ecs-source");
      card.appendChild(el("div", "ecs-node-title", s.name));
      card.appendChild(el("div", "ecs-node-detail", s.detail));
      srcCol.appendChild(card);
    }

    const midCol = el("div", "ecs-col ecs-col-mid");
    const tr = plate.transform || {};
    midCol.appendChild(el("div", "ecs-col-label", "Normalization"));
    const trBox = el("div", "ecs-transform");
    trBox.appendChild(el("div", "ecs-node-title", tr.title));
    trBox.appendChild(el("code", "ecs-schema-tag", tr.schema));
    const fieldGrid = el("div", "ecs-field-chips");
    const fields = tr.fields || [];
    for (let i = 0; i < fields.length; i++) {
      fieldGrid.appendChild(el("code", "ecs-field-chip", fields[i]));
    }
    trBox.appendChild(fieldGrid);
    if (tr.preserved) {
      trBox.appendChild(el("div", "ecs-preserved", tr.preserved));
    }
    midCol.appendChild(trBox);

    const outCol = el("div", "ecs-col");
    outCol.appendChild(el("div", "ecs-col-label", "Deterministic consumers"));
    const consumers = plate.consumers || [];
    for (let i = 0; i < consumers.length; i++) {
      const c = consumers[i];
      const card = el("div", "ecs-node ecs-consumer");
      card.appendChild(el("div", "ecs-node-title", c.title));
      card.appendChild(el("div", "ecs-node-detail", c.body));
      outCol.appendChild(card);
    }

    wrap.append(srcCol, midCol, outCol);
    return wrap;
  }

  function renderToolsTable(plate) {
    const wrap = el("div", "plate-tools-only");
    if (plate.caption) {
      wrap.appendChild(el("div", "plate-head-title", plate.caption));
    }

    const tblWrap = el("div", "tg-table-wrap");
    const table = el("table", "tg-table");
    const thead = el("thead");
    const hRow = el("tr");
    hRow.append(
      el("th", null, "Tool"),
      el("th", null, "Access"),
      el("th", null, "Bounded scope")
    );
    thead.appendChild(hRow);
    const tbody = el("tbody");
    const tools = plate.tools || [];
    for (let i = 0; i < tools.length; i++) {
      const t = tools[i];
      const isDenied = /denied/i.test(t.access);
      const isProposal = /proposal/i.test(t.access);
      const tr = el("tr", isDenied ? "is-denied" : "");
      const nameTd = el("td");
      nameTd.appendChild(el("code", "tg-tool-name", t.name));
      const accTd = el("td");
      const tone = isDenied ? "alert" : isProposal ? "signal" : "pass";
      accTd.appendChild(el("span", "tg-pill tone-" + tone, t.access));
      const scopeTd = el("td", "tg-scope", t.scope);
      tr.append(nameTd, accTd, scopeTd);
      tbody.appendChild(tr);
    }
    table.append(thead, tbody);
    tblWrap.appendChild(table);
    wrap.appendChild(tblWrap);
    return wrap;
  }

  function renderGatewayHumanGate(plate) {
    const wrap = el("div", "plate-gateway-human");

    if (plate.gateway) {
      const gw = el("div", "gh-gateway");
      gw.appendChild(el("h3", "gh-section-title", plate.gateway.title));
      if (plate.gateway.summary) {
        gw.appendChild(el("p", "gh-section-summary", plate.gateway.summary));
      }
      const routesRow = el("div", "gh-routes");
      const routes = plate.gateway.routes || [];
      for (let i = 0; i < routes.length; i++) {
        const r = routes[i];
        const card = el("div", "gh-route tone-" + (r.tone || "signal"));
        if (r.tag) {
          card.appendChild(el("span", "tg-pill tone-" + (r.tone || "signal"), r.tag));
        }
        card.appendChild(el("div", "gh-route-name", r.name));
        card.appendChild(el("p", "gh-route-detail", r.detail));
        routesRow.appendChild(card);
      }
      gw.appendChild(routesRow);
      wrap.appendChild(gw);
    }

    if (plate.humanGate) {
      const hg = el("div", "gh-human-gate");
      hg.appendChild(el("h3", "gh-gate-title", plate.humanGate.title));
      if (plate.humanGate.summary) {
        hg.appendChild(el("p", "gh-section-summary", plate.humanGate.summary));
      }
      const gList = plate.humanGate.guarantees || [];
      if (gList.length > 0) {
        const gGrid = el("div", "gh-guarantees");
        for (let i = 0; i < gList.length; i++) {
          const g = gList[i];
          const item = el("div", "gh-guarantee");
          item.appendChild(el("div", "gh-guarantee-label", g.label));
          item.appendChild(el("p", "gh-guarantee-detail", g.detail));
          gGrid.appendChild(item);
        }
        hg.appendChild(gGrid);
      }
      wrap.appendChild(hg);
    }

    return wrap;
  }

  function renderSocWorkflow(plate) {
    const wrap = el("div", "plate-soc-workflow");
    const lanesGrid = el("div", "sw-lanes");
    const lanes = plate.lanes || [];
    for (let i = 0; i < lanes.length; i++) {
      const lane = lanes[i];
      const tone = lane.tone || "signal";
      const col = el("div", "sw-lane tone-" + tone);
      const head = el("div", "sw-lane-head");
      head.appendChild(el("h3", "sw-lane-role", lane.role));
      if (lane.tag) {
        head.appendChild(el("span", "tg-pill tone-" + tone, lane.tag));
      }
      col.appendChild(head);
      if (lane.route) {
        col.appendChild(el("code", "sw-lane-route", lane.route));
      }
      const ul = el("ul", "sw-actions");
      const actions = lane.actions || [];
      for (let j = 0; j < actions.length; j++) {
        ul.appendChild(el("li", null, actions[j]));
      }
      col.appendChild(ul);
      lanesGrid.appendChild(col);
    }
    wrap.appendChild(lanesGrid);

    if (plate.policyNote) {
      wrap.appendChild(el("div", "sw-policy-note", plate.policyNote));
    }
    return wrap;
  }

  function renderRedteamProcess(plate) {
    const wrap = el("div", "plate-redteam-proc");

    const stepsGrid = el("div", "rt-steps");
    const steps = plate.steps || [];
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      const card = el("div", "rt-step");
      const head = el("div", "rt-step-head");
      if (st.step) {
        head.appendChild(el("code", "rt-step-num", st.step));
      }
      head.appendChild(el("h3", "rt-step-title", st.title));
      card.appendChild(head);
      card.appendChild(el("p", "rt-step-detail", st.detail));
      stepsGrid.appendChild(card);
    }
    wrap.appendChild(stepsGrid);

    const impactsSec = el("div", "rt-impacts-section");
    if (plate.impactsHeading) {
      impactsSec.appendChild(el("h3", "rt-impacts-head", plate.impactsHeading));
    }
    const impGrid = el("div", "rt-impacts");
    const impacts = plate.impacts || [];
    for (let i = 0; i < impacts.length; i++) {
      const imp = impacts[i];
      const card = el("div", "rt-impact");
      card.appendChild(el("div", "rt-impact-title", imp.title));
      card.appendChild(el("p", "rt-impact-detail", imp.detail));
      impGrid.appendChild(card);
    }
    impactsSec.appendChild(impGrid);
    wrap.appendChild(impactsSec);

    return wrap;
  }

  function renderDefenseArchitecture(plate) {
    const wrap = el("div", "plate-def-arch");

    if (plate.baseline) {
      const base = el("div", "da-baseline");
      const baseHead = el("div", "da-baseline-head");
      baseHead.appendChild(el("code", "da-layer-id is-control", plate.baseline.id));
      baseHead.appendChild(el("span", "da-layer-name", plate.baseline.name));
      if (plate.baseline.kind) {
        baseHead.appendChild(el("span", "da-kind da-kind-ctrl", plate.baseline.kind));
      }
      base.appendChild(baseHead);
      base.appendChild(el("p", "da-layer-mech", plate.baseline.mechanism));
      wrap.appendChild(base);
    }

    const phasesGrid = el("div", "da-phases");
    const phases = plate.phases || [];
    for (let i = 0; i < phases.length; i++) {
      const ph = phases[i];
      const col = el("div", "da-phase");
      const head = el("div", "da-phase-head");
      if (ph.step) {
        head.appendChild(el("code", "da-phase-step", ph.step));
      }
      head.appendChild(el("h3", "da-phase-title", ph.title));
      if (ph.subtitle) {
        head.appendChild(el("span", "da-phase-sub", ph.subtitle));
      }
      col.appendChild(head);

      const list = el("div", "da-phase-layers");
      const layers = ph.layers || [];
      for (let j = 0; j < layers.length; j++) {
        const lyr = layers[j];
        const isDet = /deterministic/i.test(lyr.kind || "");
        const card = el("div", "da-layer " + (isDet ? "is-det" : "is-prob"));
        const lHead = el("div", "da-layer-head");
        const lIdent = el("div", "da-layer-ident");
        lIdent.appendChild(el("code", "da-layer-id", lyr.id));
        lIdent.appendChild(el("span", "da-layer-name", lyr.name));
        lHead.appendChild(lIdent);
        if (lyr.kind) {
          lHead.appendChild(
            el("span", "da-kind " + (isDet ? "da-kind-det" : "da-kind-prob"), lyr.kind)
          );
        }
        card.appendChild(lHead);
        card.appendChild(el("p", "da-layer-mech", lyr.mechanism));
        list.appendChild(card);
      }
      col.appendChild(list);
      phasesGrid.appendChild(col);
    }
    wrap.appendChild(phasesGrid);

    if (plate.takeaway) {
      wrap.appendChild(el("div", "da-takeaway", plate.takeaway));
    }
    return wrap;
  }

  function renderBenchmarkScorecard(plate) {
    const wrap = el("div", "plate-scorecard");
    const grid = el("div", "scorecard-grid");
    const quadrants = plate.quadrants || [];
    for (let i = 0; i < quadrants.length; i++) {
      const q = quadrants[i];
      const box = el("div", "sc-quadrant");
      const head = el("div", "sc-head");
      head.appendChild(el("code", "sc-code", q.code));
      head.appendChild(el("h3", "sc-title", q.title));
      box.appendChild(head);
      box.appendChild(el("div", "sc-comparison", q.comparison));
      box.appendChild(el("p", "sc-question", q.question));

      const tbl = el("table", "sc-table");
      const tbody = el("tbody");
      const targets = q.targets || [];
      for (let t = 0; t < targets.length; t++) {
        const tg = targets[t];
        const tr = el("tr");
        tr.appendChild(el("td", "sc-metric", tg.metric));
        const valTd = el("td", "sc-target");
        valTd.appendChild(el("code", null, tg.target));
        tr.appendChild(valTd);
        const stTd = el("td", "sc-status");
        stTd.appendChild(el("span", "sc-status-pill", tg.status));
        tr.appendChild(stTd);
        tbody.appendChild(tr);
      }
      tbl.appendChild(tbody);
      box.appendChild(tbl);
      grid.appendChild(box);
    }
    wrap.appendChild(grid);

    if (plate.footnote) {
      wrap.appendChild(el("p", "plate-footnote is-warn", plate.footnote));
    }
    return wrap;
  }

  function renderEvalHygiene(plate) {
    const wrap = el("div", "plate-hygiene");
    const grid = el("div", "hygiene-grid");
    const steps = plate.steps || [];
    for (let i = 0; i < steps.length; i++) {
      const st = steps[i];
      const box = el("div", "hygiene-step");
      box.appendChild(el("h3", "hygiene-label", st.label));
      const ul = el("ul", "hygiene-list");
      const items = st.items || [];
      for (let j = 0; j < items.length; j++) {
        ul.appendChild(el("li", null, items[j]));
      }
      box.appendChild(ul);
      grid.appendChild(box);
    }
    wrap.appendChild(grid);
    return wrap;
  }

  function renderBlueprintRoadmap(plate) {
    const wrap = el("div", "plate-roadmap");

    const track = el("div", "roadmap-track");
    const stages = plate.stages || [];
    for (let i = 0; i < stages.length; i++) {
      const s = stages[i];
      const node = el("div", "roadmap-stage");
      node.appendChild(el("code", "roadmap-num", s.num));
      node.appendChild(el("div", "roadmap-title", s.title));
      node.appendChild(el("div", "roadmap-detail", s.detail));
      track.appendChild(node);
    }
    wrap.appendChild(track);

    const prompts = plate.mentorPrompts || [];
    const hasPrompts = prompts.length > 0;
    const lower = el("div", "roadmap-lower" + (hasPrompts ? "" : " is-two-col"));

    const mustBox = el("div", "roadmap-col is-must");
    mustBox.appendChild(el("h3", "roadmap-col-head", "Must-have (never cut)"));
    const mustUl = el("ul", "roadmap-list");
    const mustHave = plate.mustHave || [];
    for (let i = 0; i < mustHave.length; i++) {
      mustUl.appendChild(el("li", null, mustHave[i]));
    }
    mustBox.appendChild(mustUl);

    const defBox = el("div", "roadmap-col is-deferred");
    defBox.appendChild(el("h3", "roadmap-col-head", "Explicitly deferred (D-033)"));
    const defUl = el("ul", "roadmap-list");
    const deferred = plate.deferred || [];
    for (let i = 0; i < deferred.length; i++) {
      defUl.appendChild(el("li", null, deferred[i]));
    }
    defBox.appendChild(defUl);

    lower.append(mustBox, defBox);

    if (hasPrompts) {
      const promptsBox = el("div", "roadmap-col is-prompts");
      promptsBox.appendChild(el("h3", "roadmap-col-head", "Mentor review prompts"));
      const pOl = el("ol", "roadmap-prompts");
      for (let i = 0; i < prompts.length; i++) {
        pOl.appendChild(el("li", null, prompts[i]));
      }
      promptsBox.appendChild(pOl);
      lower.appendChild(promptsBox);
    }

    wrap.appendChild(lower);
    return wrap;
  }

  function renderDeliverablesReview(plate) {
    const wrap = el("div", "plate-deliverables");
    const grid = el("div", "deliv-grid");

    const delivCol = el("div", "deliv-col is-deliverables");
    delivCol.appendChild(el("h3", "deliv-col-head", plate.deliverablesHeading || "Final repo deliverables"));
    const list = el("div", "deliv-list");
    const items = plate.deliverables || [];
    for (let i = 0; i < items.length; i++) {
      const d = items[i];
      const row = el("div", "deliv-item");
      row.appendChild(el("code", "deliv-num", d.num));
      const copy = el("div", "deliv-copy");
      copy.appendChild(el("div", "deliv-title", d.title));
      copy.appendChild(el("p", "deliv-detail", d.detail));
      row.appendChild(copy);
      list.appendChild(row);
    }
    delivCol.appendChild(list);

    const promptsCol = el("div", "deliv-col is-prompts");
    promptsCol.appendChild(el("h3", "deliv-col-head", plate.promptsHeading || "Mentor metric review prompts"));
    const pOl = el("ol", "deliv-prompts");
    const prompts = plate.mentorPrompts || [];
    for (let i = 0; i < prompts.length; i++) {
      pOl.appendChild(el("li", null, prompts[i]));
    }
    promptsCol.appendChild(pOl);

    grid.append(delivCol, promptsCol);
    wrap.appendChild(grid);

    if (plate.appendixHint) {
      wrap.appendChild(el("div", "deliv-appendix-hint", plate.appendixHint));
    }
    return wrap;
  }

  function renderBypassLifecycle(plate) {
    const wrap = el("div", "plate-bypass");

    const band1 = el("div", "bypass-section");
    band1.appendChild(el("div", "bypass-section-head", "Band 1 — Defense-in-depth lifecycle"));
    const bandGrid = el("div", "bypass-bands");
    const bands = plate.bands || [];
    for (let i = 0; i < bands.length; i++) {
      const b = bands[i];
      const cell = el("div", "bypass-band");
      cell.appendChild(el("div", "bypass-stage", b.stage));
      cell.appendChild(el("code", "bypass-layers", b.layers));
      cell.appendChild(el("p", "bypass-role", b.role));
      const outcome = el("div", "bypass-if");
      outcome.appendChild(el("strong", null, "If pre-LLM bypassed: "));
      outcome.appendChild(document.createTextNode(b.ifBypassed));
      cell.appendChild(outcome);
      bandGrid.appendChild(cell);
    }
    band1.appendChild(bandGrid);

    const band2 = el("div", "bypass-section");
    band2.appendChild(el("div", "bypass-section-head", "Band 2 — LLM corruption boundary"));
    const corrGrid = el("div", "bypass-corrupt-grid");
    const corr = plate.corruptionModel || [];
    for (let i = 0; i < corr.length; i++) {
      const c = corr[i];
      const cell = el("div", "bypass-corrupt tone-" + (c.tone || "pass"));
      const top = el("div", "bypass-corrupt-head");
      top.appendChild(el("span", "bypass-corrupt-scope", c.scope));
      top.appendChild(el("span", "tg-pill tone-" + (c.tone || "pass"), c.status));
      cell.appendChild(top);
      cell.appendChild(el("p", "bypass-corrupt-detail", c.detail));
      corrGrid.appendChild(cell);
    }
    band2.appendChild(corrGrid);

    const band3 = el("div", "bypass-section");
    band3.appendChild(el("div", "bypass-section-head", "Band 3 — Four-step remediation loop"));
    const remGrid = el("div", "bypass-rem-grid");
    const rem = plate.remediationLoop || [];
    for (let i = 0; i < rem.length; i++) {
      const r = rem[i];
      const cell = el("div", "bypass-rem");
      cell.appendChild(el("code", "bypass-rem-step", "0" + r.step));
      cell.appendChild(el("div", "bypass-rem-title", r.title));
      cell.appendChild(el("div", "bypass-rem-detail", r.detail));
      remGrid.appendChild(cell);
    }
    band3.appendChild(remGrid);

    wrap.append(band1, band2, band3);
    return wrap;
  }

  function renderWorkingMetrics(plate) {
    const wrap = el("div", "plate-working-metrics");
    if (plate.stamp) {
      wrap.appendChild(el("div", "w-banner wm-stamp", plate.stamp));
    }

    const panels = plate.panels || [];
    const topGrid = el("div", "wm-top-grid");

    for (let i = 0; i < panels.length; i++) {
      const p = panels[i];
      if (Array.isArray(p.items)) {
        const panel = el("div", "wm-panel");
        panel.appendChild(el("h3", "wm-panel-title", p.title));
        const list = el("dl", "wm-dl");
        for (let k = 0; k < p.items.length; k++) {
          const row = el("div", "wm-dl-row");
          row.appendChild(el("dt", "wm-dt", p.items[k].label));
          row.appendChild(el("dd", "wm-dd", p.items[k].value));
          list.appendChild(row);
        }
        panel.appendChild(list);
        topGrid.appendChild(panel);
      }
    }
    wrap.appendChild(topGrid);

    for (let i = 0; i < panels.length; i++) {
      const p = panels[i];
      if (Array.isArray(p.rows)) {
        const panel = el("div", "wm-panel wm-table-panel");
        panel.appendChild(el("h3", "wm-panel-title", p.title));
        const tblWrap = el("div", "tg-table-wrap");
        const table = el("table", "wm-table");
        const thead = el("thead");
        const hr = el("tr");
        hr.append(
          el("th", null, "Configuration"),
          el("th", null, "Precision"),
          el("th", null, "FPR"),
          el("th", null, "Ruled recall"),
          el("th", null, "Novel recall"),
          el("th", null, "Hard-neg L2 flood")
        );
        thead.appendChild(hr);
        const tbody = el("tbody");
        for (let r = 0; r < p.rows.length; r++) {
          const row = p.rows[r];
          const tr = el("tr");
          tr.append(
            el("td", "wm-cfg", row.config),
            el("td", "wm-num", row.precision),
            el("td", "wm-num", row.fpr),
            el("td", "wm-num", row.ruledRecall),
            el("td", "wm-num", row.novelRecall),
            el("td", "wm-num wm-hn", row.hnFlood)
          );
          tbody.appendChild(tr);
        }
        table.append(thead, tbody);
        tblWrap.appendChild(table);
        panel.appendChild(tblWrap);

        if (Array.isArray(p.highlights) && p.highlights.length > 0) {
          const hlUl = el("ul", "wm-highlights");
          for (let h = 0; h < p.highlights.length; h++) {
            hlUl.appendChild(el("li", null, p.highlights[h]));
          }
          panel.appendChild(hlUl);
        }
        wrap.appendChild(panel);
      }
    }

    if (plate.upcomingNote) {
      wrap.appendChild(el("p", "plate-footnote is-warn", plate.upcomingNote));
    }
    return wrap;
  }

  function renderFutureWork(plate) {
    const wrap = el("div", "plate-future");

    const band1 = el("div", "fw-section");
    band1.appendChild(el("div", "bypass-section-head", plate.innovationsHeading));
    const innGrid = el("div", "fw-innovations");
    const innovations = plate.innovations || [];
    for (let i = 0; i < innovations.length; i++) {
      const inn = innovations[i];
      const box = el("div", "fw-innovation");
      box.appendChild(el("h3", "fw-inn-title", inn.title));
      const prob = el("p", "fw-inn-p");
      prob.appendChild(el("strong", null, "Problem: "));
      prob.appendChild(document.createTextNode(inn.problem));
      const appr = el("p", "fw-inn-p");
      appr.appendChild(el("strong", null, "Approach: "));
      appr.appendChild(document.createTextNode(inn.approach));
      box.append(prob, appr);
      if (inn.targetCheck) {
        box.appendChild(el("div", "fw-target-check", inn.targetCheck));
      }
      innGrid.appendChild(box);
    }
    band1.appendChild(innGrid);

    const band2 = el("div", "fw-section");
    band2.appendChild(el("div", "bypass-section-head", plate.roadmapHeading));
    const grpGrid = el("div", "fw-groups");
    const groups = plate.roadmapGroups || [];
    for (let i = 0; i < groups.length; i++) {
      const grp = groups[i];
      const col = el("div", "fw-group");
      col.appendChild(el("h3", "fw-group-title", grp.group));
      const ul = el("ul", "roadmap-list");
      const items = grp.items || [];
      for (let j = 0; j < items.length; j++) {
        ul.appendChild(el("li", null, items[j]));
      }
      col.appendChild(ul);
      grpGrid.appendChild(col);
    }
    band2.appendChild(grpGrid);

    wrap.append(band1, band2);
    return wrap;
  }

  function renderStaticPlate(plate) {
    let node;
    switch (plate.type) {
      case "thesisStrip":
        node = renderThesisStrip(plate);
        break;
      case "injectionAnatomy":
        node = renderInjectionAnatomy(plate);
        break;
      case "scopeMatrix":
        node = renderScopeMatrix(plate);
        break;
      case "ecsPipeline":
        node = renderEcsPipeline(plate);
        break;
      case "toolsTable":
        node = renderToolsTable(plate);
        break;
      case "gatewayHumanGate":
        node = renderGatewayHumanGate(plate);
        break;
      case "socWorkflow":
        node = renderSocWorkflow(plate);
        break;
      case "defenseArchitecture":
        node = renderDefenseArchitecture(plate);
        break;
      case "redteamProcess":
        node = renderRedteamProcess(plate);
        break;
      case "benchmarkScorecard":
        node = renderBenchmarkScorecard(plate);
        break;
      case "evalHygiene":
        node = renderEvalHygiene(plate);
        break;
      case "blueprintRoadmap":
        node = renderBlueprintRoadmap(plate);
        break;
      case "deliverablesReview":
        node = renderDeliverablesReview(plate);
        break;
      case "bypassLifecycle":
        node = renderBypassLifecycle(plate);
        break;
      case "workingMetrics":
        node = renderWorkingMetrics(plate);
        break;
      case "futureWork":
        node = renderFutureWork(plate);
        break;
      default:
        node = el("div", "plate-unknown", plate.type || "plate");
        break;
    }
    node.setAttribute("data-plate-type", plate.type);
    return node;
  }

  // ---------------------------------------------------------------------------
  // Slide composition builder (open | split | bench)
  // ---------------------------------------------------------------------------
  function buildPointsNode(points, isHorizontal) {
    if (!Array.isArray(points) || points.length === 0) return null;
    const list = el("div", isHorizontal ? "point-row" : "point-list");
    for (let i = 0; i < points.length; i++) {
      const pt = points[i];
      const item = el("div", "point-item tone-" + (pt.tone || "signal"));
      item.appendChild(el("div", "point-heading", pt.heading));
      item.appendChild(el("p", "point-body", pt.body));
      list.appendChild(item);
    }
    return list;
  }

  function buildSlideShell(slide, isAppendix, onWidgetMounted) {
    const layout = slide.layout || "open";
    const shell = el(
      "article",
      "slide-shell layout-" + layout + (isAppendix ? " is-appendix" : "")
    );
    shell.setAttribute("data-slide-id", slide.id);

    const kickerText = isAppendix
      ? "Appendix " + slide.code + " — " + (slide.category || "Backup Q&A")
      : pad2(slide.number) + " / " + pad2(MAIN_SLIDES.length) + " — " + slide.actLabel;

    function buildBadge() {
      if (!slide.expectationBadge) return null;
      const cls = isExpectationTone(slide.expectationBadge)
        ? "expectation-badge is-warn"
        : "expectation-badge is-signal";
      return el("div", cls, slide.expectationBadge);
    }

    if (layout === "split") {
      const left = el("div", "slide-narrative");
      left.appendChild(el("div", "slide-kicker", kickerText));
      left.appendChild(el("h1", "slide-title", slide.title));
      left.appendChild(el("p", "slide-lead", slide.lead));
      const badge = buildBadge();
      if (badge) left.appendChild(badge);
      const pts = buildPointsNode(slide.points, false);
      if (pts) left.appendChild(pts);

      const right = el("div", "figure-plate");
      if (slide.widget) {
        const handle = mountSlideWidget(right, slide.widget);
        if (onWidgetMounted) onWidgetMounted(handle);
      } else if (slide.plate) {
        right.appendChild(renderStaticPlate(slide.plate));
      }

      shell.append(left, right);
    } else if (layout === "bench") {
      const head = el("div", "slide-bench-head");
      const headMain = el("div", "slide-bench-copy");
      headMain.appendChild(el("div", "slide-kicker", kickerText));
      headMain.appendChild(el("h1", "slide-title", slide.title));
      headMain.appendChild(el("p", "slide-lead", slide.lead));
      head.appendChild(headMain);
      const badge = buildBadge();
      if (badge) head.appendChild(badge);

      const plateWrap = el("div", "figure-plate is-bench");
      if (slide.widget) {
        const handle = mountSlideWidget(plateWrap, slide.widget);
        if (onWidgetMounted) onWidgetMounted(handle);
      } else if (slide.plate && slide.plate.type === "futureWork" && WIDGETS && WIDGETS.mountFutureArchitecture && slide.plate.architecturePins) {
        const handle = WIDGETS.mountFutureArchitecture(plateWrap, slide.plate, WIDGET_DATA.trustBoundary);
        if (onWidgetMounted) onWidgetMounted(handle);
      } else if (slide.plate) {
        plateWrap.appendChild(renderStaticPlate(slide.plate));
      }

      shell.append(head, plateWrap);
    } else {
      // Open narrative canvas
      const head = el("div", "slide-open-head");
      const headMain = el("div", "slide-open-copy");
      headMain.appendChild(el("div", "slide-kicker", kickerText));
      headMain.appendChild(el("h1", "slide-title", slide.title));
      headMain.appendChild(el("p", "slide-lead", slide.lead));
      head.appendChild(headMain);
      const badge = buildBadge();
      if (badge) head.appendChild(badge);
      shell.appendChild(head);

      const pts = buildPointsNode(slide.points, true);
      if (pts) shell.appendChild(pts);

      const plateWrap = el("div", "open-plate");
      if (slide.widget) {
        const handle = mountSlideWidget(plateWrap, slide.widget);
        if (onWidgetMounted) onWidgetMounted(handle);
      } else if (slide.plate) {
        plateWrap.appendChild(renderStaticPlate(slide.plate));
      }
      shell.appendChild(plateWrap);
    }

    return shell;
  }

  // ---------------------------------------------------------------------------
  // Chrome, navigation, overview, notes & print deck builders
  // ---------------------------------------------------------------------------
  function buildActNav() {
    if (!els.actNav) return;
    els.actNav.replaceChildren();
    actButtons = [];
    for (let i = 0; i < ACTS.length; i++) {
      const act = ACTS[i];
      const btn = el("button", "act-btn", act.label);
      btn.setAttribute("type", "button");
      btn.setAttribute("data-act", act.id);
      btn.addEventListener("click", function () {
        goToSlide(act.firstSlide);
      });
      els.actNav.appendChild(btn);
      actButtons.push({ id: act.id, el: btn });
    }
  }

  function buildAppendixBarPills() {
    if (!els.appendixBar) return;
    let pillContainer = els.appendixBar.querySelector(".appendix-pills");
    if (!pillContainer) {
      pillContainer = el("div", "appendix-pills");
      els.appendixBar.appendChild(pillContainer);
    }
    pillContainer.replaceChildren();
    appendixPills = [];
    for (let i = 0; i < APPENDIX_SLIDES.length; i++) {
      const app = APPENDIX_SLIDES[i];
      const btn = el("button", "appendix-pill", app.code + ": " + (app.shortTitle || app.title));
      btn.setAttribute("type", "button");
      btn.setAttribute("data-appendix-index", String(i));
      btn.addEventListener("click", function () {
        goToAppendix(i + 1);
      });
      pillContainer.appendChild(btn);
      appendixPills.push(btn);
    }
  }

  function buildOverviewGrid() {
    if (!els.overviewGrid) return;
    els.overviewGrid.replaceChildren();

    const mainHead = el("div", "ov-section-head", "Main blueprint deck (" + MAIN_SLIDES.length + " slides)");
    const mainList = el("div", "ov-cards");
    for (let i = 0; i < MAIN_SLIDES.length; i++) {
      const s = MAIN_SLIDES[i];
      const card = el("button", "ov-card");
      card.setAttribute("type", "button");
      card.setAttribute("data-ov-mode", "main");
      card.setAttribute("data-ov-index", String(i));
      const meta = el("div", "ov-card-meta");
      meta.appendChild(el("code", "ov-num", pad2(s.number)));
      meta.appendChild(el("span", "ov-act", s.actLabel));
      if (s.widget) meta.appendChild(el("span", "ov-tag", "Interactive"));
      card.appendChild(meta);
      card.appendChild(el("div", "ov-card-title", s.title));
      card.addEventListener("click", function () {
        toggleOverview(false);
        goToSlide(i + 1);
      });
      mainList.appendChild(card);
    }

    const appHead = el("div", "ov-section-head", "Backup Q&A appendix (3 plates)");
    const appList = el("div", "ov-cards ov-cards-appendix");
    for (let i = 0; i < APPENDIX_SLIDES.length; i++) {
      const a = APPENDIX_SLIDES[i];
      const card = el("button", "ov-card is-appendix");
      card.setAttribute("type", "button");
      card.setAttribute("data-ov-mode", "appendix");
      card.setAttribute("data-ov-index", String(i));
      const meta = el("div", "ov-card-meta");
      meta.appendChild(el("code", "ov-num", a.code));
      meta.appendChild(el("span", "ov-act", a.category || "Backup Q&A"));
      card.appendChild(meta);
      card.appendChild(el("div", "ov-card-title", a.title));
      card.addEventListener("click", function () {
        toggleOverview(false);
        goToAppendix(i + 1);
      });
      appList.appendChild(card);
    }

    els.overviewGrid.append(mainHead, mainList, appHead, appList);
  }

  function updateOverviewActive() {
    if (!els.overviewGrid) return;
    const cards = els.overviewGrid.querySelectorAll(".ov-card");
    for (let i = 0; i < cards.length; i++) {
      const m = cards[i].getAttribute("data-ov-mode");
      const idx = Number(cards[i].getAttribute("data-ov-index"));
      const active = m === state.mode && idx === state.index;
      cards[i].classList.toggle("is-active", active);
      cards[i].setAttribute("aria-current", active ? "true" : "false");
    }
  }

  function renderNotes() {
    if (!els.notesBody) return;
    const slide = getActiveSlide();
    if (!slide) return;
    els.notesBody.replaceChildren();

    const meta = el("div", "notes-meta");
    const label =
      state.mode === "appendix"
        ? "Appendix " + slide.code
        : "Slide " + pad2(slide.number) + " / " + pad2(MAIN_SLIDES.length);
    meta.appendChild(el("code", "notes-code", label));
    if (slide.timing) {
      meta.appendChild(el("span", "notes-timing", "Target pace: " + slide.timing));
    }
    els.notesBody.appendChild(meta);
    els.notesBody.appendChild(el("h3", "notes-slide-title", slide.title));

    if (slide.demoCue) {
      const cueBox = el("div", "notes-cue");
      cueBox.appendChild(el("div", "notes-section-label", "Visual & demo cue"));
      cueBox.appendChild(el("p", null, slide.demoCue));
      els.notesBody.appendChild(cueBox);
    }

    if (Array.isArray(slide.speakerScript) && slide.speakerScript.length > 0) {
      const scriptBox = el("div", "notes-section");
      scriptBox.appendChild(el("div", "notes-section-label", "Spoken script"));
      for (let i = 0; i < slide.speakerScript.length; i++) {
        scriptBox.appendChild(el("p", "notes-para", slide.speakerScript[i]));
      }
      els.notesBody.appendChild(scriptBox);
    }

    if (Array.isArray(slide.mentorQA) && slide.mentorQA.length > 0) {
      const qaBox = el("div", "notes-section");
      qaBox.appendChild(el("div", "notes-section-label", "Anticipated mentor Q&A"));
      for (let i = 0; i < slide.mentorQA.length; i++) {
        const qa = slide.mentorQA[i];
        const item = el("div", "notes-qa-item");
        item.appendChild(el("div", "notes-q", "Q: " + qa.q));
        item.appendChild(el("p", "notes-a", qa.a));
        qaBox.appendChild(item);
      }
      els.notesBody.appendChild(qaBox);
    }
  }

  function buildPrintDeck() {
    if (!els.printDeck) return;
    els.printDeck.replaceChildren();

    for (let i = 0; i < MAIN_SLIDES.length; i++) {
      const wrap = el("section", "print-slide");
      wrap.appendChild(buildSlideShell(MAIN_SLIDES[i], false));
      els.printDeck.appendChild(wrap);
    }
    for (let j = 0; j < APPENDIX_SLIDES.length; j++) {
      const wrap = el("section", "print-slide is-appendix");
      wrap.appendChild(buildSlideShell(APPENDIX_SLIDES[j], true));
      els.printDeck.appendChild(wrap);
    }
  }

  // ---------------------------------------------------------------------------
  // Stage & chrome sync
  // ---------------------------------------------------------------------------
  function renderActive() {
    const slide = getActiveSlide();
    if (!slide) return;

    activeWidgetHandle = null;
    if (els.stage) {
      els.stage.replaceChildren();
      els.stage.appendChild(
        buildSlideShell(slide, state.mode === "appendix", function (handle) {
          activeWidgetHandle = handle || null;
        })
      );
    }

    const total = state.mode === "appendix" ? APPENDIX_SLIDES.length : MAIN_SLIDES.length;
    const pct = total > 0 ? ((state.index + 1) / total) * 100 : 0;
    if (els.progressFill) {
      els.progressFill.style.width = pct.toFixed(2) + "%";
      els.progressFill.classList.toggle("is-appendix", state.mode === "appendix");
    }

    if (els.counterText) {
      els.counterText.textContent =
        state.mode === "appendix"
          ? "Appendix " + slide.code + " / " + APPENDIX_SLIDES.length
          : pad2(state.index + 1) + " / " + pad2(MAIN_SLIDES.length);
    }

    if (els.prevBtn) {
      els.prevBtn.disabled = state.index <= 0;
    }
    if (els.nextBtn) {
      els.nextBtn.disabled = state.index >= total - 1;
    }

    for (let i = 0; i < actButtons.length; i++) {
      const active = state.mode === "main" && actButtons[i].id === slide.act;
      actButtons[i].el.classList.toggle("is-active", active);
      actButtons[i].el.setAttribute("aria-current", active ? "step" : "false");
    }

    if (els.appendixBtn) {
      const inApp = state.mode === "appendix";
      els.appendixBtn.classList.toggle("is-active", inApp);
      els.appendixBtn.setAttribute("aria-pressed", inApp ? "true" : "false");
    }

    if (els.appendixBar) {
      els.appendixBar.hidden = state.mode !== "appendix";
      els.appendixBar.classList.toggle("open", state.mode === "appendix");
    }

    if (els.returnMainBtn) {
      els.returnMainBtn.textContent = "Return to Slide " + (state.lastMainIndex + 1);
    }

    for (let i = 0; i < appendixPills.length; i++) {
      const active = state.mode === "appendix" && i === state.index;
      appendixPills[i].classList.toggle("is-active", active);
      appendixPills[i].setAttribute("aria-pressed", active ? "true" : "false");
    }

    updateOverviewActive();
    renderNotes();
    if (window.scrollTo) window.scrollTo(0, 0);
  }

  function syncHash(targetHash) {
    if (window.location && window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }

  function parseHash(rawHash) {
    const h = String(rawHash || "").trim();
    const slideMatch = h.match(/^#slide-(\d+)$/i);
    if (slideMatch) {
      const n = parseInt(slideMatch[1], 10);
      if (n >= 1 && n <= MAIN_SLIDES.length) {
        return { mode: "main", index: n - 1, valid: true };
      }
    }
    const appMatch = h.match(/^#appendix-(\d+)$/i);
    if (appMatch) {
      const n = parseInt(appMatch[1], 10);
      if (n >= 1 && n <= APPENDIX_SLIDES.length) {
        return { mode: "appendix", index: n - 1, valid: true };
      }
    }
    return { mode: "main", index: 0, valid: false };
  }

  // ---------------------------------------------------------------------------
  // Public navigation & overlay controls
  // ---------------------------------------------------------------------------
  function goToSlide(n) {
    const num = Math.max(1, Math.min(MAIN_SLIDES.length, parseInt(n, 10) || 1));
    state.mode = "main";
    state.index = num - 1;
    state.lastMainIndex = state.index;
    syncHash("#slide-" + num);
    renderActive();
  }

  function goToAppendix(n) {
    const num = Math.max(1, Math.min(APPENDIX_SLIDES.length, parseInt(n, 10) || 1));
    state.mode = "appendix";
    state.index = num - 1;
    syncHash("#appendix-" + num);
    renderActive();
  }

  function stepDelta(delta) {
    if (state.mode === "appendix") {
      const next = state.index + 1 + delta;
      if (next >= 1 && next <= APPENDIX_SLIDES.length) {
        goToAppendix(next);
      }
    } else {
      const next = state.index + 1 + delta;
      if (next >= 1 && next <= MAIN_SLIDES.length) {
        goToSlide(next);
      }
    }
  }

  function toggleAppendix() {
    if (state.mode === "appendix") {
      goToSlide(state.lastMainIndex + 1);
    } else {
      goToAppendix(1);
    }
  }

  function toggleOverview(force) {
    const wasOpen = overviewOpen;
    overviewOpen = force !== undefined ? Boolean(force) : !overviewOpen;
    if (els.overviewModal) {
      els.overviewModal.classList.toggle("open", overviewOpen);
      els.overviewModal.setAttribute("aria-hidden", overviewOpen ? "false" : "true");
    }
    if (els.overviewBtn) {
      els.overviewBtn.setAttribute("aria-expanded", overviewOpen ? "true" : "false");
      els.overviewBtn.classList.toggle("is-active", overviewOpen);
    }
    if (overviewOpen) {
      updateOverviewActive();
      if (els.overviewClose && els.overviewClose.focus) {
        els.overviewClose.focus();
      }
    } else if (wasOpen && els.overviewBtn && els.overviewBtn.focus) {
      els.overviewBtn.focus();
    }
  }

  function toggleNotes(force) {
    notesOpen = force !== undefined ? Boolean(force) : !notesOpen;
    if (els.notesDrawer) {
      els.notesDrawer.classList.toggle("open", notesOpen);
      els.notesDrawer.setAttribute("aria-hidden", notesOpen ? "false" : "true");
    }
    if (els.notesBtn) {
      els.notesBtn.setAttribute("aria-expanded", notesOpen ? "true" : "false");
      els.notesBtn.classList.toggle("is-active", notesOpen);
    }
    if (notesOpen) {
      renderNotes();
    }
  }

  function syncFullscreenBtn() {
    if (!els.fullscreenBtn) return;
    const isFs = Boolean(document.fullscreenElement);
    els.fullscreenBtn.setAttribute("aria-pressed", isFs ? "true" : "false");
    els.fullscreenBtn.classList.toggle("is-active", isFs);
  }

  function toggleFullscreen() {
    const isFs = Boolean(document.fullscreenElement);
    if (!isFs) {
      if (document.documentElement && document.documentElement.requestFullscreen) {
        try {
          const p = document.documentElement.requestFullscreen();
          if (p && p.then) {
            p.then(syncFullscreenBtn, syncFullscreenBtn);
          } else {
            syncFullscreenBtn();
          }
        } catch (_) {
          syncFullscreenBtn();
        }
      } else {
        syncFullscreenBtn();
      }
    } else if (document.exitFullscreen) {
      try {
        const p = document.exitFullscreen();
        if (p && p.then) {
          p.then(syncFullscreenBtn, syncFullscreenBtn);
        } else {
          syncFullscreenBtn();
        }
      } catch (_) {
        syncFullscreenBtn();
      }
    } else {
      syncFullscreenBtn();
    }
  }

  function stepWidget() {
    if (activeWidgetHandle && typeof activeWidgetHandle.stepNext === "function") {
      activeWidgetHandle.stepNext();
      return true;
    }
    return false;
  }

  function getState() {
    return {
      mode: state.mode,
      index: state.index,
      lastMainIndex: state.lastMainIndex
    };
  }

  // ---------------------------------------------------------------------------
  // Event wiring
  // ---------------------------------------------------------------------------
  function bindEvents() {
    if (els.prevBtn) {
      els.prevBtn.addEventListener("click", function () {
        stepDelta(-1);
      });
    }
    if (els.nextBtn) {
      els.nextBtn.addEventListener("click", function () {
        stepDelta(1);
      });
    }
    if (els.overviewBtn) {
      els.overviewBtn.addEventListener("click", function () {
        toggleOverview();
      });
    }
    if (els.overviewClose) {
      els.overviewClose.addEventListener("click", function () {
        toggleOverview(false);
      });
    }
    if (els.overviewModal) {
      els.overviewModal.addEventListener("click", function (e) {
        if (e.target === els.overviewModal) {
          toggleOverview(false);
        }
      });
    }
    if (els.notesBtn) {
      els.notesBtn.addEventListener("click", function () {
        toggleNotes();
      });
    }
    if (els.notesClose) {
      els.notesClose.addEventListener("click", function () {
        toggleNotes(false);
      });
    }
    if (els.appendixBtn) {
      els.appendixBtn.addEventListener("click", function () {
        toggleAppendix();
      });
    }
    if (els.returnMainBtn) {
      els.returnMainBtn.addEventListener("click", function () {
        goToSlide(state.lastMainIndex + 1);
      });
    }
    if (els.fullscreenBtn) {
      els.fullscreenBtn.addEventListener("click", function () {
        toggleFullscreen();
      });
    }

    document.addEventListener("fullscreenchange", syncFullscreenBtn);

    window.addEventListener("hashchange", function () {
      const parsed = parseHash(window.location ? window.location.hash : "");
      if (!parsed.valid) {
        goToSlide(1);
        return;
      }
      if (parsed.mode === state.mode && parsed.index === state.index) return;
      if (parsed.mode === "appendix") {
        state.mode = "appendix";
        state.index = parsed.index;
      } else {
        state.mode = "main";
        state.index = parsed.index;
        state.lastMainIndex = parsed.index;
      }
      renderActive();
    });

    document.addEventListener("keydown", function (e) {
      if (!e) return;
      const key = e.key;
      const target = e.target;
      const active = document.activeElement;
      const hasModifier = Boolean(e.ctrlKey || e.metaKey || e.altKey);

      // Escape precedence: overviewModal -> notesDrawer -> exit Appendix to lastMainIndex
      if (key === "Escape") {
        if (overviewOpen) {
          e.preventDefault();
          toggleOverview(false);
          return;
        }
        if (notesOpen) {
          e.preventDefault();
          toggleNotes(false);
          return;
        }
        if (state.mode === "appendix") {
          e.preventDefault();
          goToSlide(state.lastMainIndex + 1);
        }
        return;
      }

      // Space steps through interactive widget buttons on the current slide (never advances slides)
      if (key === " " || key === "Spacebar") {
        if (hasModifier || overviewOpen || isTextInput(target) || isTextInput(active)) {
          return;
        }
        const chromeFocused =
          (isInteractiveControl(target) && !isInsideStage(target)) ||
          (isInteractiveControl(active) && !isInsideStage(active));
        if (chromeFocused) {
          return;
        }
        e.preventDefault();
        stepWidget();
        return;
      }

      if (key === "Enter") {
        return;
      }

      // Single-letter hotkeys: ignore inside text inputs or with modifier keys
      if (!hasModifier && !isTextInput(target) && !isTextInput(active)) {
        const lower = String(key || "").toLowerCase();
        if (lower === "o") {
          e.preventDefault();
          toggleOverview();
          return;
        }
        if (lower === "n") {
          e.preventDefault();
          toggleNotes();
          return;
        }
        if (lower === "a") {
          e.preventDefault();
          toggleAppendix();
          return;
        }
        if (lower === "f") {
          e.preventDefault();
          toggleFullscreen();
          return;
        }
      }

      if (overviewOpen || hasModifier || isTextInput(target) || isTextInput(active)) {
        return;
      }

      if (key === "ArrowRight" || key === "PageDown") {
        e.preventDefault();
        stepDelta(1);
      } else if (key === "ArrowLeft" || key === "PageUp") {
        e.preventDefault();
        stepDelta(-1);
      } else if (key === "Home") {
        e.preventDefault();
        if (state.mode === "appendix") {
          goToAppendix(1);
        } else {
          goToSlide(1);
        }
      } else if (key === "End") {
        e.preventDefault();
        if (state.mode === "appendix") {
          goToAppendix(APPENDIX_SLIDES.length);
        } else {
          goToSlide(MAIN_SLIDES.length);
        }
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------
  function init() {
    buildActNav();
    buildAppendixBarPills();
    buildOverviewGrid();
    bindEvents();

    const parsed = parseHash(window.location ? window.location.hash : "");
    if (!parsed.valid) {
      state.mode = "main";
      state.index = 0;
      state.lastMainIndex = 0;
      syncHash("#slide-1");
    } else if (parsed.mode === "appendix") {
      state.mode = "appendix";
      state.index = parsed.index;
      state.lastMainIndex = 0;
    } else {
      state.mode = "main";
      state.index = parsed.index;
      state.lastMainIndex = parsed.index;
    }

    renderActive();
    buildPrintDeck();
  }

  window.STRAXIOM_DECK = {
    goToSlide: goToSlide,
    goToAppendix: goToAppendix,
    toggleAppendix: toggleAppendix,
    toggleOverview: toggleOverview,
    toggleNotes: toggleNotes,
    stepWidget: stepWidget,
    getState: getState
  };

  init();
})();
