import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../..", import.meta.url));
const course = join(root, "courses", "demo");

test("creator experiment freezes unseen tasks, blinds the pair and requires current earlier evidence", () => {
  const tmp = mkdtempSync(join(tmpdir(), "creator-eval-"));
  const spec = join(tmp, "case.json");
  const run = join(tmp, "run");
  const call = (...args) => spawnSync(process.execPath, [join(root, "tools/creator-eval.mjs"), ...args],
    { cwd: root, encoding: "utf8" });
  const ok = (...args) => {
    const result = call(...args);
    assert.equal(result.status, 0, result.stderr + result.stdout);
  };
  const read = name => JSON.parse(readFileSync(join(run, name), "utf8"));
  try {
    const fixture = {
      id: "paired-check", reader: "Beginning reader", brief: "Teach the two ideas in sequence.",
      lessons: ["s2-1", "s2-2"],
      needs: ["question:self"],
      checkpoints: [{ id: "first", after: "s2-1", prompt: "FROZEN_QUESTION" }],
    };
    writeFileSync(spec, JSON.stringify(fixture));
    ok("freeze", spec, run);
    for (const arm of ["baseline", "candidate"])
      for (const role of ["planner", "writer", "creator-reviewer"])
        assert.doesNotMatch(readFileSync(join(run, arm, role + ".md"), "utf8"), /FROZEN_QUESTION/);
    assert.match(readFileSync(join(run, "candidate", "writer.md"), "utf8"),
      /^Planned formats: question:self$/m);
    writeFileSync(spec, JSON.stringify({ ...fixture, checkpoints: [] }));
    ok("pair", run, course, course);
    assert.match(call("score", run).stderr, /two reviewers/);
    assert.notEqual(call("pair", run, course, course).status, 0);
    const ab = read("review-ab.json");
    const ba = read("review-ba.json");
    assert.deepEqual(ab.arms.map(a => a.label), ["A", "B"]);
    assert.deepEqual(ba.arms.map(a => a.label), ["B", "A"]);
    assert.equal(ab.checkpoints[0].prompt, "FROZEN_QUESTION");
    assert.doesNotMatch(JSON.stringify(ab), /baseline|candidate|authorId/);
    const files = ["ab", "ba"].map(order => join(tmp, order + ".json"));
    const review = (packet, reviewer, at, verdict = "pass") => ({
      pair: packet.pair, order: packet.arms.map(a => a.label), reviewer,
      judgments: Object.fromEntries(packet.arms.map(a => [a.label, {
        first: { verdict, evidence: [at], finding: "Evidence for the stated verdict." }
      }]))
    });
    writeFileSync(files[0], JSON.stringify(review(ab, "one", "s2-2#1", "pass")));
    writeFileSync(files[1], JSON.stringify(review(ba, "two", "s2-1#1", "pass")));
    assert.match(call("score", run, ...files).stderr, /earlier reading/);
    writeFileSync(files[0], JSON.stringify(review(ab, "one", "s2-1#1", "pass")));
    ok("score", run, ...files);
    assert.equal(read("result.json").decision, "no-gain");

    const rejectRun = join(tmp, "reject");
    writeFileSync(spec, JSON.stringify(fixture));
    ok("freeze", spec, rejectRun);
    ok("pair", rejectRun, course, course);
    for (const [i, order] of ["ab", "ba"].entries()) {
      const packet = JSON.parse(readFileSync(join(rejectRun, `review-${order}.json`), "utf8"));
      writeFileSync(files[i], JSON.stringify(review(packet, `reviewer-${i}`, "s2-1#1", "partial")));
    }
    assert.equal(call("score", rejectRun, ...files).status, 2);
    assert.equal(JSON.parse(readFileSync(join(rejectRun, "result.json"), "utf8")).decision, "reject");

    const delivery = join(tmp, "delivery");
    const malformed = join(tmp, "courses", "malformed");
    mkdirSync(malformed, { recursive: true });
    writeFileSync(join(malformed, "course.yaml"), "title: Missing quoting: rejected\n");
    ok("freeze", spec, delivery);
    ok("pair", delivery, course, malformed);
    const early = call("score", delivery);
    assert.equal(early.status, 2, early.stderr + early.stdout);
    const result = JSON.parse(readFileSync(join(delivery, "result.json"), "utf8"));
    assert.equal(result.decision, "reject");
    assert.equal(result.results.candidate.ok, false);
    assert.deepEqual(result.reviewers, []);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});
