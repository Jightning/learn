# Self-check responses

```yaml
q: |-
  Which way does the particle move?
response:
  kind: self
  model: |-
    It moves toward the lower concentration: that is the direction of net diffusion.
verified: true # after independently solving it
```

Show the reasoning a correct response needs and allow valid wording variations.
The reader compares their work to the model answer and grades it themselves.
Keep further guidance or discussion of common mistakes in `why`.

For answers using the math editor, set `response.formulaParsing: true` to
render math inside learner input and model answers. Set
`response.mathSymbols: true` for the symbols toolbar and popup. Both default
to false and neither changes grading. Existing Markdown and `<m>` notation
remain supported. For retries, timing, or points, select `question:options`.
