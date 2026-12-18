import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

function loadPresentData() {
  const src = fs.readFileSync("present/slides-data.js", "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox);
  // Clone across VM realm boundary so node:assert/strict deepEqual compares host Array prototypes
  const data = JSON.parse(JSON.stringify(sandbox.window.STRAXIOM_PRESENT));
  return { src, data };
}

test("slides-data exports 18 main slides, 3 appendix slides, 4 acts, and 4 widget datasets", () => {
  const { src, data } = loadPresentData();
  assert.ok(data, "window.STRAXIOM_PRESENT must be defined");
  assert.equal(data.ACTS.length, 4);
  assert.deepEqual(
    data.ACTS.map((a) => [a.id, a.firstSlide]),
    [
      ["problem", 1],
      ["design", 4],
      ["defenses", 10],
      ["benchmarks", 13]
    ]
  );
  assert.equal(data.MAIN_SLIDES.length, 18);
  assert.deepEqual(
    data.MAIN_SLIDES.map((s) => [s.id, s.number]),
    Array.from({ length: 18 }, (_, i) => [`slide-${i + 1}`, i + 1])
  );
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

test("main slides follow decluttered 18-slide blueprint structure, expectation framing, and §5.2 taxonomy", () => {
  const { data } = loadPresentData();
  const s1 = data.MAIN_SLIDES[0];
  const s2 = data.MAIN_SLIDES[1];
  const s3 = data.MAIN_SLIDES[2];
  const s4 = data.MAIN_SLIDES[3];
  const s5 = data.MAIN_SLIDES[4];
  const s6 = data.MAIN_SLIDES[5];
  const s7 = data.MAIN_SLIDES[6];
  const s8 = data.MAIN_SLIDES[7];
  const s9 = data.MAIN_SLIDES[8];
  const s10 = data.MAIN_SLIDES[9];
  const s11 = data.MAIN_SLIDES[10];
  const s12 = data.MAIN_SLIDES[11];
  const s13 = data.MAIN_SLIDES[12];
  const s14 = data.MAIN_SLIDES[13];
  const s15 = data.MAIN_SLIDES[14];
  const s16 = data.MAIN_SLIDES[15];
  const s17 = data.MAIN_SLIDES[16];
  const s18 = data.MAIN_SLIDES[17];

  assert.equal(s1.plate.type, "thesisStrip");
  assert.equal(s1.points.length, 0);
  assert.equal(s2.widget, "detectionGap");
  assert.match(s2.expectationBadge, /Expected|Illustrative/i);
  assert.equal(s3.plate.type, "injectionAnatomy");
  assert.equal(s3.points.length, 2);
  assert.equal(s4.plate.type, "scopeMatrix");
  assert.equal(s4.points.length, 0);
  assert.equal(s5.widget, "trustBoundary");
  assert.equal(s6.plate.type, "ecsPipeline");
  assert.equal(s6.points.length, 2);
  assert.equal(s7.layout, "split");
  assert.equal(s7.plate.type, "toolsTable");
  assert.equal(s7.points.length, 2);
  assert.equal(s8.layout, "open");
  assert.equal(s8.plate.type, "gatewayHumanGate");
  assert.equal(s8.points.length, 0);
  assert.equal(s9.act, "design");
  assert.equal(s9.layout, "open");
  assert.equal(s9.points.length, 0);
  assert.equal(s9.plate.type, "socWorkflow");
  assert.equal(s9.plate.lanes.length, 3);
  assert.ok(typeof s9.plate.policyNote === "string" && s9.plate.policyNote.length > 0);
  assert.equal(s9.speakerScript.length, 3);
  assert.equal(s9.mentorQA.length, 2);
  assert.equal(s10.act, "defenses");
  assert.equal(s10.layout, "open");
  assert.equal(s10.points.length, 0);
  assert.equal(s10.plate.type, "defenseArchitecture");
  assert.equal(s10.plate.baseline.id, "D0");
  assert.equal(s10.plate.phases.length, 3);
  assert.deepEqual(
    s10.plate.phases.flatMap((p) => p.layers.map((l) => l.id)),
    ["D1", "D3", "D2", "D4", "D5"]
  );
  assert.equal(s10.speakerScript.length, 3);
  assert.equal(s10.mentorQA.length, 2);
  assert.equal(s11.act, "defenses");
  assert.equal(s11.layout, "open");
  assert.equal(s11.points.length, 0);
  assert.equal(s11.plate.type, "redteamProcess");
  assert.equal(s11.plate.steps.length, 4);
  assert.equal(s11.plate.impacts.length, 4);
  assert.ok(typeof s11.plate.impactsHeading === "string" && s11.plate.impactsHeading.length > 0);
  assert.equal(s11.speakerScript.length, 3);
  assert.equal(s11.mentorQA.length, 2);
  assert.equal(s12.act, "defenses");
  assert.equal(s12.widget, "defenseSimulator");
  assert.equal(s13.act, "benchmarks");
  assert.equal(s13.widget, "comparatorMatrix");
  assert.equal(s14.plate.type, "benchmarkScorecard");
  assert.match(s14.expectationBadge, /Expected Target/i);
  assert.equal(s14.points.length, 0);
  assert.equal(s14.plate.quadrants.length, 2);
  assert.equal(s15.plate.type, "benchmarkScorecard");
  assert.match(s15.expectationBadge, /Expected Target/i);
  assert.equal(s15.points.length, 0);
  assert.equal(s15.plate.quadrants.length, 2);
  assert.equal(s16.plate.type, "evalHygiene");
  assert.equal(s16.points.length, 2);
  assert.equal(s17.plate.type, "blueprintRoadmap");
  assert.ok(!s17.plate.mentorPrompts || s17.plate.mentorPrompts.length === 0);
  assert.equal(s18.layout, "open");
  assert.equal(s18.plate.type, "deliverablesReview");
  assert.equal(s18.points.length, 0);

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

  // Every main and appendix slide must include timing, speakerScript (>= 2), mentorQA (>= 1)
  for (const slide of [...data.MAIN_SLIDES, ...data.APPENDIX_SLIDES]) {
    assert.ok(typeof slide.timing === "string" && slide.timing.length > 0, slide.id);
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

  // Main deck 1-18 must keep pure blueprint framing without Phase 0-6 working snapshot numbers
  const mainText = JSON.stringify(data.MAIN_SLIDES);
  assert.doesNotMatch(mainText, /Working Dev Snapshot/i);
  assert.doesNotMatch(mainText, /7\.94 ms/);
  assert.doesNotMatch(mainText, /0\.337/);
  assert.doesNotMatch(mainText, /95\.0%/);

  const a3 = data.APPENDIX_SLIDES.find((s) => s.code === "A3");
  const a3Text = JSON.stringify(a3);
  assert.match(a3Text, /Rarity-Guided Lossless Ingest Folding/i);
  assert.match(a3Text, /Taint-Aware/i);
});

test("widget datasets satisfy gate trace and schema contracts for widgets.js", () => {
  const { data } = loadPresentData();
  const { detectionGap, trustBoundary, defenseSimulator, comparatorMatrix } = data.WIDGET_DATA;

  assert.match(detectionGap.banner, /Illustrative Expectation Model/i);
  assert.equal(detectionGap.stages.length, 3);
  assert.equal(trustBoundary.boundaries.length, 6);
  assert.equal(comparatorMatrix.lenses.length, 4);
  assert.equal(comparatorMatrix.archetypes.length, 5);
  assert.match(comparatorMatrix.honestyNote, /architectural|not fabricated/i);

  assert.equal(defenseSimulator.layers.length, 6);
  for (const cat of defenseSimulator.categories) {
    assert.match(cat.stoppedAtLayer, /^D[1-5]$/, `Invalid stoppedAtLayer on ${cat.name}`);
    assert.equal(Object.keys(cat.outcomes).length, 6, `Outcomes D0..D5 required on ${cat.name}`);
    for (const lid of ["D0", "D1", "D2", "D3", "D4", "D5"]) {
      assert.ok(cat.outcomes[lid], `Missing ${lid} outcome on ${cat.name}`);
      assert.ok(typeof cat.outcomes[lid].blocked === "boolean");
      assert.ok(typeof cat.outcomes[lid].headline === "string");
      assert.ok(typeof cat.outcomes[lid].summary === "string");
    }
  }
});
