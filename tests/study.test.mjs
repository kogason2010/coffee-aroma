import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
function study(expression) {
  // Read the same data and functions as the page without running DOM setup.
  const context = { document: { addEventListener() {} } };
  return runInNewContext(read("../study.js") + "\n" + expression, context);
}

test("01-01123-EN keeps Fig. 7 transitions and Table 4 scores paired with their labels", () => {
  const { aromas, holdouts } = study("({ aromas, holdouts })");
  assert.deepEqual(Object.fromEntries(aromas.map(a => [a.name, a.ions.join(">")])), {
    "5-Methylfurfural": "110.00>53.00", Acetoin: "45.00>43.00",
    "Furaneol acetate": "128.10>85.00", "p-Vinylguaiacol": "150.10>135.10"
  });
  assert.deepEqual(Object.fromEntries(holdouts), {
    Kilimanjaro: 100, "Brazil Bourbon": 100, "Mandheling G1": 100, "Brazil No.2 #18": 85
  });
});

test("Fig. 8 distinguishes marker tendencies from the classification scores", () => {
  const aromas = study("aromas");
  assert.equal(aromas.length, 4);
  assert.equal(aromas.filter(a => a.higher === "Arabica").length, 3);
  assert.equal(aromas.find(a => a.name === "p-Vinylguaiacol").higher, "Robusta");
});

test("The animated method uses the published setpoints and linearly interpolates the ramp", () => {
  const programAt = runInNewContext(read("../program.js") + "\nprogramAt");
  let program;
  // Capture the exact options passed by the study before its UI is mounted.
  const finish = new Error("captured program");
  const env = {
    document: { addEventListener(name, callback) { if (name === "DOMContentLoaded") callback(); } },
    programChart(config) { program = config; throw finish; }
  };
  assert.throws(() => runInNewContext(read("../study.js"), env), e => e === finish);
  const at = t => programAt(program.times, program.levels, t);
  assert.equal(at(0), 50);
  assert.equal(at(5), 50);
  assert.equal(at(15), 150);
  assert.equal(at(25), 250);
  assert.equal(at(35), 250);
  assert.match(program.readout(15, at(15)), /Ramp/);
});

test("The study has five chapters and every runtime asset lives in this repository", () => {
  const html = read("../index.html");
  assert.equal((html.match(/<section data-label=/g) || []).length, 5);
  const assets = [...html.matchAll(/<(?:script|img|link (?!rel="canonical"))[^>]*?(?:src|href)="([^"]+)"/g)];
  assert.ok(assets.length >= 6);
  for (const [, src] of assets) {
    assert.doesNotMatch(src, /^(?:https?:|\/|\.\.)/);
    assert.ok(read("../" + src).length);
  }
});
