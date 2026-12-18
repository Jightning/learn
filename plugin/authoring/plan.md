# Plan the learning route

Use the request, the reader's actual abilities, the sources and representative
problems to propose capabilities, necessary prerequisites, applications and
exclusions. Before committing to a new course or changed scope, ask for outline
approval. Reuse prior approval for revisions within scope. Missing exposition
warrants checking the problems for required methods and teaching their foundations.

Keep `materials/plan.yaml` small. Use stable IDs and define objectives,
problem families and concepts once in `categorize/{objectives,families,concepts}.yaml`.
Record source loci and family dispositions (teach, prerequisite, moved, excluded)
with reasons. Assign each lesson its families, source spans, and formats.
Include `block:math` when equations appear in prose, examples, or feedback.

```yaml
course: <id>
scope: {format: course, goal: <requested capability>}
reader:
  background: [<precise prerequisite or its ID>]
objectives: [obj-1]
families: [family-1]
concepts: [concept-1]
teachingRouteRequired: true
lessons:
  - id: s1-1
    objectives: [obj-1]
    families: [family-1]
    sources: [{source: src-1, unit: page-1, lines: [3, 8]}]
    needs: ['block:def', 'question:single']
    teaching:
      outcome: <observable capability>
      requires: [<earlier concept/objective ID or reader background>]
      introduces: [concept-1]
      reasoning: <learner question and decisions to explain>
      practice: <changed task that uses those decisions>
      route:
        mode: native
        opening: <familiar situation or motivating question>
        assumed: [<specific ideas already available>]
        introduce: [<missing foundations, including essential notation>]
        localRole: <what the lesson will teach or apply>
        resources: []
        structure:
          - {title: <learner-facing heading>, job: <what this part makes clear>}
sources:
  - id: src-1
    path: <original path>
    kind: pdf
    units: [{id: page-1, locator: <exact page or figure>}]
```

Order lessons by what the first task assumes. Walk through the first example
on paper and find the earliest missing idea or symbol. Put that foundation
before the first use. Give each introduced ID one lesson owner and mark its
actual teaching block with `introduces: [id]`. Add `representation: {job: ...,
needs: [...]}` or `boundary` when they inform the teaching. Prerequisite
packets carry written anchors. A planned anchor or topic mention cannot serve
as prior teaching. Avoid duplicating the brief as directives.

Enroll every new or substantially rewritten lesson before writing. Use
`teachingRouteRequired: true` for new plans. In a migration, list untouched
lesson IDs in `teachingRouteLegacy` with that setting, or add the affected
IDs to the existing required list. Keep earlier decisions for untouched lessons.

For external or blended routes, each `resources` entry needs `url` (HTTPS),
`unit`, `purpose`, `checked` (date), and `access`. Verify the exact unit.
Put the required reading and return task in the learner's main path.
For assignment courses, `assignmentRequired: true` requires
`teaching.assignment` with `capability`, `task`, `success`, `transfer`,
`assistance`, `setup`, and `selection`. Use a fresh variation and observable
success criteria. Validate numeric targets against an agreed baseline and
conditions before claiming readiness.

For an approved assessment obligation, use `assessmentRequired: true` on its
canonical family with disposition `teach`, exact source/unit evidence, linked
lesson teaching and mapped question types. For an approved generated route use
`source: generated`, a meaningful `unit` and `provenance`. Keep unresolved
coverage visible. The finish gate checks tagged main-path teaching and an
assessable task with overlapping family and type routes. It cannot infer unseen
assessment requirements. Use the bank module for shared assessment targets.
