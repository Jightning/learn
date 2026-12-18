# Evaluation and limits

## Improvement loop

Use this from the repository when changing creator prompts or workflow. Keep
it out of ordinary author packets. Use learner feedback to record the earliest
point where the learner had to guess, search ahead, or reinterpret an earlier
claim. Freeze that dependency as a scenario with at least two linked lessons
and a new task for the reader. Record the current defect and one hypothesis.
Choose a structural fix for routing, validation or stale evidence. Try a
small prompt variant when the right information was present and poorly taught.

For feedback about an unclear procedure, freeze a changed task that requires
the reader to explain why a consequential step works and locate the rule or
alternative by scanning the lesson. Accept any format that supports both
jobs. Include a case from another discipline where sustained prose may be
appropriate. Before writing, check that prepared metadata supports the
required quiz form, including a resolvable Review concept for self-checks.

1. Copy the current `authoring/` directory to a scratch baseline and make the
   proposed change in a separate copy. Freeze one case before either writer
   starts.

   ```sh
   npm run creator:eval -- freeze CASE.yaml RUN BASELINE_RULES CANDIDATE_RULES
   ```

   A case has `id`, `reader`, `brief`, ordered `lessons`, and checkpoints
   with `id`, `after`, and `prompt`. It can include relative `sources`
   (`file` and optional inclusive `lines`), writer settings and format `needs`.
   The command saves separate planner, writer and creator-reviewer packets
   and their hashes for each variant. For a writing change, give each writer
   only its own `writer.md` and disposable workspace. For a workflow change,
   run the affected creator stages with their packets and keep the external
   readers in step 2 independent. Keep model, effort, scope and available
   tools the same. Save the uncorrected output.
2. Run both outputs through the production validator and prepare the two
   review packets.

   ```sh
   npm run creator:eval -- pair RUN BASELINE_WORKSPACE/courses/probe CANDIDATE_WORKSPACE/courses/probe
   ```

   A failed arm stays in the record. If the candidate fails validation, run
   `score RUN` without reviews. Otherwise give two separate reviewers only
   `review-ab.json` or `review-ba.json` and the instructions below. Keep
   the frozen case and the mapping in `pair-private.json` with the controller.
   For a case that relies on images or interactive behavior, inspect the actual
   reader and attach equivalent evidence to each packet before judging.
3. Read required blocks through each checkpoint's `after` lesson. Solve the
   task from those blocks and the declared background. Use `pass` when the
   full reasoning is supported, `partial` for a material gap or contradiction
   despite a usable approach, and `blocked` when a central step depends on
   guessing. Record the first obstacle and its practical consequence even
   when a plausible answer is easy to infer. Stop evidence at the checkpoint.
   The review file uses this shape, with one judgment per available arm and
   checkpoint:

   ```json
   {
     "pair": "<ID from the packet>",
     "reviewer": "<distinct reviewer>",
     "order": ["A", "B"],
     "judgments": {
       "A": {
         "<checkpoint ID>": {
           "verdict": "partial",
           "evidence": ["s1-1#2"],
           "finding": "The learner can locate the boundary but has to guess whether it is included."
         }
       }
     }
   }
   ```

4. Compare the results. Keep both judgments and the diagnostics. A candidate
   with a validation failure or any checkpoint without two passes is rejected.
   Advance a passing candidate only if it fixes an observed difficulty or
   delivers the same passes with shorter selected rules. `advance` is scoped
   approval to try an untouched case. After a clean fresh case on another
   dependency chain, promote deliberately and keep the prior variant for
   comparison. Use a separate round for repaired outputs, with different
   checkpoints, so repairs cannot rewrite first-pass delivery results.

   ```sh
   npm run creator:eval -- score RUN REVIEW_AB.json REVIEW_BA.json
   ```

   The command writes `result.json` and exits 2 on rejection. It checks the
   identity of the pair, opposite review orders and cited block locations.
   The judgments themselves require reviewers. Models can miss confusion a
   learner would encounter. Record observed learner pauses, retries, requests
   for clarification and unaided transfer separately when learners take part.

Run the fixture `tests/fixtures/creator-round/connected-search.yaml` for a
source contradiction and three linked lessons. Use the ECE carrier-to-junction
case as a regression case when its local textbook extracts are available.
Keep new holdouts out of writer prompts and use them once for promotion.

