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

  // Interactive Defense Stack Explorer example log & outcome mounts
  assert.match(html, /id="defenseExampleLog"/);
  assert.match(html, /id="defenseOutcome"/);
});

test("app.js defines exampleLog and outcome for all 6 DEFENSE_LAYERS and renders via textContent", () => {
  const appSrc = fs.readFileSync("app.js", "utf8");
  const exampleMatches = appSrc.match(/exampleLog\s*:/g) || [];
  const outcomeMatches = appSrc.match(/outcome\s*:/g) || [];
  assert.equal(exampleMatches.length, 6, "All 6 DEFENSE_LAYERS must define exampleLog");
  assert.equal(outcomeMatches.length, 6, "All 6 DEFENSE_LAYERS must define outcome");
  assert.match(appSrc, /defenseExampleLog\.textContent\s*=/);
  assert.match(appSrc, /defenseOutcome\.textContent\s*=/);
});

test("data.js parses cleanly and includes D-043 and D-044", () => {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync("data.js", "utf8"), sandbox);
  const ids = sandbox.window.STRAXIOM_DECISIONS.map((d) => d.id);
  assert.ok(ids.includes("D-043"), "Missing D-043");
  assert.ok(ids.includes("D-044"), "Missing D-044");
  assert.equal(ids.length, 44);
});
