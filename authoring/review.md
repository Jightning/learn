# Review what the learner reads

Run `author screen <course>` for current item IDs and reading paths. Use
`--section s1` for a local pass. The full screen includes curriculum and
bank items, which you can also open directly by ID. Read the shared reader
background, then the original required reading for each new or substantially
changed lesson. Use its plan
entry and the actual earlier teaching as needed. Start at the top before
opening answers or later explanations. At the first unfamiliar equation,
diagram or decision, point to the words that make each piece understandable.
Repeat at new dependencies, including in quiz feedback. Flag the first gap
even when the formula or answer is correct. Screens locate items and register
views. Use full reading to judge order and expand exact evidence with
`author packet <course> --ids id1,id2 [--expand]` for source or answer checks.

Check scope against source problems. Trace a worked case, then solve a changed
task before reading feedback. Combine decisions across lessons where needed.
On a skim, try finding one mid-procedure step and its reason by a local cue.
If a heading leads to a paragraph with several distinct decisions, check
whether the learner can find the relevant one without rereading them all.
Keep a connected explanation together. Check captions and notes against their
formulas and examples. Inspect unusual formats in the reader.

For each lesson with `teaching.route`, use the existing acceptance report
(`reviewed --all --report PATH`). In `teachingRoutes.<lesson-id>` record a
short locator and finding for each field:

- `opening` — what the opening lets the learner understand.
- `foundations` — which passage defines unfamiliar terms and notation before use,
  including any necessary earlier teaching. Missing foundations are issues.
- `resource` — how native teaching serves the route, or the assigned external
  unit, access and visible return task.
- `structure` — how the sequence makes the reasoning followable.
- `transfer` — what changes in the task, how the learner can solve it, and
  which success checks establish the assigned ability if applicable.

Current unchanged judgments can be reused. Report concrete defects rather
than recording acceptance for a failing lesson.

## Corrections and acceptance

Before dispatching one correction pass, save all issues (including scoped
validation failures) via `author issues <course> --report PATH`. Example:

```yaml
items:
  - target: block-abc123
    issue: The first equation uses an undefined symbol.
    done: Explain what the symbol measures and in what units before the equation.
```

Use `targets` for grouped items and `sourceRefs` for exact evidence as needed.
The writer records each issue ID in a separate report as
`results: [{issue: issue-abc123, disposition: fixed, affected: [block-abc123]}]`
(`already-satisfied` is also supported), then runs `corrected --report PATH`
and checked `done --all`. The reviewer uses `screen --changed` and full items
where needed, checks changed items and affected context, and records acceptance
with `reviewed --all [--report PATH]`. Refresh stale evidence with
`sources --refresh`. Finish requires current views and applicable judgments.
Report unresolved defects explicitly.

For bank reviews, follow the shared context's assessment link for the type
matrix and blueprints when needed. Expand exact types,
siblings and linked teaching with item IDs. Verify distinct groups and sample
siblings against a sound method or reusable answer check. Record a deliberate
external or assessment-only type as `exceptions.<type-id>: {kind:
external-teaching, reason: ...}` or use kind `assessment-only`. Limited
ordinary/reserved alternatives for a practice-critical type require a reason
under `inventoryExceptions.<type-id>`. Fresh judgments are required when
affected evidence changes. These exceptions share the acceptance report.
