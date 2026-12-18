import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "js-yaml";
import { parseExpression } from "../../src/figures/expression.js";

const root = new URL("../../courses/ece20001/sections/14-mosfets/", import.meta.url);
const read = name => load(readFileSync(new URL(name, root), "utf8"));

function plotSpec(lesson, id) {
  const block = read(lesson).blocks.find(block => block.id === id);
  assert.equal(block?.kind, "plot", id);
  return block.spec;
}

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-8, `expected ${expected}, got ${actual}`);
}

test("MOSFET output curves meet their saturation plateaus at the gate overdrive", () => {
  const { series } = plotSpec("2-mosfet-operation-and-regions.yaml", "mosfet-curves");
  assert.equal(series.length, 3);
  for (const [index, gateVoltage] of [1.5, 2, 2.5].entries()) {
    const curve = series[index];
    const overdrive = gateVoltage - 0.75;
    const current = parseExpression(curve.fn);
    assert.equal(curve.label, `V_GS = ${gateVoltage.toFixed(1)} V`);
    assert.equal(curve.from, 0);
    assert.ok(curve.to > overdrive);
    close(current(0), 0);
    close(current(overdrive / 2), 0.75 * overdrive ** 2);
    close(current(overdrive), overdrive ** 2);
    close(current(curve.to), overdrive ** 2);
  }
});

test("the MOSFET transfer curve obeys the same circuit in cutoff, saturation and triode", () => {
  const { series } = plotSpec("3-load-line-and-transfer-characteristic.yaml", "vtc");
  const [cutoff, saturation, triode] = series;
  assert.equal(series.length, 3);
  close(cutoff.to, 1);
  close(cutoff.to, saturation.from);
  close(saturation.to, triode.from);
  const boundaryOverdrive = saturation.to - 1;
  close(8 - boundaryOverdrive ** 2, boundaryOverdrive);
  for (const region of series) {
    const drainAtGate = parseExpression(region.fn);
    for (let step = 0; step <= 10; step++) {
      const gate = region.from + (region.to - region.from) * step / 10;
      const drain = drainAtGate(gate);
      const overdrive = gate - 1;
      const circuitCurrent = (8 - drain) / 2;
      const deviceCurrent = overdrive <= 0 ? 0 : drain >= overdrive
        ? 0.5 * overdrive ** 2
        : 0.5 * drain * (2 * overdrive - drain);
      assert.ok(drain >= 0 && drain <= 8);
      close(circuitCurrent, deviceCurrent);
    }
  }
});
