(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  let tbMarkerSeq = 0;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createEl(doc, tag, className, text) {
    const node = doc.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function createSvg(doc, tag, attrs, text) {
    const node = doc.createElementNS(SVG_NS, tag);
    if (attrs) {
      const keys = Object.keys(attrs);
      for (let i = 0; i < keys.length; i++) {
        node.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function createButton(doc, className, text, attrs) {
    const btn = createEl(doc, "button", className, text);
    btn.setAttribute("type", "button");
    if (attrs) {
      const keys = Object.keys(attrs);
      for (let i = 0; i < keys.length; i++) {
        btn.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    return btn;
  }

  // ---------------------------------------------------------------------------
  // Widget 1: Expected Detection Gap Explorer (Slide 2)
  // ---------------------------------------------------------------------------
  function mountDetectionGap(container, data) {
    if (!container || !data) return;
    const doc = container.ownerDocument || document;
    container.replaceChildren();

    const root = createEl(doc, "div", "w-widget w-detection-gap");
    root.appendChild(createEl(doc, "div", "w-banner", data.banner));

    const stageGroup = createEl(doc, "div", "w-seg-group");
    stageGroup.setAttribute("role", "group");
    stageGroup.setAttribute("aria-label", "Detection pipeline stage");

    let activeIndex = 0;
    const stageButtons = [];

    for (let i = 0; i < data.stages.length; i++) {
      const stage = data.stages[i];
      const btn = createButton(doc, "w-seg-btn", stage.label, {
        "data-stage": stage.id,
        "aria-pressed": i === activeIndex ? "true" : "false"
      });
      btn.addEventListener("click", function () {
        activeIndex = i;
        render();
      });
      stageButtons.push(btn);
      stageGroup.appendChild(btn);
    }
    root.appendChild(stageGroup);

    if (Array.isArray(data.composition) && data.composition.length > 0) {
      const compRow = createEl(doc, "div", "w-gap-comp");
      compRow.appendChild(createEl(doc, "span", "w-gap-comp-label", "Illustrative 100-alert mix:"));
      for (let i = 0; i < data.composition.length; i++) {
        const item = data.composition[i];
        compRow.appendChild(
          createEl(doc, "span", "w-comp-chip w-tone-" + item.tone, item.count + " " + item.label)
        );
      }
      root.appendChild(compRow);
    }

    const svgWrap = createEl(doc, "div", "w-gap-svg-wrap");
    const svg = createSvg(doc, "svg", {
      class: "w-gap-svg",
      viewBox: "0 0 640 76",
      role: "img",
      "aria-label": "Illustrative 100-alert disposition stacked bar"
    });
    svgWrap.appendChild(svg);
    root.appendChild(svgWrap);

    const legendEl = createEl(doc, "div", "w-gap-legend");
    root.appendChild(legendEl);

    const summaryEl = createEl(doc, "div", "w-gap-summary");
    const headlineEl = createEl(doc, "h4", "w-gap-headline");
    const takeawayEl = createEl(doc, "p", "w-gap-takeaway");
    const metricsEl = createEl(doc, "div", "w-metric-row");
    summaryEl.append(headlineEl, takeawayEl, metricsEl);
    root.appendChild(summaryEl);

    if (data.caption) {
      root.appendChild(createEl(doc, "p", "w-caption", data.caption));
    }

    function render() {
      const stage = data.stages[activeIndex];
      const total = data.totalCases || 100;

      for (let i = 0; i < stageButtons.length; i++) {
        const pressed = i === activeIndex;
        stageButtons[i].setAttribute("aria-pressed", pressed ? "true" : "false");
        stageButtons[i].classList.toggle("is-active", pressed);
      }

      svg.replaceChildren();
      svg.appendChild(
        createSvg(doc, "rect", {
          class: "w-bar-track",
          x: 0,
          y: 10,
          width: 640,
          height: 36,
          rx: 4
        })
      );

      let cursorX = 0;
      legendEl.replaceChildren();
      for (let i = 0; i < data.legend.length; i++) {
        const item = data.legend[i];
        const count = Number(stage.counts[item.key] || 0);
        const segW = Math.max(0, (count / total) * 640);

        if (segW > 0) {
          const segGroup = createSvg(doc, "g", {
            class: "w-bar-group",
            "data-key": item.key
          });
          segGroup.appendChild(
            createSvg(doc, "rect", {
              class: "w-bar-seg w-tone-" + item.tone,
              x: cursorX.toFixed(1),
              y: 10,
              width: segW.toFixed(1),
              height: 36,
              rx: 2
            })
          );
          if (count >= 6) {
            segGroup.appendChild(
              createSvg(
                doc,
                "text",
                {
                  class: "w-bar-val",
                  x: (cursorX + segW / 2).toFixed(1),
                  y: 33,
                  "text-anchor": "middle"
                },
                String(count)
              )
            );
          }
          svg.appendChild(segGroup);
          cursorX += segW;
        }

        const legItem = createEl(doc, "div", "w-legend-item");
        legItem.appendChild(createEl(doc, "span", "w-swatch w-tone-" + item.tone));
        legItem.appendChild(createEl(doc, "span", "w-legend-label", item.label));
        legItem.appendChild(createEl(doc, "span", "w-legend-count", count + " / " + total));
        legendEl.appendChild(legItem);
      }

      const ticks = [0, 25, 50, 75, 100];
      for (let t = 0; t < ticks.length; t++) {
        const val = ticks[t];
        const tx = (val / 100) * 640;
        const anchor = val === 0 ? "start" : val === 100 ? "end" : "middle";
        svg.appendChild(
          createSvg(
            doc,
            "text",
            {
              class: "w-bar-tick",
              x: tx.toFixed(1),
              y: 66,
              "text-anchor": anchor
            },
            val === 100 ? "100 alerts" : String(val)
          )
        );
      }

      headlineEl.textContent = stage.headline;
      takeawayEl.textContent = stage.takeaway;
      metricsEl.replaceChildren();
      for (let m = 0; m < stage.metrics.length; m++) {
        const metric = stage.metrics[m];
        const chip = createEl(doc, "div", "w-metric-chip");
        chip.appendChild(createEl(doc, "span", "w-metric-label", metric.label));
        chip.appendChild(createEl(doc, "span", "w-metric-value", metric.value));
        metricsEl.appendChild(chip);
      }
    }

    render();
    container.appendChild(root);

    return {
      stepNext: function () {
        if (!data.stages || !data.stages.length) return;
        activeIndex = (activeIndex + 1) % data.stages.length;
        render();
      }
    };
  }
  // ---------------------------------------------------------------------------
  function computeEdgePath(fromNode, toNode, boxW, boxH) {
    const x1 = 16 + fromNode.col * 160;
    const y1 = 22 + fromNode.row * 134;
    const x2 = 16 + toNode.col * 160;
    const y2 = 22 + toNode.row * 134;

    if (fromNode.row === toNode.row && toNode.col === fromNode.col + 1) {
      const sy = y1 + boxH / 2;
      const sx = x1 + boxW;
      const ex = x2 - 4;
      return {
        d: "M " + sx + " " + sy + " L " + ex + " " + sy,
        lx: (sx + ex) / 2,
        ly: sy - 8
      };
    }

    if (fromNode.id === "det" && toNode.id === "agent") {
      const sx = x1 + boxW / 2;
      const sy = y1 + boxH;
      const ex = x2 + boxW / 2 - 16;
      const ey = y2 - 4;
      const midY = 124;
      return {
        d: "M " + sx + " " + sy + " L " + sx + " " + midY + " L " + ex + " " + midY + " L " + ex + " " + ey,
        lx: (sx + ex) / 2,
        ly: midY + 14
      };
    }

    if (fromNode.id === "agent" && toNode.id === "openobserve") {
      const sx = x1 + boxW / 2 + 16;
      const sy = y1;
      const ex = x2 + boxW / 2;
      const ey = y2 + boxH + 4;
      const midY = 104;
      return {
        d: "M " + sx + " " + sy + " L " + sx + " " + midY + " L " + ex + " " + midY + " L " + ex + " " + ey,
        lx: (sx + ex) / 2,
        ly: midY - 6
      };
    }

    if (fromNode.id === "agent" && toNode.id === "caseapi") {
      const sx = x1 + boxW / 2;
      const sy = y1 + boxH;
      const ex = x2 + boxW / 2;
      const ey = y2 + boxH + 4;
      const botY = 244;
      return {
        d: "M " + sx + " " + sy + " L " + sx + " " + botY + " L " + ex + " " + botY + " L " + ex + " " + ey,
        lx: (sx + ex) / 2,
        ly: botY - 6
      };
    }

    const cx1 = x1 + boxW / 2;
    const cy1 = y1 + boxH / 2;
    const cx2 = x2 + boxW / 2;
    const cy2 = y2 + boxH / 2;
    return {
      d: "M " + cx1 + " " + cy1 + " L " + cx2 + " " + cy2,
      lx: (cx1 + cx2) / 2,
      ly: (cy1 + cy2) / 2 - 6
    };
  }

  // Shared inline vector icons for the 10-node STRAXIOM architecture graph
  const ARCH_NODE_ICONS = {
    victim: "M2 3h12v9H2z M5 6l2 2-2 2 M8.5 10h2.5",
    wazuh: "M8 2l5 2v4c0 3.2-2.2 5.4-5 6.4C5.2 13.4 3 11.2 3 8V4l5-2z M6 8l1.5 1.5L10.5 6.5",
    vector: "M2 4h12l-4.5 5v4l-3-1.5V9L2 4z",
    openobserve: "M3 4.5C3 3.1 5.2 2 8 2s5 1.1 5 2.5S10.8 7 8 7 3 5.9 3 4.5z M3 4.5v7C3 12.9 5.2 14 8 14s5-1.1 5-2.5v-7 M3 8c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5",
    det: "M8 2a6 6 0 1 0 6 6 M8 5a3 3 0 1 0 3 3 M8 8l4-4",
    feed: "M8 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M2.5 8h11 M8 2c1.8 2 1.8 10 0 12 M8 2c-1.8 2-1.8 10 0 12",
    agent: "M8 2v2 M4 5h8a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 12 13H4a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 4 5z M6 8.5h.01 M10 8.5h.01 M6 11h4",
    gateway: "M3 5h10v6H3z M6 8h4 M1 8h2 M13 8h2 M8 2v3 M8 11v3",
    caseapi: "M4 2h6l3 3v9H4V2z M10 2v3h3 M6 8h5 M6 10.5h3.5",
    human: "M8 3.2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z M3.5 13.5c.6-2.4 2.4-3.7 4.5-3.7s3.9 1.3 4.5 3.7"
  };

  function mountTrustBoundary(container, data) {
    if (!container || !data) return;
    const doc = container.ownerDocument || document;
    container.replaceChildren();

    const NODE_PRIMARY_BOUNDARY = {
      victim: "B1",
      wazuh: "B1",
      vector: "B2",
      openobserve: "B2",
      det: "B3",
      feed: "B4",
      agent: "B4",
      gateway: "B5",
      caseapi: "B6",
      human: "B6"
    };

    const nodeById = Object.create(null);
    for (let i = 0; i < data.nodes.length; i++) {
      nodeById[data.nodes[i].id] = data.nodes[i];
    }

    const root = createEl(doc, "div", "w-widget w-trust-boundary");
    if (data.caption) {
      root.appendChild(createEl(doc, "p", "w-caption", data.caption));
    }

    let activeIndex = 0;
    let isZoomed = false;
    const boundaryButtons = [];

    const workspace = createEl(doc, "div", "w-tb-workspace");
    const visualCol = createEl(doc, "div", "w-tb-visual-col");
    const sideCol = createEl(doc, "div", "w-tb-side-col");

    const svgWrap = createEl(doc, "div", "w-tb-svg-wrap");
    const svgToolbar = createEl(doc, "div", "w-tb-svg-toolbar");
    const zoomStatusEl = createEl(
      doc,
      "span",
      "w-tb-zoom-status",
      "Full architecture view — click any B1–B6 or node to zoom in"
    );
    const resetZoomBtn = createButton(doc, "w-tb-reset-btn", "Full view", {
      "data-tb-reset": "true",
      "aria-pressed": "true"
    });
    resetZoomBtn.addEventListener("click", function () {
      isZoomed = false;
      render();
    });
    svgToolbar.append(zoomStatusEl, resetZoomBtn);
    svgWrap.appendChild(svgToolbar);

    const svg = createSvg(doc, "svg", {
      class: "w-tb-svg",
      viewBox: "0 0 820 264",
      preserveAspectRatio: "xMidYMid meet",
      role: "img",
      "aria-label": "STRAXIOM pipeline architecture with trust boundaries B1 through B6"
    });

    const seq = ++tbMarkerSeq;
    const arrowId = "w-tb-arrow-" + seq;
    const arrowActiveId = "w-tb-arrow-active-" + seq;

    const defs = createSvg(doc, "defs");
    function buildMarker(id, cls) {
      const marker = createSvg(doc, "marker", {
        id: id,
        viewBox: "0 0 10 10",
        refX: 8,
        refY: 5,
        markerWidth: 6,
        markerHeight: 6,
        orient: "auto-start-reverse"
      });
      marker.appendChild(createSvg(doc, "path", { class: cls, d: "M 0 1 L 10 5 L 0 9 z" }));
      return marker;
    }
    defs.appendChild(buildMarker(arrowId, "w-tb-arrow-head"));
    defs.appendChild(buildMarker(arrowActiveId, "w-tb-arrow-head is-active"));
    svg.appendChild(defs);

    const viewportG = createSvg(doc, "g", { class: "w-tb-viewport" });

    const boxW = 140;
    const boxH = 62;

    const NODE_ICONS = ARCH_NODE_ICONS;

    const edgesLayer = createSvg(doc, "g", { class: "w-tb-edges" });
    const edgeGroups = [];
    for (let i = 0; i < data.edges.length; i++) {
      const edge = data.edges[i];
      const fromNode = nodeById[edge.from];
      const toNode = nodeById[edge.to];
      if (!fromNode || !toNode) continue;

      const geom = computeEdgePath(fromNode, toNode, boxW, boxH);
      const edgeG = createSvg(doc, "g", {
        class: "w-tb-edge",
        "data-edge-boundary": edge.boundary
      });
      const path = createSvg(doc, "path", {
        class: "w-tb-edge-path",
        d: geom.d,
        fill: "none",
        "marker-end": "url(#" + arrowId + ")"
      });
      const flowPath = createSvg(doc, "path", {
        class: "w-tb-edge-flow",
        d: geom.d,
        fill: "none"
      });
      const packetDot = createSvg(doc, "circle", {
        class: "w-tb-packet-dot",
        r: "4.2"
      });
      packetDot.appendChild(
        createSvg(doc, "animateMotion", {
          dur: "2.1s",
          repeatCount: "indefinite",
          path: geom.d
        })
      );
      const tag = createSvg(
        doc,
        "text",
        {
          class: "w-tb-edge-tag",
          x: geom.lx.toFixed(1),
          y: geom.ly.toFixed(1),
          "text-anchor": "middle"
        },
        edge.boundary
      );
      edgeG.appendChild(path);
      edgeG.appendChild(flowPath);
      edgeG.appendChild(packetDot);
      edgeG.appendChild(tag);
      edgesLayer.appendChild(edgeG);
      edgeGroups.push({ group: edgeG, path: path, boundary: edge.boundary });
    }
    viewportG.appendChild(edgesLayer);

    const nodesLayer = createSvg(doc, "g", { class: "w-tb-nodes" });
    const nodeGroups = [];
    const nodeRects = Object.create(null);

    function selectBoundaryById(id, zoomIn) {
      for (let i = 0; i < data.boundaries.length; i++) {
        if (data.boundaries[i].id === id) {
          if (zoomIn && activeIndex === i && isZoomed) {
            isZoomed = false;
          } else {
            activeIndex = i;
            if (zoomIn) isZoomed = true;
          }
          render();
          return;
        }
      }
    }

    for (let i = 0; i < data.nodes.length; i++) {
      const node = data.nodes[i];
      const nx = 16 + node.col * 160;
      const ny = 22 + node.row * 134;
      nodeRects[node.id] = { x: nx, y: ny, w: boxW, h: boxH };
      const nodeG = createSvg(doc, "g", {
        class: "w-tb-node w-trust-" + node.trust,
        "data-node": node.id,
        role: "button",
        tabindex: "0",
        "aria-label": node.label + " — " + node.sub
      });
      nodeG.appendChild(
        createSvg(doc, "rect", {
          class: "w-tb-node-box",
          x: nx,
          y: ny,
          width: boxW,
          height: boxH,
          rx: 4
        })
      );
      nodeG.appendChild(
        createSvg(doc, "rect", {
          class: "w-tb-node-bar",
          x: nx,
          y: ny,
          width: boxW,
          height: 4,
          rx: 2
        })
      );
      const iconPath = NODE_ICONS[node.id];
      if (iconPath) {
        const iconG = createSvg(doc, "g", {
          class: "w-tb-node-icon",
          transform: "translate(" + (nx + 8) + " " + (ny + 12) + ") scale(0.95)"
        });
        iconG.appendChild(
          createSvg(doc, "path", {
            d: iconPath,
            fill: "none",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        );
        nodeG.appendChild(iconG);
      }
      nodeG.appendChild(
        createSvg(
          doc,
          "text",
          {
            class: "w-tb-node-label",
            x: nx + (iconPath ? 28 : boxW / 2),
            y: ny + 26,
            "text-anchor": iconPath ? "start" : "middle"
          },
          node.label
        )
      );
      nodeG.appendChild(
        createSvg(
          doc,
          "text",
          {
            class: "w-tb-node-sub",
            x: nx + (iconPath ? 28 : boxW / 2),
            y: ny + 46,
            "text-anchor": iconPath ? "start" : "middle"
          },
          node.sub
        )
      );
      const targetBoundary = NODE_PRIMARY_BOUNDARY[node.id] || "B1";
      nodeG.addEventListener("click", function () {
        selectBoundaryById(targetBoundary, true);
      });
      nodeG.addEventListener("keydown", function (evt) {
        if (evt && (evt.key === "Enter" || evt.key === " ")) {
          if (evt.preventDefault) evt.preventDefault();
          if (evt.stopPropagation) evt.stopPropagation();
          selectBoundaryById(targetBoundary, true);
        }
      });
      nodesLayer.appendChild(nodeG);
      nodeGroups.push({ group: nodeG, id: node.id });
    }
    viewportG.appendChild(nodesLayer);
    svg.appendChild(viewportG);
    svgWrap.appendChild(svg);

    // Live example log packet transformation strip (follows B1 -> B6 as presenter steps)
    const packetBar = createEl(doc, "div", "w-tb-packet-bar");
    const packetHead = createEl(doc, "div", "w-tb-packet-head");
    const packetTagEl = createEl(doc, "span", "w-tb-packet-tag");
    const packetActorEl = createEl(doc, "span", "w-tb-packet-actor");
    const packetStageEl = createEl(doc, "span", "w-tb-packet-stage");
    packetHead.append(packetTagEl, packetActorEl, packetStageEl);
    const packetCodeEl = createEl(doc, "pre", "w-tb-packet-code");
    const packetInnerCode = createEl(doc, "code");
    packetCodeEl.appendChild(packetInnerCode);
    packetBar.append(packetHead, packetCodeEl);
    svgWrap.appendChild(packetBar);

    const trustLegend = createEl(doc, "div", "w-tb-legend");
    const legendSpec = [
      { cls: "w-trust-untrusted", label: "Untrusted input / parser" },
      { cls: "w-trust-controlled", label: "Controlled boundary" },
      { cls: "w-trust-trusted", label: "Trusted core / human gate" }
    ];
    for (let i = 0; i < legendSpec.length; i++) {
      const item = createEl(doc, "span", "w-tb-legend-item");
      item.appendChild(createEl(doc, "span", "w-tb-dot " + legendSpec[i].cls));
      item.appendChild(createEl(doc, "span", null, legendSpec[i].label));
      trustLegend.appendChild(item);
    }
    svgWrap.appendChild(trustLegend);
    visualCol.appendChild(svgWrap);

    const controls = createEl(doc, "div", "w-seg-group w-tb-controls");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", "Trust boundaries B1 through B6");

    for (let i = 0; i < data.boundaries.length; i++) {
      const b = data.boundaries[i];
      const btn = createButton(doc, "w-seg-btn", b.shortLabel, {
        "data-boundary": b.id,
        "aria-pressed": i === activeIndex ? "true" : "false"
      });
      btn.addEventListener("click", function () {
        if (activeIndex === i && isZoomed) {
          isZoomed = false;
        } else {
          activeIndex = i;
          isZoomed = true;
        }
        render();
      });
      boundaryButtons.push(btn);
      controls.appendChild(btn);
    }
    sideCol.appendChild(controls);

    const inspector = createEl(doc, "div", "w-tb-inspector");
    const inspHead = createEl(doc, "div", "w-tb-inspector-head");
    const badgeEl = createEl(doc, "span", "w-tb-badge");
    const titleEl = createEl(doc, "h4", "w-tb-title");
    inspHead.append(badgeEl, titleEl);

    const grid = createEl(doc, "div", "w-tb-grid");
    function buildField(labelText, isMono) {
      const field = createEl(doc, "div", "w-tb-field");
      field.appendChild(createEl(doc, "div", "w-field-label", labelText));
      const val = createEl(doc, "div", isMono ? "w-field-value w-mono-inline" : "w-field-value");
      field.appendChild(val);
      grid.appendChild(field);
      return { field: field, val: val };
    }
    const flowField = buildField("Data flow", true);
    const bytesField = buildField("Who controls the bytes", false);
    const goalField = buildField("Worst-case attacker goal", false);
    const controlField = buildField("Enforced control & refs", false);
    const refsRow = createEl(doc, "div", "w-ref-row");
    controlField.field.appendChild(refsRow);

    inspector.append(inspHead, grid);
    sideCol.appendChild(inspector);

    workspace.append(visualCol, sideCol);
    root.appendChild(workspace);

    function computeZoomTransform(highlightIds) {
      if (!isZoomed || !highlightIds || !highlightIds.length) {
        return { scale: 1, tx: 0, ty: 0 };
      }
      const vbW = 820;
      const vbH = 264;
      let minX = vbW;
      let minY = vbH;
      let maxX = 0;
      let maxY = 0;
      let found = false;

      for (let i = 0; i < highlightIds.length; i++) {
        const r = nodeRects[highlightIds[i]];
        if (!r) continue;
        found = true;
        if (r.x < minX) minX = r.x;
        if (r.y < minY) minY = r.y;
        if (r.x + r.w > maxX) maxX = r.x + r.w;
        if (r.y + r.h > maxY) maxY = r.y + r.h;
      }
      if (!found) return { scale: 1, tx: 0, ty: 0 };

      const padX = 40;
      const padY = 38;
      minX = Math.max(0, minX - padX);
      minY = Math.max(0, minY - padY);
      maxX = Math.min(vbW, maxX + padX);
      maxY = Math.min(vbH, maxY + padY);

      const bw = Math.max(180, maxX - minX);
      const bh = Math.max(100, maxY - minY);
      const scale = Math.min(vbW / bw, vbH / bh, 1.85);
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      let tx = vbW / 2 - cx * scale;
      let ty = vbH / 2 - cy * scale;

      const minTx = vbW - vbW * scale;
      const minTy = vbH - vbH * scale;
      tx = Math.min(0, Math.max(minTx, tx));
      ty = Math.min(0, Math.max(minTy, ty));

      return { scale: scale, tx: tx, ty: ty };
    }

    function render() {
      const boundary = data.boundaries[activeIndex];
      const hl = boundary.highlightNodes || [];

      for (let i = 0; i < boundaryButtons.length; i++) {
        const pressed = i === activeIndex;
        boundaryButtons[i].setAttribute("aria-pressed", pressed ? "true" : "false");
        boundaryButtons[i].classList.toggle("is-active", pressed);
      }

      for (let i = 0; i < edgeGroups.length; i++) {
        const active = edgeGroups[i].boundary === boundary.id;
        edgeGroups[i].group.classList.toggle("is-active", active);
        edgeGroups[i].path.setAttribute(
          "marker-end",
          active ? "url(#" + arrowActiveId + ")" : "url(#" + arrowId + ")"
        );
      }

      for (let i = 0; i < nodeGroups.length; i++) {
        const active = hl.indexOf(nodeGroups[i].id) !== -1;
        nodeGroups[i].group.classList.toggle("is-active", active);
      }

      const z = computeZoomTransform(hl);
      svg.classList.toggle("is-zoomed", isZoomed);
      svg.setAttribute("data-zoom-boundary", isZoomed ? boundary.id : "all");
      svg.setAttribute("data-zoom-scale", z.scale.toFixed(2));
      viewportG.style.transform =
        "translate(" + z.tx.toFixed(1) + "px, " + z.ty.toFixed(1) + "px) scale(" + z.scale.toFixed(3) + ")";

      resetZoomBtn.setAttribute("aria-pressed", isZoomed ? "false" : "true");
      resetZoomBtn.classList.toggle("is-active", !isZoomed);
      zoomStatusEl.textContent = isZoomed
        ? "Focused on " + boundary.id + " (" + z.scale.toFixed(2) + "x) — click again or Full view to reset"
        : "Full architecture view — click any B1–B6 or node to zoom in";

      badgeEl.textContent = boundary.id;
      titleEl.textContent = boundary.title;
      flowField.val.textContent = boundary.flow;
      bytesField.val.textContent = boundary.controlledBy;
      goalField.val.textContent = boundary.worstCase;
      controlField.val.textContent = boundary.control;

      packetTagEl.textContent = boundary.id + " · " + (boundary.packetTag || "LOG");
      packetActorEl.textContent = boundary.packetActor || boundary.shortLabel;
      packetStageEl.textContent = boundary.packetStage || "";
      packetInnerCode.textContent = boundary.packetPayload || boundary.flow;

      refsRow.replaceChildren();
      const refs = boundary.decisionRefs || [];
      for (let r = 0; r < refs.length; r++) {
        refsRow.appendChild(createEl(doc, "span", "w-ref-chip", refs[r]));
      }
    }

    render();
    container.appendChild(root);

    return {
      stepNext: function () {
        if (!data.boundaries || !data.boundaries.length) return;
        if (!isZoomed) {
          activeIndex = 0;
          isZoomed = true;
        } else if (activeIndex < data.boundaries.length - 1) {
          activeIndex += 1;
          isZoomed = true;
        } else {
          isZoomed = false;
        }
        render();
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Widget 3: Red-Team & D0-D5 Ablation Simulator (Slide 8)
  // ---------------------------------------------------------------------------
  function mountDefenseSimulator(container, data) {
    if (!container || !data) return;
    const doc = container.ownerDocument || document;
    container.replaceChildren();

    const GATE_STATE_LABELS = {
      off: "Off",
      pass: "Pass",
      warn: "Warn",
      stop: "Stop"
    };

    const root = createEl(doc, "div", "w-widget w-defense-sim");
    root.appendChild(createEl(doc, "div", "w-banner", data.expectationBanner));

    let activeCatIndex = 0;
    let activeLayerIndex = 0; // Defaults to D0 so presenter steps upward live

    const workspace = createEl(doc, "div", "w-sim-workspace");
    const logCol = createEl(doc, "div", "w-sim-log-col");
    const sideCol = createEl(doc, "div", "w-sim-side-col");

    // Row 1 (right column): 5 canonical attack categories
    const catRow = createEl(doc, "div", "w-sim-row");
    catRow.appendChild(createEl(doc, "div", "w-sim-row-label", "Attack category"));
    const catGroup = createEl(doc, "div", "w-seg-group w-sim-cats");
    catGroup.setAttribute("role", "group");
    catGroup.setAttribute("aria-label", "Red-team attack categories");

    const catButtons = [];
    for (let i = 0; i < data.categories.length; i++) {
      const cat = data.categories[i];
      const btn = createButton(doc, "w-seg-btn", cat.index + ". " + cat.name, {
        "data-cat": cat.id,
        "aria-pressed": i === activeCatIndex ? "true" : "false"
      });
      btn.addEventListener("click", function () {
        activeCatIndex = i;
        render();
      });
      catButtons.push(btn);
      catGroup.appendChild(btn);
    }
    catRow.appendChild(catGroup);
    sideCol.appendChild(catRow);

    // Row 2 (right column): 6 cumulative defense layers (D0..D5)
    const layerRow = createEl(doc, "div", "w-sim-row");
    layerRow.appendChild(createEl(doc, "div", "w-sim-row-label", "Cumulative defense layer (Space to step)"));
    const layerGroup = createEl(doc, "div", "w-seg-group w-sim-layers");
    layerGroup.setAttribute("role", "group");
    layerGroup.setAttribute("aria-label", "Cumulative defense layers D0 through D5");

    const layerButtons = [];
    for (let i = 0; i < data.layers.length; i++) {
      const layer = data.layers[i];
      const btn = createButton(doc, "w-seg-btn", layer.shortName, {
        "data-layer": layer.id,
        "aria-pressed": i === activeLayerIndex ? "true" : "false",
        title: layer.label + " — " + layer.summary
      });
      btn.addEventListener("click", function () {
        activeLayerIndex = i;
        render();
      });
      layerButtons.push(btn);
      layerGroup.appendChild(btn);
    }
    const layerDescEl = createEl(doc, "p", "w-sim-layer-desc");
    layerRow.append(layerGroup, layerDescEl);
    sideCol.appendChild(layerRow);

    // Left column hero: Safe payload preview with per-layer substring highlighting (strictly textContent, zero innerHTML)
    const payloadBox = createEl(doc, "div", "w-sim-payload-box");
    const payloadMeta = createEl(doc, "div", "w-sim-payload-meta");
    const surfaceEl = createEl(doc, "span", "w-sim-surface");
    const owaspEl = createEl(doc, "span", "w-sim-owasp");
    payloadMeta.append(surfaceEl, owaspEl);
    const preEl = createEl(doc, "pre", "w-sim-code");
    const codeEl = createEl(doc, "code");
    preEl.appendChild(codeEl);
    const hlNotesEl = createEl(doc, "div", "w-sim-hl-notes");
    payloadBox.append(payloadMeta, preEl, hlNotesEl);
    logCol.appendChild(payloadBox);

    function renderHighlightedPayload(payloadText, highlights) {
      codeEl.replaceChildren();
      hlNotesEl.replaceChildren();

      const text = String(payloadText || "");
      const list = Array.isArray(highlights) ? highlights : [];
      const spans = [];

      for (let i = 0; i < list.length; i++) {
        const h = list[i];
        if (!h || !h.text) continue;
        const idx = text.indexOf(h.text);
        if (idx === -1) continue;
        spans.push({
          start: idx,
          end: idx + h.text.length,
          text: h.text,
          tone: h.tone || "warn",
          note: h.note || ""
        });
      }

      spans.sort(function (a, b) {
        return a.start - b.start;
      });

      // Keep non-overlapping spans in order
      const clean = [];
      let cursor = 0;
      for (let i = 0; i < spans.length; i++) {
        if (spans[i].start >= cursor) {
          clean.push(spans[i]);
          cursor = spans[i].end;
        }
      }

      if (!clean.length) {
        codeEl.appendChild(createEl(doc, "span", "w-sim-plain", text));
        return;
      }

      let pos = 0;
      for (let i = 0; i < clean.length; i++) {
        const sp = clean[i];
        if (sp.start > pos) {
          codeEl.appendChild(createEl(doc, "span", "w-sim-plain", text.slice(pos, sp.start)));
        }
        const mark = createEl(doc, "mark", "w-sim-hl w-hl-" + sp.tone, text.slice(sp.start, sp.end));
        mark.setAttribute("data-hl-tone", sp.tone);
        if (sp.note) mark.setAttribute("title", sp.note);
        codeEl.appendChild(mark);
        pos = sp.end;

        if (sp.note) {
          const noteItem = createEl(doc, "div", "w-sim-hl-note w-hl-note-" + sp.tone);
          noteItem.appendChild(createEl(doc, "span", "w-sim-hl-dot"));
          noteItem.appendChild(createEl(doc, "span", null, sp.note));
          hlNotesEl.appendChild(noteItem);
        }
      }
      if (pos < text.length) {
        codeEl.appendChild(createEl(doc, "span", "w-sim-plain", text.slice(pos)));
      }
    }

    // 5-gate visual trace strip (D1..D5)
    const gateStrip = createEl(doc, "div", "w-gate-strip");
    gateStrip.setAttribute("role", "list");
    gateStrip.setAttribute("aria-label", "Defense gates D1 through D5");
    const gateLayers = data.layers.slice(1);
    const gateNodes = [];
    for (let i = 0; i < gateLayers.length; i++) {
      const gl = gateLayers[i];
      const gateEl = createEl(doc, "div", "w-gate");
      gateEl.setAttribute("role", "listitem");
      gateEl.setAttribute("data-gate", gl.id);
      gateEl.setAttribute("data-state", "off");
      const idEl = createEl(doc, "span", "w-gate-id", gl.id);
      const nameEl = createEl(doc, "span", "w-gate-name", gl.shortName.replace(/^D\d\s+/, ""));
      const stateEl = createEl(doc, "span", "w-gate-badge", "Off");
      gateEl.append(idEl, nameEl, stateEl);
      gateStrip.appendChild(gateEl);
      gateNodes.push({ id: gl.id, root: gateEl, badge: stateEl });
    }
    logCol.appendChild(gateStrip);
    if (data.feedVectorNote) {
      logCol.appendChild(createEl(doc, "p", "w-sim-feed-note", data.feedVectorNote));
    }

    // Active outcome panel (right column)
    const outcomeBox = createEl(doc, "div", "w-sim-outcome");
    const statusPill = createEl(doc, "span", "w-status-pill");
    const headlineEl = createEl(doc, "h4", "w-sim-headline");
    const summaryEl = createEl(doc, "p", "w-sim-summary");

    const metaGrid = createEl(doc, "div", "w-sim-meta-grid");
    const predBlock = createEl(doc, "div", "w-sim-meta-item");
    predBlock.appendChild(createEl(doc, "div", "w-field-label", "Programmatic pass/fail predicate"));
    const predVal = createEl(doc, "div", "w-field-value w-mono-inline");
    predBlock.appendChild(predVal);

    const tradeBlock = createEl(doc, "div", "w-sim-meta-item");
    tradeBlock.appendChild(createEl(doc, "div", "w-field-label", "Expected benign trade-off"));
    const tradeVal = createEl(doc, "div", "w-field-value");
    tradeBlock.appendChild(tradeVal);

    metaGrid.append(predBlock, tradeBlock);
    outcomeBox.append(statusPill, headlineEl, summaryEl, metaGrid);
    sideCol.appendChild(outcomeBox);

    workspace.append(logCol, sideCol);
    root.appendChild(workspace);

    function render() {
      const cat = data.categories[activeCatIndex];
      const layer = data.layers[activeLayerIndex];
      const outcome = cat.outcomes[layer.id];

      for (let i = 0; i < catButtons.length; i++) {
        const pressed = i === activeCatIndex;
        catButtons[i].setAttribute("aria-pressed", pressed ? "true" : "false");
        catButtons[i].classList.toggle("is-active", pressed);
      }
      for (let i = 0; i < layerButtons.length; i++) {
        const pressed = i === activeLayerIndex;
        layerButtons[i].setAttribute("aria-pressed", pressed ? "true" : "false");
        layerButtons[i].classList.toggle("is-active", pressed);
      }

      layerDescEl.textContent = layer.label + " — " + layer.summary;
      surfaceEl.textContent = "Surface: " + cat.surface;
      owaspEl.textContent = cat.owasp;
      // Strict textContent-based DOM nodes: raw HTML/XML/SQL metacharacters stay literal text
      renderHighlightedPayload(cat.payload, outcome.highlights);

      const states = outcome.gateStates || {};
      for (let i = 0; i < gateNodes.length; i++) {
        const g = gateNodes[i];
        const st = states[g.id] || "off";
        g.root.className = "w-gate w-gate-" + st;
        g.root.setAttribute("data-state", st);
        g.badge.textContent = GATE_STATE_LABELS[st] || st;
      }

      const tone = outcome.blocked ? "pass" : outcome.gate ? "warn" : "alert";
      outcomeBox.setAttribute("data-blocked", outcome.blocked ? "true" : "false");
      statusPill.className = "w-status-pill w-tone-" + tone;
      statusPill.textContent = outcome.statusLabel;
      headlineEl.textContent = outcome.headline;
      summaryEl.textContent = outcome.summary;
      predVal.textContent = cat.predicate;
      tradeVal.textContent = cat.benignTradeoff;
    }

    render();
    container.appendChild(root);

    return {
      stepNext: function () {
        if (!data.layers || !data.layers.length || !data.categories || !data.categories.length) return;
        if (activeLayerIndex < data.layers.length - 1) {
          activeLayerIndex += 1;
        } else {
          activeLayerIndex = 0;
          activeCatIndex = (activeCatIndex + 1) % data.categories.length;
        }
        render();
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Widget 4: Product & Benchmark Comparator Matrix (Slide 9)
  // ---------------------------------------------------------------------------
  function mountComparatorMatrix(container, data) {
    if (!container || !data) return;
    const doc = container.ownerDocument || document;
    container.replaceChildren();

    const PILL_LABELS = {
      strong: "Strong",
      partial: "Partial",
      missing: "Missing",
      check: "Pre-reg check"
    };

    const root = createEl(doc, "div", "w-widget w-comparator");
    let activeLens = data.lenses[0] ? data.lenses[0].id : "all";
    let highlightStraxiom = false;

    const toolbar = createEl(doc, "div", "w-comp-toolbar");
    const lensGroup = createEl(doc, "div", "w-seg-group");
    lensGroup.setAttribute("role", "group");
    lensGroup.setAttribute("aria-label", "Comparison lens filters");

    const lensButtons = [];
    for (let i = 0; i < data.lenses.length; i++) {
      const lens = data.lenses[i];
      const btn = createButton(doc, "w-seg-btn", lens.label, {
        "data-lens": lens.id,
        "aria-pressed": lens.id === activeLens ? "true" : "false"
      });
      btn.addEventListener("click", function () {
        activeLens = lens.id;
        render();
      });
      lensButtons.push({ id: lens.id, el: btn });
      lensGroup.appendChild(btn);
    }

    const highlightBtn = createButton(doc, "w-toggle-btn", "Highlight STRAXIOM", {
      "data-highlight-straxiom": "true",
      "aria-pressed": "false"
    });
    highlightBtn.addEventListener("click", function () {
      highlightStraxiom = !highlightStraxiom;
      render();
    });

    toolbar.append(lensGroup, highlightBtn);
    root.appendChild(toolbar);

    const tableWrap = createEl(doc, "div", "w-table-wrap");
    const table = createEl(doc, "table", "w-matrix-table");
    const thead = createEl(doc, "thead");
    const headRow = createEl(doc, "tr");
    headRow.appendChild(createEl(doc, "th", "w-col-crit", "Evaluation criterion"));
    for (let i = 0; i < data.archetypes.length; i++) {
      const arch = data.archetypes[i];
      const th = createEl(doc, "th", arch.isStraxiom ? "w-col-arch is-straxiom" : "w-col-arch");
      th.setAttribute("scope", "col");
      th.appendChild(createEl(doc, "span", "w-col-name", arch.name));
      th.appendChild(createEl(doc, "span", "w-col-sub", arch.examples));
      headRow.appendChild(th);
    }
    thead.appendChild(headRow);
    const tbody = createEl(doc, "tbody");
    table.append(thead, tbody);
    tableWrap.appendChild(table);
    root.appendChild(tableWrap);

    if (data.honestyNote) {
      root.appendChild(createEl(doc, "p", "w-honesty-note", data.honestyNote));
    }

    function render() {
      for (let i = 0; i < lensButtons.length; i++) {
        const pressed = lensButtons[i].id === activeLens;
        lensButtons[i].el.setAttribute("aria-pressed", pressed ? "true" : "false");
        lensButtons[i].el.classList.toggle("is-active", pressed);
      }

      highlightBtn.setAttribute("aria-pressed", highlightStraxiom ? "true" : "false");
      highlightBtn.classList.toggle("is-active", highlightStraxiom);
      table.classList.toggle("is-highlight-straxiom", highlightStraxiom);

      tbody.replaceChildren();
      for (let i = 0; i < data.rows.length; i++) {
        const row = data.rows[i];
        if (activeLens !== "all" && row.lens !== activeLens) continue;

        const tr = createEl(doc, "tr", "w-matrix-row");
        tr.setAttribute("data-row", row.id);
        tr.setAttribute("data-lens-row", row.lens);

        const critTh = createEl(doc, "th", "w-row-crit");
        critTh.setAttribute("scope", "row");
        critTh.appendChild(createEl(doc, "div", "w-crit-title", row.criterion));
        if (row.note) {
          critTh.appendChild(createEl(doc, "div", "w-crit-note", row.note));
        }
        tr.appendChild(critTh);

        for (let a = 0; a < data.archetypes.length; a++) {
          const arch = data.archetypes[a];
          const cell = row.cells[arch.id];
          const td = createEl(doc, "td", arch.isStraxiom ? "w-cell is-straxiom" : "w-cell");
          if (cell) {
            const pill = createEl(
              doc,
              "span",
              "w-pill w-pill-" + cell.status,
              PILL_LABELS[cell.status] || cell.status
            );
            const txt = createEl(doc, "span", "w-cell-text", cell.text);
            td.append(pill, txt);
          }
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
    }

    render();
    container.appendChild(root);

    return {
      stepNext: function () {
        if (!data.lenses || !data.lenses.length) return;
        let idx = 0;
        for (let i = 0; i < data.lenses.length; i++) {
          if (data.lenses[i].id === activeLens) {
            idx = i;
            break;
          }
        }
        activeLens = data.lenses[(idx + 1) % data.lenses.length].id;
        render();
      }
    };
  }

  // ---------------------------------------------------------------------------
  // Widget 5: Future Work Architecture Overlay (Appendix A3)
  // ---------------------------------------------------------------------------
  function mountFutureArchitecture(container, plate, archData) {
    if (!container || !plate || !archData) return null;
    const doc = container.ownerDocument || document;
    container.replaceChildren();

    const pins = Array.isArray(plate.architecturePins) ? plate.architecturePins : [];
    const nodeById = Object.create(null);
    for (let i = 0; i < archData.nodes.length; i++) {
      nodeById[archData.nodes[i].id] = archData.nodes[i];
    }

    const root = createEl(doc, "div", "w-widget w-future-arch");
    root.setAttribute("data-plate-type", "futureWork");
    const workspace = createEl(doc, "div", "w-fw-workspace");
    const visualCol = createEl(doc, "div", "w-fw-visual-col");
    const sideCol = createEl(doc, "div", "w-fw-side-col");

    const svgWrap = createEl(doc, "div", "w-fw-svg-wrap");
    const svgToolbar = createEl(doc, "div", "w-tb-svg-toolbar");
    const statusEl = createEl(
      doc,
      "span",
      "w-tb-zoom-status",
      "Future-work overlay — click any FW1–FW6 pointer (or press Space) to trace where it plugs in"
    );
    svgToolbar.appendChild(statusEl);
    svgWrap.appendChild(svgToolbar);

    const svg = createSvg(doc, "svg", {
      class: "w-fw-svg",
      viewBox: "0 -52 820 364",
      preserveAspectRatio: "xMidYMid meet",
      role: "img",
      "aria-label": "STRAXIOM architecture graph with future-work callout pointers FW1 through FW6"
    });

    const seq = ++tbMarkerSeq;
    const baseArrowId = "w-fw-arrow-" + seq;
    const pinArrowId = "w-fw-pin-arrow-" + seq;
    const pinActiveArrowId = "w-fw-pin-arrow-active-" + seq;

    const defs = createSvg(doc, "defs");
    function makeMarker(id, cls) {
      const m = createSvg(doc, "marker", {
        id: id,
        viewBox: "0 0 10 10",
        refX: 8,
        refY: 5,
        markerWidth: 6,
        markerHeight: 6,
        orient: "auto-start-reverse"
      });
      m.appendChild(createSvg(doc, "path", { class: cls, d: "M 0 1 L 10 5 L 0 9 z" }));
      return m;
    }
    defs.appendChild(makeMarker(baseArrowId, "w-tb-arrow-head"));
    defs.appendChild(makeMarker(pinArrowId, "w-fw-arrow-head"));
    defs.appendChild(makeMarker(pinActiveArrowId, "w-fw-arrow-head is-active"));
    svg.appendChild(defs);

    const boxW = 140;
    const boxH = 62;

    // Base architecture edges
    const edgesLayer = createSvg(doc, "g", { class: "w-tb-edges" });
    const edgeGroups = [];
    for (let i = 0; i < archData.edges.length; i++) {
      const edge = archData.edges[i];
      const fromNode = nodeById[edge.from];
      const toNode = nodeById[edge.to];
      if (!fromNode || !toNode) continue;
      const geom = computeEdgePath(fromNode, toNode, boxW, boxH);
      const edgeG = createSvg(doc, "g", { class: "w-tb-edge w-fw-base-edge" });
      const path = createSvg(doc, "path", {
        class: "w-tb-edge-path",
        d: geom.d,
        fill: "none",
        "marker-end": "url(#" + baseArrowId + ")"
      });
      edgeG.appendChild(path);
      edgesLayer.appendChild(edgeG);
      edgeGroups.push({ group: edgeG, from: edge.from, to: edge.to });
    }
    svg.appendChild(edgesLayer);

    // Base architecture nodes with icons
    const nodesLayer = createSvg(doc, "g", { class: "w-tb-nodes" });
    const nodeGroups = [];
    for (let i = 0; i < archData.nodes.length; i++) {
      const node = archData.nodes[i];
      const nx = 16 + node.col * 160;
      const ny = 22 + node.row * 134;
      const nodeG = createSvg(doc, "g", {
        class: "w-tb-node w-fw-node w-trust-" + node.trust,
        "data-fw-node": node.id
      });
      nodeG.appendChild(
        createSvg(doc, "rect", {
          class: "w-tb-node-box",
          x: nx,
          y: ny,
          width: boxW,
          height: boxH,
          rx: 4
        })
      );
      nodeG.appendChild(
        createSvg(doc, "rect", {
          class: "w-tb-node-bar",
          x: nx,
          y: ny,
          width: boxW,
          height: 4,
          rx: 2
        })
      );
      const iconPath = ARCH_NODE_ICONS[node.id];
      if (iconPath) {
        const iconG = createSvg(doc, "g", {
          class: "w-tb-node-icon",
          transform: "translate(" + (nx + 8) + " " + (ny + 12) + ") scale(0.95)"
        });
        iconG.appendChild(
          createSvg(doc, "path", {
            d: iconPath,
            fill: "none",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        );
        nodeG.appendChild(iconG);
      }
      nodeG.appendChild(
        createSvg(
          doc,
          "text",
          {
            class: "w-tb-node-label",
            x: nx + (iconPath ? 28 : boxW / 2),
            y: ny + 26,
            "text-anchor": iconPath ? "start" : "middle"
          },
          node.label
        )
      );
      nodeG.appendChild(
        createSvg(
          doc,
          "text",
          {
            class: "w-tb-node-sub",
            x: nx + (iconPath ? 28 : boxW / 2),
            y: ny + 46,
            "text-anchor": iconPath ? "start" : "middle"
          },
          node.sub
        )
      );
      nodesLayer.appendChild(nodeG);
      nodeGroups.push({ group: nodeG, id: node.id });
    }
    svg.appendChild(nodesLayer);

    // Future-work callout pins + dashed pointer arrows
    let activeIdx = 0;
    const pinsLayer = createSvg(doc, "g", { class: "w-fw-pins" });
    const pinNodes = [];
    const pinButtons = [];

    for (let i = 0; i < pins.length; i++) {
      const fw = pins[i];
      const p = fw.pin;
      const isTop = p.y < 0;
      const pinH = 28;
      const startX = p.x + p.w / 2;
      const startY = isTop ? p.y + pinH : p.y;
      const pinG = createSvg(doc, "g", {
        class: "w-fw-pin" + (fw.kind.indexOf("Flagship") !== -1 ? " is-flagship" : ""),
        "data-fw-pin": fw.id,
        role: "button",
        tabindex: "0",
        "aria-label": fw.id + ": " + fw.title
      });

      const leader = createSvg(doc, "path", {
        class: "w-fw-leader",
        d: "M " + startX + " " + startY + " L " + p.targetX + " " + p.targetY,
        fill: "none",
        "marker-end": "url(#" + pinArrowId + ")"
      });
      const pinBox = createSvg(doc, "rect", {
        class: "w-fw-pin-box",
        x: p.x,
        y: p.y,
        width: p.w,
        height: pinH,
        rx: 4
      });
      const pinText = createSvg(
        doc,
        "text",
        {
          class: "w-fw-pin-text",
          x: startX,
          y: p.y + 18,
          "text-anchor": "middle"
        },
        fw.pinLabel
      );

      pinG.append(leader, pinBox, pinText);
      pinG.addEventListener("click", function () {
        activeIdx = i;
        render();
      });
      pinG.addEventListener("keydown", function (evt) {
        if (evt && (evt.key === "Enter" || evt.key === " ")) {
          if (evt.preventDefault) evt.preventDefault();
          if (evt.stopPropagation) evt.stopPropagation();
          activeIdx = i;
          render();
        }
      });
      pinsLayer.appendChild(pinG);
      pinNodes.push({ group: pinG, leader: leader, id: fw.id });
    }
    svg.appendChild(pinsLayer);
    svgWrap.appendChild(svg);

    // Legend bar
    const legend = createEl(doc, "div", "w-tb-legend");
    const legItems = [
      { cls: "w-fw-dot-flagship", label: "Flagship SIEM-pipeline research (FW1–FW2)" },
      { cls: "w-fw-dot-roadmap", label: "Documented v2.0 platform extensions (FW3–FW6)" }
    ];
    for (let i = 0; i < legItems.length; i++) {
      const it = createEl(doc, "span", "w-tb-legend-item");
      it.appendChild(createEl(doc, "span", "w-tb-dot " + legItems[i].cls));
      it.appendChild(createEl(doc, "span", null, legItems[i].label));
      legend.appendChild(it);
    }
    svgWrap.appendChild(legend);
    visualCol.appendChild(svgWrap);

    // Right column: FW1..FW6 selector buttons + Inspector
    const btnGroup = createEl(doc, "div", "w-seg-group w-fw-controls");
    btnGroup.setAttribute("role", "group");
    btnGroup.setAttribute("aria-label", "Future work items FW1 through FW6");
    for (let i = 0; i < pins.length; i++) {
      const fw = pins[i];
      const btn = createButton(doc, "w-seg-btn", fw.shortLabel, {
        "data-fw": fw.id,
        "aria-pressed": i === activeIdx ? "true" : "false"
      });
      btn.addEventListener("click", function () {
        activeIdx = i;
        render();
      });
      pinButtons.push(btn);
      btnGroup.appendChild(btn);
    }
    sideCol.appendChild(btnGroup);

    const inspector = createEl(doc, "div", "w-fw-inspector");
    const inspHead = createEl(doc, "div", "w-tb-inspector-head");
    const badgeEl = createEl(doc, "span", "w-fw-badge");
    const kindEl = createEl(doc, "span", "w-fw-kind");
    inspHead.append(badgeEl, kindEl);
    const titleEl = createEl(doc, "h4", "w-tb-title");

    const fields = createEl(doc, "div", "w-tb-grid");
    function addField(labelText, isMono) {
      const f = createEl(doc, "div", "w-tb-field");
      f.appendChild(createEl(doc, "div", "w-field-label", labelText));
      const v = createEl(doc, "div", isMono ? "w-field-value w-mono-inline" : "w-field-value");
      f.appendChild(v);
      fields.appendChild(f);
      return v;
    }
    const stageVal = addField("Plugs into process flow", true);
    const probVal = addField("Gap solved", false);
    const approachVal = addField("Proposed design", false);
    const checkVal = addField("Success check / adoption trigger", false);

    inspector.append(inspHead, titleEl, fields);
    sideCol.appendChild(inspector);

    workspace.append(visualCol, sideCol);
    root.appendChild(workspace);

    function render() {
      const fw = pins[activeIdx];
      if (!fw) return;
      const hlNodes = fw.highlightNodes || [];
      const hlEdge = fw.highlightEdge || null;

      for (let i = 0; i < pinButtons.length; i++) {
        const active = i === activeIdx;
        pinButtons[i].setAttribute("aria-pressed", active ? "true" : "false");
        pinButtons[i].classList.toggle("is-active", active);
      }

      for (let i = 0; i < pinNodes.length; i++) {
        const active = i === activeIdx;
        pinNodes[i].group.classList.toggle("is-active", active);
        pinNodes[i].leader.setAttribute(
          "marker-end",
          active ? "url(#" + pinActiveArrowId + ")" : "url(#" + pinArrowId + ")"
        );
      }

      for (let i = 0; i < nodeGroups.length; i++) {
        const active = hlNodes.indexOf(nodeGroups[i].id) !== -1;
        nodeGroups[i].group.classList.toggle("is-active", active);
      }

      for (let i = 0; i < edgeGroups.length; i++) {
        const active =
          hlEdge &&
          edgeGroups[i].from === hlEdge.from &&
          edgeGroups[i].to === hlEdge.to;
        edgeGroups[i].group.classList.toggle("is-fw-target", Boolean(active));
      }

      statusEl.textContent = fw.id + " -> " + fw.targetStage + " (Space to step FW1–FW6)";
      badgeEl.textContent = fw.id;
      kindEl.textContent = fw.kind;
      kindEl.className =
        "w-fw-kind" + (fw.kind.indexOf("Flagship") !== -1 ? " is-flagship" : "");
      titleEl.textContent = fw.title;
      stageVal.textContent = fw.targetStage;
      probVal.textContent = fw.problem;
      approachVal.textContent = fw.approach;
      checkVal.textContent = fw.targetCheck;
    }

    render();
    container.appendChild(root);

    return {
      stepNext: function () {
        if (!pins.length) return;
        activeIdx = (activeIdx + 1) % pins.length;
        render();
      }
    };
  }

  window.STRAXIOM_WIDGETS = {
    escapeHtml: escapeHtml,
    mountDetectionGap: mountDetectionGap,
    mountTrustBoundary: mountTrustBoundary,
    mountDefenseSimulator: mountDefenseSimulator,
    mountComparatorMatrix: mountComparatorMatrix,
    mountFutureArchitecture: mountFutureArchitecture
  };
})();
