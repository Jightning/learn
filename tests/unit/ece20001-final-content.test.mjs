import test from "node:test";
import assert from "node:assert/strict";
import { courseFiles } from "../../tools/lib/files.mjs";
import { parseCourse } from "../../src/lib/parse.js";
import { buildIndex } from "../../src/lib/index.js";
import { checkValue } from "../../src/lib/response-scoring.js";
import { gradeFormula } from "../../src/lib/formula.js";
import { categoryPool } from "../../src/lib/practice-pool.js";

const files = courseFiles("courses/ece20001", message => { throw new Error(message); });
const { course, errors } = parseCourse(files);
const index = buildIndex(course);
const lessons = course.sections.flatMap(section => section.subs);

test("the final review is reachable in the reader and offers cumulative practice", () => {
  assert.deepEqual(errors, []);
  assert.ok(course.cats.final, "missing final exam practice category");
  const pool = categoryPool([...index.QALL, ...index.PALL], index, "final");
  assert.ok(pool.every(item => item.id.startsWith("final-") && item.use === "practice"));
  assert.ok(pool.length >= 24, "the category should offer alternatives beyond one rehearsal");
  const route = lessons.find(lesson => lesson.id === "s15-1");
  const rehearsal = lessons.find(lesson => lesson.id === "s15-4");
  assert.match(route?.title ?? "", /week/i);
  assert.ok(rehearsal?.quiz.length >= 10, "the rehearsal needs a cumulative set");
  for (const item of rehearsal.quiz) {
    assert.ok(pool.some(question => question.id === item.id), item.id);
    assert.equal(item.use, "practice");
    assert.notEqual(item.response.kind, "self", item.id);
    assert.equal(item.timing.mode, "pacing");
  }
  assert.equal(rehearsal.quiz.reduce((total, item) => total + item.timing.limitSeconds, 0), 7200);
  const rehearsalIds = new Set(rehearsal.quiz.map(question => question.id));
  for (const id of ["s15-2", "s15-3"]) {
    const set = lessons.find(lesson => lesson.id === id);
    assert.ok(set?.quiz.length >= 7, id);
    for (const question of set.quiz) assert.ok(!rehearsalIds.has(question.id), question.id);
  }
});

test("existing Exam 2 equation answers use supported subscript variables", () => {
  const variables = {
    "e2-st-rc-form": "v_C",
    "e2-st-rl-form": "i_L",
    "e2-st-split-classify": "v_tr",
    "e2-st-split-zero-input": "v_C",
    "e2-st-split-check-labels": "v_N",
  };
  for (const [id, name] of Object.entries(variables)) {
    const response = index.BANK[id].response;
    assert.equal(response.solveFor, name, id);
    assert.ok(response.variables.includes(name), id);
    assert.ok(response.answer.startsWith(name + "="), id);
    assert.equal(gradeFormula(response, response.answer), true, id);
  }
});

test("final numerical checkers accept independently evaluated switching and transport results", () => {
  assert.equal(checkValue(index.BANK["final-e2-rc"].response, {
    tau: 2000 * 250e-6,
    vc: 8 + (2 - 8) * Math.exp(-1),
  }), true);
  const conductivity = 1.6e-19 * (2e21 * 0.12 + 1e20 * 0.04);
  assert.equal(checkValue(index.BANK["final-mock-carriers"].response, {
    sigma: conductivity,
    j: conductivity * 10,
  }), true);
});

test("the historical-final practice route checks device decisions with fresh inputs", () => {
  const placement = lessons.find(lesson => lesson.id === "s15-3");
  const upperClamp = 2;
  const source = -2;
  const drain = -1;
  const coefficient = 0.5;
  const designOverdrive = 0.5 - source - 0.5;
  const vds = drain - source;
  const drainCurrent = coefficient * vds * (2 * designOverdrive - vds);
  const atBoundary = (Math.sqrt(1 + 4 * 10) - 1) / 2;
  const answers = {
    "final-later-dopant": { type: "n", majority: 3e16, minority: (6e11) ** 2 / 3e16 },
    "final-later-junction-change": { ratio: 20 / 4, delta: 26 * Math.log(20 / 4) },
    "final-later-diode-network": { v: upperClamp, upper: (8 - upperClamp) / 2 - (upperClamp + 4) / 4, lower: 0 },
    "final-later-rectifier": { positive: 0, negative: -6 / 3 },
    "final-later-mosfet-design": { i: drainCurrent, r: (5 - drain) / drainCurrent },
    "final-later-mosfet-boundary": { gate: 1 + atBoundary, gain: -2 * coefficient * (2.5 - 1) * 2 },
  };
  for (const [id, answer] of Object.entries(answers)) {
    assert.ok(placement?.quiz.some(question => question.id === id), id);
    assert.equal(checkValue(index.BANK[id].response, answer), true, id);
  }
});
