/* Explicit teaching decisions and revision-bound reader judgments; no automatic
   pedagogy score or network verification is implied by these structural gates. */
import { createHash } from "node:crypto";
import { isOptional } from "../../src/lib/tiers.js";
const text = value => typeof value === "string" && value.trim();
const mapping = value => value && typeof value === "object" && !Array.isArray(value);
const digest = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const idOf = value => typeof value === "string" ? value : value?.id;

export function requiredLearningRoutes(data) {
  if (data.assignmentRequired != null && typeof data.assignmentRequired !== "boolean")
    throw new Error("assignmentRequired must be a boolean");
  const lessons = data.lessons || data.subsections || [];
  const required = data.teachingRouteRequired ?? [];
  const legacy = data.teachingRouteLegacy ?? [];
  const validIds = values => Array.isArray(values) && values.every(id => typeof id === "string" && lessons.some(l => l.id === id));
  if (!validIds(legacy) || (required !== true && !validIds(required)))
    throw new Error("teachingRouteRequired must be true or existing lesson IDs; teachingRouteLegacy must name existing lessons");
  return required === true ? lessons.filter(l => !legacy.includes(l.id)).map(l => l.id) : required;
}

export function validateLearningRoute(lesson, assignmentRequired = false) {
  const assignment = lesson.teaching?.assignment;
  if (assignmentRequired || assignment != null) {
    if (!mapping(assignment)) throw new Error(`lesson ${lesson.id} needs teaching.assignment`);
    for (const key of ["capability", "task", "success", "transfer", "assistance", "setup", "selection"])
      if (!text(assignment[key])) throw new Error(`lesson ${lesson.id} teaching.assignment needs ${key}`);
  }
  const route = lesson.teaching?.route, at = `lesson "${lesson.id}" teaching.route`;
  if (!mapping(route)) throw new Error(`${at} needs a learning route`);
  if (!["native", "external", "blended"].includes(route.mode)) throw new Error(`${at}.mode must be native, external or blended`);
  for (const key of ["opening", "localRole"])
    if (!text(route[key])) throw new Error(`${at}.${key} needs a concrete teaching decision`);
  for (const key of ["assumed", "introduce"])
    if (!Array.isArray(route[key]) || route[key].some(v => !text(v))) throw new Error(`${at}.${key} must list concepts (empty allowed)`);
  if (route.assumed.some(v => route.introduce.includes(v))) throw new Error(`${at} cannot both assume and introduce a concept`);
  if (!text(lesson.teaching.practice)) throw new Error(`${at} needs teaching.practice for the post-learning task`);
  if (!Array.isArray(route.structure) || !route.structure.length || route.structure.some(v => !mapping(v) || !text(v.title) || !text(v.job)))
    throw new Error(`${at}.structure needs meaningful titles and teaching jobs`);
  if (!Array.isArray(route.resources)) throw new Error(`${at}.resources must be a list`);
  if (route.mode !== "native" && !route.resources.length) throw new Error(`${at} external instruction needs a selected resource unit`);
  for (const resource of route.resources) {
    if (!mapping(resource)) throw new Error(`${at} resource must be a mapping`);
    for (const key of ["url", "unit", "purpose", "checked", "access"])
      if (!text(resource[key])) throw new Error(`${at} resource needs ${key}`);
    let url;
    try { url = new URL(resource.url); } catch { throw new Error(`${at} resource needs an absolute HTTPS URL`); }
    if (url.protocol !== "https:" || url.username || url.password) throw new Error(`${at} resource needs an absolute HTTPS URL without credentials`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(resource.checked) || !Number.isFinite(Date.parse(resource.checked)))
      throw new Error(`${at} resource checked must be a date`);
  }
}

export function learningRouteReviews(index, report, previous) {
  const plan = index.entries.find(e => e.kind === "plan")?.content || {};
  const all = plan.lessons || plan.subsections || [];
  if (plan.teachingRouteRequired === true) {
    for (const entry of index.entries) if (entry.sub && !all.some(l => l.id === entry.sub))
      throw new Error(`lesson ${entry.sub} needs a plan entry and learning route before acceptance`);
  }
  for (const id of requiredLearningRoutes(plan)) {
    const lesson = all.find(l => l.id === id);
    if (!lesson) throw new Error(`unknown required learning route ${id}`);
    validateLearningRoute(lesson, plan.assignmentRequired === true);
  }
  const lessons = all.filter(l => l.teaching?.route);
  const owners = new Map(all.flatMap(lesson => (lesson.teaching?.introduces || []).map(value => [idOf(value), lesson])));
  const background = new Set((Array.isArray(plan.reader?.background) ? plan.reader.background : []).map(idOf));
  const supplied = report?.teachingRoutes;
  if (supplied != null && !mapping(supplied)) throw new Error("teachingRoutes review must be a mapping");
  for (const id of Object.keys(supplied || {})) if (!lessons.some(l => l.id === id)) throw new Error(`unknown teaching route review ${id}`);
  const result = {};
  for (const lesson of lessons) {
    validateLearningRoute(lesson, plan.assignmentRequired === true);
    // A later lesson relies on the earlier reading, including explanations
    // around its tagged introduction and foundations of that introduction.
    const questionIds = new Set(index.entries.filter(e => e.kind === "placement" && e.sub === lesson.id).flatMap(e => e.content.quiz));
    const prerequisites = new Set((lesson.teaching.requires || []).map(idOf));
    const earlier = new Set();
    for (const id of prerequisites) {
      const owner = owners.get(id);
      if (background.has(id) || !owner || owner === lesson || earlier.has(owner)) continue;
      earlier.add(owner);
      for (const dependency of owner.teaching.requires || []) prerequisites.add(idOf(dependency));
    }
    const earlierIds = new Set([...earlier].map(owner => owner.id));
    const relevant = index.entries.filter(e => e.sub === lesson.id || questionIds.has(e.id) ||
      (earlierIds.has(e.sub) && e.kind === "block" && !isOptional(e.content)) ||
      (e.content.introduces || []).some(value => prerequisites.has(idOf(value))));
    const version = digest([lesson, plan.reader, index.evidence, relevant.map(e => [e.id, e.hash, e.position]),
      ...(earlier.size ? [[...earlier]] : [])]);
    const prior = previous?.learningRoutes?.[lesson.id];
    const evidence = supplied?.[lesson.id] ?? (prior?.version === version ? prior.evidence : null);
    for (const key of ["opening", "foundations", "resource", "structure", "transfer"])
      if (!text(evidence?.[key])) throw new Error(`lesson ${lesson.id} needs current teachingRoutes review: ${key}`);
    result[lesson.id] = { version, evidence };
  }
  return result;
}
