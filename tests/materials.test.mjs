import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

test("PRESENTATION_MATERIALS.md covers all 18 main slides and 3 appendix slides with speaker notes and Q&A", () => {
  const md = fs.readFileSync("present/PRESENTATION_MATERIALS.md", "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync("present/slides-data.js", "utf8"), sandbox);
  const { MAIN_SLIDES, APPENDIX_SLIDES } = sandbox.window.STRAXIOM_PRESENT;

  assert.equal(MAIN_SLIDES.length, 18);
  assert.doesNotMatch(md, /Autonomous eXecution/i, "D-041 violation");
  assert.match(md, /Expected Target — For Mentor Review/i);
  assert.match(md, /Working Dev Snapshot/i);
  assert.match(md, /#slide-18/);

  for (const s of MAIN_SLIDES) {
    assert.ok(md.includes(s.title), `Missing main slide title: ${s.title}`);
  }
  for (const a of APPENDIX_SLIDES) {
    assert.ok(md.includes(a.title), `Missing appendix slide title: ${a.title}`);
  }
  assert.ok((md.match(/### Anticipated Mentor Q&A/g) || []).length >= 21);
});

test("PRESENTATION_MATERIALS.md includes presenter cheat sheet, hotkeys, pacing table, and blueprint honesty framing", () => {
  const md = fs.readFileSync("present/PRESENTATION_MATERIALS.md", "utf8");
  assert.match(md, /\.\/present\//);
  assert.match(md, /Esc/);
  assert.match(md, /Working Dev Snapshot — Subject to Further Review \(Held-Out Sealed\)/);
  assert.match(md, /12[- ]minute/i);
  assert.match(md, /vuln_lookup/);
});
