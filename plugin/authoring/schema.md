# Course data

Use `course.yaml`, `sections/NN-slug/_section.yaml`, and one YAML or JSON file per
subsection. New curriculum definitions live in
`categorize/{objectives,families,concepts}.yaml`. Use selected format recipes.
For example:

```yaml
title: A descriptive lesson title
blocks:
  - t: def
    term: Voltage
    source: <checked origin or disclosed generated/unverified provenance>
    sourceReview: sourced # use disclosed for explicit uncertainty
    h: |-
      <p>Explain the idea: start with what the learner can observe.</p>
quiz:
  - type: <skill label>
    concept: <existing concept key>
    q: |-
      <p>Ask for a decision taught in the lesson.</p>
    response:
      kind: self
      model: |-
        Give the checked answer and reasoning.
    verified: true # only after independently solving it
```

Tag blocks and questions with the approved objectives and families.
Use a checked response when it fits, accepting equivalent answers. The
question recipe owns retries and syntax. Keep essential teaching out of optional
blocks and Notes-only `gist`. Use the bank recipe for reusable questions and
`questions/aliases.yaml` migration when preserving existing history.

`author index` assigns missing item IDs and preserves existing ones. Use
distinct named curriculum IDs. Keep draft uncertainties in `authorComment`
or lesson directives. The reader strips author comments from published data.
