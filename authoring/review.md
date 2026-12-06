# Review and correction artifacts

Start with `author screen <course> --section s1` (or `--all`, the default) for a
compact section review: deterministic original excerpts plus a closure map.
Before first acceptance, screen or expand every indexed item, including
prose, inline questions and planning metadata, at its current revision, location
and source evidence, including after an initial correction pass. Unchanged views
are reused; correction targets and affected context need fresh views.
Views establish exposure, not correctness or independence.
`--changed` limits it to relevant changed items and affected context. After a
review is accepted, it compares against that accepted snapshot, so later edits
can use the same changed review flow. Screening finds leads; it cannot settle
math or source truth. Expand evidence before any
math or source judgment. Use `author packet <course> --ids id1,id2 [--expand]`
for full item and evidence lookup; the envelope prints stable IDs once.
Before reporting missing teaching, check the shared map and prerequisite anchors;
later teaching may locate a repair but cannot satisfy an earlier dependency.
Expand truncated fields and relevant dependencies; an excerpt cannot prove
that an explanation is absent.

Screen packets link to one shared `.author/<course>/review-context.yaml` with
reader calibration, lesson/source routing, and the global definition,
reference, and order map. Read that file once per review context; each packet
adds a small section outline. Packets split at 24,000 bytes. In changed mode,
packets link to `corrections.yaml`, attach issue IDs to each current item, and
include original excerpts for deleted items. Deleted IDs remain available via
`packet --ids`. Group IDs in one packet request to deduplicate repeated source
spans; source references within a packet are deduplicated, and batch reviewers
can reuse the shared context and packet artifacts.

Review the plan against raw sources and the rendered course against the plan.
Also compare the approved capability with the inventory: identify plausible
missing methods/applications, unsupported exclusions and unresolved source
regions. A complete mapping of an incomplete inventory is still incomplete.
Keep proposed additions separate from approved obligations and check the saved
user decision before accepting changed scope.
Map each required objective/family to teaching and assessment evidence, exact
locator, and reader-visible subsection. Verify answers by derivation or
calculation; sample flagged uncertainty, high-risk claims, and representative
families with exact packets. Widen only when needed; rereading or a verified
flag alone is not verification.

Check reader background, prerequisites, and reconstructable reasoning; review
forward references, coherence, claims/categories, questions, figures, YAML,
math, and source dispositions. For representative outcomes, trace prerequisite,
explanation, unfamiliar task, and feedback. Ensure the reading teaches needed
decisions and conditions (and stopping criteria where applicable); section-end
questions support the outcome without separate Practice. Explain supplied
representations when construction is not the target. Compare with source
questions and solutions; expertise or repeated elementary cases are not
transfer evidence. Confirm research need and benefit. These remain judgments,
not mechanical guarantees.
Read a representative introduction before its later examples or summaries.
From that passage and declared background alone, state what the thing does,
which roles/cases differ, and what question remains unanswered. Cite the actual
support; do not fill a gap from expertise or retroactively count later text.
Then check that the first worked case makes its decisions and reasons visible
and supports a changed case. A factual retrieval answer is not proof that the
explanation is organized or intelligible.

Check block roles/titles, notation dependencies and interpreted, correctly
labeled visuals. Tables must clarify an understood comparison. Report the
earliest missing answer or organizational break with its passage and done
condition before requesting stylistic polish. Writer completion reports,
correct answers, source tags, coverage and browser success do not waive this
judgment. A previously accepted passage restored during correction still needs
this reading check; keep failed experimental drafts unaccepted.

Account for unfamiliar symbols, units and assumptions at first use, reusing
established definitions; reconstruct tasks once per distinct method using only
preceding learner text, rather than repeating the check for equivalent formulas.
Missing prerequisites block acceptance; record gaps and their teaching/task IDs.

Inspect the packed reader once, sampling supported depths and unusual shapes;
fully inspect changed or flagged content. Do not reread every lesson at every
depth merely to repeat the writer's checks. Coverage scores identify leads; they do not prove pedagogical or
mathematical completeness. Resolve each low-score lead as taught, bridged,
moved, skipped with a reason, or false-match with a reason.

If evidence is insufficient, report the smallest missing locator or source span
and escalate scope or truth judgment. Do not rewrite a writer's packet while
reviewing it. A reviewer may issue concise, actionable corrections with a
target and done condition.

Before dispatching corrections, include outstanding scoped validation failures
with the teaching findings so metadata and prose repairs share the same pass.
Save one consolidated issues report with `author issues <course> --report
PATH`. Each entry uses `target` or `targets`, a concise issue, and a done
condition; `sourceRefs` is optional. The CLI generates an issue ID when omitted
and stores the baseline internally; hashes
stay in `.author/` and never appear in model output. For example:

```yaml
items:
  - target: block-abc123
    issue: The definition reverses the stated relation.
    done: Correct the direction and verify against the cited source.
    sourceRefs: [{source: src-1, unit: section-4, lines: [12, 16]}]
  - targets: [quiz-def456, practice-ghi789]
    issue: Both prompts test the wrong objective.
    done: Route both items to obj-2 and verify the answers.
```