This protocol draws on [task-specific continuous evaluation](https://developers.openai.com/api/docs/guides/evaluation-best-practices)
and [measured order and verbosity bias in model judging](https://arxiv.org/abs/2306.05685).

### Course design references

- [Understanding by Design](https://files.ascd.org/staticfiles/ascd/pdf/siteASCD/publications/ASCD_UBD_whitepaper.pdf)
  starts with outcomes, then evidence, then instruction. [Carnegie Mellon's
  alignment guide](https://www.cmu.edu/teaching/assessment/basics/alignment.html)
  checks that practice and assessment demand the same skill. Try a cumulative
  task with new conditions and trace each decision to earlier teaching.
- [MITx 6.002x](https://courses.edx.org/c4x/MITx/EECS.6.002x/asset/handouts_syllabus.pdf)
  combines short explanations with answer-checked exercises before broader
  homework and labs. Its [classroom counterpart](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/calendar/)
  schedules first-order examples before a later homework deadline. Sequence a
  small check before an integrated problem when the early decision is new.
- [CS50x Week 2](https://cs50.harvard.edu/x/weeks/2/) links lecture, targeted
  shorts, section, and a [problem set](https://cs50.harvard.edu/x/psets/2/)
  with difficulty choices. [OpenStax's RC lesson](https://openstax.org/books/college-physics-2e/pages/21-6-dc-circuits-containing-resistors-and-capacitors)
  gives the strategy before the calculation and then interprets the result.
  Borrow those instructional jobs within existing lessons and practice fields.
- [Formative evaluation guidance](https://www.cdc.gov/training-development/php/qts/)
  calls for pilot participants who match the audience and an opportunity for
  feedback. Course trials should record where learners need help and what
  they can do unaided after the reading.

### First live round

On 2026-12-06, two economical writers drafted the connected-search case.
The candidate used literal-scalar examples and an earlier preview. The
baseline passed validation after its writer corrected YAML and routing errors,
then both reviewers passed its three checkpoints. The candidate handed
back a previewable draft with invalid math markup and undeclared categories.
The validator rejected it before teaching review, so the proposed prompts
were kept out of the default workflow. Local evidence is under
`.scratch/creator-eval/2026-12-06-connected-search/`.

### Task-first drafting rounds

The next two rounds used identical prepared metadata and the same validator at
handoff. The candidate solved a worked case and changed task before writing its
prerequisites and explanation. Its thermostat draft validated and both reviewers
passed all three checkpoints. The baseline failed YAML parsing. In the fresh
grouped-rates confirmation both drafts failed YAML parsing, so the candidate
was not promoted. A syntax-only serialization check exposed malformed
multiple-choice options in the candidate after its YAML errors were removed.
Keep delivery failures separate from judgments about teaching.

The loop now records validator rejection without starting review. Freeze
shows planned formats to each writer. Production packets select the small
self-check recipe and load optional block guidance only for relevant shapes.
Local artifacts are in `.scratch/creator-eval/2026-12-06-thermostat/` and
`.scratch/creator-eval/2026-12-06-group-rates/`. The next comparison should
hold the response form fixed and have both writers use serialized lesson data
before testing a change to teaching order again.

Separately, review signatures now follow declared prerequisites through
intermediate lessons. An edit to required earlier reading invalidates
dependent reader judgments, including when the edited block is outside the
tagged introduction. This behavior has a deterministic regression test.

### Assessment-first RC trial

The baseline plan followed topics. The proposed plan started from timing a
voltage crossing and used the existing reasoning and practice fields to work
back to the starting state and time scale. Writers used the same sources,
serialized JSON, and self-check responses. Without a selected math recipe,
both handoffs failed raw-math validation. A repeat with the recipe still
exposed malformed TeX from string escaping or text-mode units.

On copies with only TeX markup repaired, two blind readers passed all three
checkpoints in both arms. The final task required finding endpoints and a
time constant before deciding and timing a crossing. The result was
`no-gain` for the planner variant. Keep the default planner. Use cumulative
tasks in review when a capability crosses lessons, and select math recipes
before authoring relevant content. Local records are under
`.scratch/creator-eval/2026-12-06-rc-*`.

A fresh writer with the updated math recipe still handed back invalid notation.
The single-lesson pilot now checks the same parser and renderer constraints as
completion, so errors in a new format or serializer can surface before the
writer repeats that format across later lessons. Its result covers delivery.

## Six-case source robustness round

The completed 2026-10-19 round is recorded in
`docs/research/creator-six-case-2026-10-19.md`. Six GPT-6 Luna Medium workers
produced small synthetic courses with at most one correction each. Dilution,
feedback and binary search met the bounded content checks after correction;
ODE metadata, a logic-diagram label and a statistics question's missing Review
data remain open. Correct answers and schema success did not catch all teaching
failures. The full production CLI lifecycle and learner outcomes were not tested.
Outline approval remains agent guidance, not a deterministic gate. Guidance was
consolidated, but final default context still increased; no total token savings
or reliable cheap-model independence is claimed.

## Teaching overhaul

Teaching briefs now record the intended reasoning, local prerequisite IDs,
representation job, and practice target. Explicit substantive introduction
anchors distinguish available teaching from a mention. Writer packets select
that evidence and preserve reader priorities; a shared outline avoids copying
the course into every lesson. `author preview --sub` reuses production lane,
depth and rendered output for composition inspection. Component interaction
and final layout still require the real reader.

Optional summaries no longer create audit debt. A `core` belongs to full
reading, a `gist` belongs to Notes, and neither is required. Existing authored
content and validation signatures are preserved. The ordinary flow
targets one writing pass; local format checks are available without mandatory
reviewer handoffs. Consolidated review/correction remains a backstop.

`tests/fixtures/author-teaching` contains explicitly synthetic procedural,
conceptual and interpretive examples. One bounded cheap-worker draft needed
one schema correction; it does not establish reliable first-pass production.
Its dilution answers were independently calculated, its feedback sequence
checked against the stated rule, and its interpretation checked against the
source's observational limits. Integration tests exercise clean completion
in all three modes and prerequisite readiness. Browser checks use the real
reader at desktop and mobile widths, including Notes, a table, and local help.

Measure task success, time to success, external clarification, relevant
transfer, and delayed retention with learners before claiming improved
learning. No learner study or demonstrated subscription savings is claimed.
Context-size reporting is an estimate for packet/rules/excerpts; sharing files
does not make model input free. Keep the research rationale outside default
writer packets. Relevant foundations: [IES instruction guide](https://ies.ed.gov/ncee/wwc/PracticeGuide/1),
[NSW cognitive-load guidance](https://education.nsw.gov.au/about-us/education-data-and-research/cese/publications/practical-guides-for-educators/cognitive-load-theory-in-practice),
and [Chi et al. on self-explanation](https://doi.org/10.1207/s15516709cog1302_1).

## Source-to-task teaching regression

`tests/fixtures/teaching-review/` supplies synthetic raw sources, original source
questions, mixed-quality candidates, and a separate evaluator key. Its README
describes bounded review using the existing workflow; none of this corpus is
loaded into ordinary creator packets. The integrity test checks source/case
routing only. It does not award teaching quality by matching prose or counting
diagrams.

A blind reviewer using the revised rules identified the missing ordering and
exhaustion decisions and weak practice in the procedural candidate, accepted
adequate prose-only mechanism/interpretation cases, and rejected unnecessary
learner research. A separate cheap-writer pilot drafted those three subjects
from the raw sources and their questions. Independent review accepted the
procedure and mechanism and requested removal of one repeated interpretation
paragraph; the writer removed it and the reviewer accepted that correction.
This is bounded evidence about author/reviewer behavior, not learner mastery.
Local pilot artifacts and context measurements are under
`.scratch/course-creator-pilot/`.

Default instruction estimates changed from 3710 to 3856 tokens for planners,
3114 to 3257 for writers, and 3534 to 3709 for reviewers. A writer packet selecting
grid, self-response, and bank formats changed from 7269 to 7487. These are rule
selection estimates, not total run usage or demonstrated subscription savings.

## Earlier context work

The ECE36800 audit found excessive coordination, broad objective-derived
packets, duplicate source reading, correction churn and late publish-field
repairs. Cheaper writing alone did not remove repeated input costs.

Changes address those causes:

| Failure | Change | Purpose |
| --- | --- | --- |
| Inventory became an oversized production outline | Goal-based scope dispositions; shared family evidence; remove fixed per-lesson teaching forms | Preserve necessary learning without one lesson/question per inventory entry |
| Source text repeated across packets | Lesson-local assignments, compact outcomes and content-addressed excerpt paths | Store raw spans once and avoid duplicate packet input |
| Broad rereading and serial correction dispatch | Focused original-item review, complete review before one consolidated correction set | Prevent repeated review and new-example churn |
| Missing tags/markers discovered at finish | First-lesson publish-format pilot, before bulk writing | Expose schema/evidence mistakes before copying them throughout the course |

Purged obsolete instruction-token tables, superseded pilot narratives and the
mandatory default checklist copy. The checklist remains available on demand;
canonical scope and review instructions replace conflicting fixed-form rules.

Regression checks cover selected original items, exact source lines, shared
excerpt reuse, scope dispositions, multi-family evidence, manual whole-course
handoffs, local workspace selection and early publish-format failures.

The earlier simple resistor/inclusion-exclusion pilots showed that cheap
writers can finish bounded tasks; they did not establish full-course quality
or subscription savings. A small review experiment detected the same four
known defects with broad and narrow Sol context; Luna initially missed two
and caught them under concrete calculations. This supports focused checks,
not statistical quality equivalence or an assumed natural error rate.

Measure real runs from a usage baseline. Disk caching does not make model
input free; fresh agents still have startup/context costs. No percentage
savings or mastery claim follows from mechanical coverage or format checks.
