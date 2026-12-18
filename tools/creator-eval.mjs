#!/usr/bin/env node
import { createHash, randomInt, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { loadCourse, parseFile } from "./lib/load.mjs";
import { loadContext, selectContext } from "./lib/author-context.mjs";
import { isOptional } from "../src/lib/tiers.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const validator = join(root, "tools", "validate.mjs");
const defaultRules = join(root, "authoring");
const write = (path, data) => writeFileSync(path, JSON.stringify(data, null, 2) + "\n", { flag: "wx" });
const text = value => typeof value === "string" && value.trim();
const requireThat = (condition, message) => { if (!condition) throw new Error(message); };

function freeze(specPath, dir, baselineRules = defaultRules, candidateRules = defaultRules) {
  const spec = parseFile(specPath);
  const { id, reader, brief, lessons, checkpoints, sources = [], needs = [], writer } = spec;
  requireThat([id, reader, brief].every(text), "case needs id, reader and brief");
  requireThat(Array.isArray(lessons) && lessons.length >= 2 &&
    lessons.every(l => /^s\d+-\d+$/.test(l)) && new Set(lessons).size === lessons.length,
  "case needs ordered, distinct lesson IDs");
  requireThat(Array.isArray(checkpoints) && checkpoints.length &&
    checkpoints.every(c => text(c.id) && lessons.includes(c.after) && text(c.prompt)) &&
    new Set(checkpoints.map(c => c.id)).size === checkpoints.length, "case needs distinct checkpoints tied to existing lessons");
  const evidence = sources.map(({ file, lines }) => {
    const raw = readFileSync(resolve(dirname(specPath), file), "utf8").split(/\r?\n/);
    requireThat(!lines || (lines.length === 2 && lines.every(Number.isInteger) &&
      lines[0] >= 1 && lines[1] >= lines[0] && lines[1] <= raw.length), `bad source span in ${file}`);
    return `## ${basename(file)}${lines ? ` (lines ${lines.join("–")})` : ""}\n\n` +
      (lines ? raw.slice(lines[0] - 1, lines[1]) : raw).join("\n");
  });
  const arms = [["baseline", baselineRules], ["candidate", candidateRules]].map(([arm, path]) => {
    const context = loadContext(path);
    const rules = selectContext(context, { phase: "write", role: "writer", needs });
    requireThat(!rules.warnings.length, rules.warnings.join("; "));
    const workflow = readFileSync(join(context.root, context.manifest.orchestration), "utf8").trim();
    const assignment = `# Authoring assignment\n\n${brief}\n\nReader: ${reader}\nLesson IDs: ${lessons.join(", ")}`;
    const formats = needs.length ? [`Planned formats: ${needs.join(", ")}`] : [];
    const prompts = {
      writer: [assignment, ...formats, ...(writer ? [`Writer settings: ${writer}`] : []), rules.text, workflow, ...evidence],
      planner: [assignment, selectContext(context, { phase: "plan", role: "planner" }).text, workflow, ...evidence],
      "creator-reviewer": [assignment, selectContext(context, { phase: "review", role: "reviewer" }).text, workflow],
    };
    const packets = Object.fromEntries(Object.entries(prompts).map(([role, parts]) => [role, parts.join("\n\n") + "\n"]));
    const hashes = Object.fromEntries(Object.entries(packets).map(([role, packet]) =>
      [role, createHash("sha256").update(packet).digest("hex")]));
    return { arm, packets, version: context.version, hashes,
      ruleTokens: rules.estimatedTokens };
  });
  mkdirSync(dir);
  for (const { arm, packets } of arms) {
    mkdirSync(join(dir, arm));
    for (const [role, packet] of Object.entries(packets))
      writeFileSync(join(dir, arm, role + ".md"), packet, { flag: "wx" });
  }
  write(join(dir, "frozen.json"), { id, reader, lessons, checkpoints, writer: writer || null,
    variants: Object.fromEntries(arms.map(({ arm, packets, ...version }) => [arm, version])) });
  console.log("Give each writer only its writer.md and an isolated course workspace.");
}

function snapshot(coursePath, lessons) {
  const dir = realpathSync(coursePath);
  const folder = dirname(dir);
  requireThat(basename(folder) === "courses", "course path must end in courses/<id>");
  const check = spawnSync(process.execPath, [validator, "--isolated", basename(dir)], {
    env: { ...process.env, AUTHOR_WORKSPACE: dirname(folder) }, encoding: "utf8", timeout: 30000,
  });
  if (check.error) throw check.error;
  const diagnostics = check.stdout + check.stderr;
  if (check.status !== 0) return { ok: false, diagnostics };
  const { course, errors } = loadCourse(dir);
  if (errors.length) return { ok: false, diagnostics: errors.join("\n") };
  const units = course.sections.flatMap(section => section.subs);
  const order = units.filter(u => lessons.includes(u.id)).map(u => u.id);
  if (JSON.stringify(order) !== JSON.stringify(lessons))
    return { ok: false, diagnostics: "Checkpoint lessons are absent or out of order." };
  return { ok: true, diagnostics, reading: units.filter(u => lessons.includes(u.id)).map(u => ({
    id: u.id, title: u.title,
    blocks: u.blocks.flatMap((block, i) => {
      if (isOptional(block)) return [];
      const { authorId, authorComment, introduces, objectives, family, families, source, sourceRefs,
        sourceReview, asides, gist, ...visible } = block;
      return [{ ...visible, locator: `${u.id}#${i + 1}` }];
    }),
  })) };
}

function pair(dir, baselineDir, candidateDir) {
  const { reader, lessons, checkpoints } = parseFile(join(dir, "frozen.json"));
  const labels = randomInt(2) ? { baseline: "A", candidate: "B" } : { baseline: "B", candidate: "A" };
  const arms = [
    { role: "baseline", label: labels.baseline, ...snapshot(baselineDir, lessons) },
    { role: "candidate", label: labels.candidate, ...snapshot(candidateDir, lessons) },
  ].sort((a, b) => a.label.localeCompare(b.label));
  const id = randomUUID();
  write(join(dir, "pair-private.json"), { pair: id, arms });
  const review = { pair: id, reader, checkpoints, arms: arms.map(({ label, ok, reading }) => ({
    label, ...(ok ? { reading } : { unavailable: true }),
  })) };
  write(join(dir, "review-ab.json"), review);
  write(join(dir, "review-ba.json"), { ...review, arms: [...review.arms].reverse() });
  console.log(arms.find(a => a.role === "candidate").ok
    ? "Give distinct reviewers only their review packet and the review instructions."
    : "Candidate failed validation. Score without reviews, or review the baseline for diagnosis.");
}

function score(dir, abFile, baFile) {
  const { lessons, checkpoints, variants } = parseFile(join(dir, "frozen.json"));
  const { pair: id, arms } = parseFile(join(dir, "pair-private.json"));
  const reviews = abFile ? [parseFile(abFile), parseFile(baFile)] : [];
  requireThat(reviews.length || !arms.find(a => a.role === "candidate").ok,
    "need two reviewers for a mechanically valid candidate");
  if (reviews.length) requireThat(reviews.every(r => r.pair === id && text(r.reviewer)) &&
    reviews[0].reviewer.trim() !== reviews[1].reviewer.trim(), "need two distinct reviewers for this frozen pair");
  for (const [i, review] of reviews.entries()) {
    requireThat(review.order?.join("") === (i ? "BA" : "AB"), "reviews must use opposite packet orders");
    for (const { label, ok, reading } of arms.filter(a => a.ok)) {
      const judgments = review.judgments?.[label];
      requireThat(judgments && Object.keys(judgments).length === checkpoints.length, `incomplete judgments for ${label}`);
      for (const c of checkpoints) {
        const j = judgments[c.id];
        requireThat(j && ["pass", "partial", "blocked"].includes(j.verdict) && text(j.finding),
          `need a verdict and finding for ${label}/${c.id}`);
        const allowed = new Set(reading.slice(0, lessons.indexOf(c.after) + 1).flatMap(u => u.blocks.map(b => b.locator)));
        requireThat(Array.isArray(j.evidence) && j.evidence.every(at => allowed.has(at)) &&
          (j.verdict !== "pass" || j.evidence.length), `cite earlier reading for ${label}/${c.id}`);
      }
    }
  }
  const results = Object.fromEntries(arms.map(({ role, label, ok, diagnostics }) => [role, {
    ok, diagnostics, ruleTokens: variants[role].ruleTokens,
    checkpoints: Object.fromEntries(checkpoints.map(({ id }) => [id, ok ? reviews.map(r => r.judgments[label][id]) : []])),
  }]));
  const passes = arm => Object.values(arm.checkpoints).every(j => j.length === 2 && j.every(r => r.verdict === "pass"));
  const { baseline, candidate } = results;
  const qualifies = candidate.ok && passes(candidate);
  const gain = !baseline.ok || !passes(baseline) || candidate.ruleTokens < baseline.ruleTokens;
  const decision = !qualifies ? "reject" : gain ? "advance" : "no-gain";
  write(join(dir, "result.json"), { pair: id, decision, results, reviewers: reviews.map(r => r.reviewer) });
  console.log(decision + " · scoped evidence for this case");
  if (decision === "reject") process.exitCode = 2;
}

const [action, ...args] = process.argv.slice(2);
try {
  if (action === "freeze" && args.length >= 2 && args.length <= 4) freeze(...args);
  else if (action === "pair" && args.length === 3) pair(...args);
  else if (action === "score" && (args.length === 1 || args.length === 3)) score(...args);
  else throw new Error("Usage: creator-eval freeze CASE RUN [BASELINE_RULES CANDIDATE_RULES] | pair RUN BASELINE_COURSE CANDIDATE_COURSE | score RUN [REVIEW_AB REVIEW_BA]");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