After correction, use a separate `correction-results.yaml` with `author
corrected <course> --report PATH`. Each saved issue ID needs exactly one result;
identify every affected current item. Hashes compare internally, including
unreported edits, and the CLI reports changed/added/deleted IDs with issue
links. Acceptance checks that every current changed and affected item was
screened or expanded at its current revision after correction. If content
changes after that check, screen or expand the new revision before acceptance.
The public diff is `.author/<id>/change-report.yaml`; keep hash snapshots out
of model context. Changed source files also invalidate acceptance, even when
course prose is unchanged. Refresh stale extraction with `sources --refresh`
before requesting evidence packets.

```yaml
results:
  - issue: issue-abc123 # generated ID from the saved issues packet
    disposition: fixed # fixed | already-satisfied
    affected: [block-abc123]
```

Then run checked `done --all`. The reviewer runs `screen --changed`, checks
changed items and affected context, expands any item requiring source or math
judgment, and records acceptance with `reviewed --all`. Only the reviewer
accepts a paired correction pass. Clean outcomes remain an agent declaration,
not an independent quality certificate. Fresh screening proves that the current
excerpt was considered; source truth and answer correctness remain reviewer
judgments.

Finish the entire assigned review before dispatching any correction. A
correction repairs the defect and should not add unrelated material. Recheck
changed items and affected context; reuse accepted unchanged results.

For bank courses, `review-context.yaml` includes a type/role/group matrix and
missing source-family leads. `packet --ids q-id,type-id` expands the selected
type, all sibling answers and linked teaching once. Type review handles are
`type-<id>`, assessment handles `assessment-<scope>`; bank handles are the
canonical item IDs. Review inherited links once, claimed group differences,
diagnostic rationale, writer verification for every item, and representative
independent checks for every distinct method/group and exceptional branch.
Equivalent siblings may use a reviewed deterministic check; without a sound
reusable check, expand answer review. Suspected duplicates and thin inventories
are review leads, never automatic independence/sufficiency approval.

Approval covers current type mappings, placements, groups and sparse assessment
requirements; changing them invalidates affected content review. A clean
`reviewed --all` records the private current index even on a first clean review.
The paired reviewer remains read-only and accepts corrections separately in
auto and manual handoffs; the single agent performs the same review checks.
Keep reports small and consolidate corrections after the complete review.

A type with intentionally external teaching needs a reviewed private exception.
Use `reviewed --all --report PATH` with `exceptions: {type-id: {kind:
external-teaching, reason: <specific scope/teaching rationale>}}` (or
`assessment-only`). This records the judgment against the current type revision
in `.author/<id>/review.yaml`. No course flag can assert approval. A changed
type requires a fresh explicit exception judgment; old reasons never silently
approve new mappings.

For actual missing ordinary/reserved roles or an accepted thin inventory,
include `inventoryExceptions: {type-id: {reason: <specific sufficiency or
limitation judgment>}}` in the same optional review report. This is required
when accepting a practice-critical type with missing alternatives or fewer
than the starting three items; a narrow type may need fewer, with a reason.
It is not a quota and never forces padding. Reasons are tied to the current
type and sibling revisions; changed answers/groups need a fresh judgment.
Routine duplicate leads alone do not require exception boilerplate. Keep
learner limitations visible even when the private review accepts the scope.

## Learning-route acceptance

Lessons with `teaching.route` require `teachingRoutes` in the existing reviewed
report. Read the introduction alone first, before later explanations and answers;
then trace the assigned resource and changed task. For each lesson, record short
original locators and conclusions under `opening`, `foundations`, `resource`,
`structure`, and `transfer`. Use `resource` to explain native instruction when no
external unit is assigned. Example shape: `teachingRoutes: {s1-1: {opening: ...,
foundations: ..., resource: ..., structure: ..., transfer: ...}}`. This can share
the report with existing inventory/teaching exceptions. Entries are tied to the
current lesson, reader, sources, prerequisites and placed questions; relevant edits
require fresh judgments. Unchanged accepted routes reuse their judgments.

An opening must establish the subject and situation without later-text rescue:
“editable row” cannot establish what application or framework is being taught;
“Dockerfile” cannot substitute for introducing Docker and its purpose. Check
actual text rather than filling gaps from expertise. For external routes verify
that the required link, exact unit, learning purpose and return task are visible
in the reader, in order. Do not accept only source metadata or a generic homepage.
Inspect rendered structure: descriptive headings, distinct steps/alternatives,
recognizable new terms and an interpreted visual where relationships need one.
Do not award quality for counts of bold words, blocks or diagrams. Record concrete
issues when these fail; a nonempty report is still a judgment, not automatic
semantic proof. One representative cold reading before bulk work calibrates the
approach; reuse it in formal review rather than adding per-lesson model handoffs.

For an assignment-based route, the existing `transfer` judgment must also inspect
`teaching.assignment`: does the task test the named ability, do observable success
checks discriminate wrong solutions, and can the learner handle the fresh variant
under the stated assistance policy? Verify a numeric target against the frozen
baseline/split and confirm external access. A nonempty assignment object only
passes structure; an uncalibrated target, inaccessible dataset, or generated
artifact without independent performance cannot establish assignment readiness.
Reuse the same review; do not add an assignment-audit agent or recurring report.
