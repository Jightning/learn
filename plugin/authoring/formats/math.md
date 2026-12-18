# Math blocks

```yaml
- t: math
  label: Characteristic equation
  tex: 'ar^2 + br + c = 0'
  note: The solution form depends on the discriminant.
```

Use bare TeX in `tex`. Inline `<m>` is for a phrase, while `math`
is for an equation that carries the paragraph's point. State spoken results in
prose because formulas are not read aloud.

In YAML, use `tex: '\text{error}'` or a literal block. In scripts, use
`String.raw` or Python `r"..."` before serialization. Use `\text{...}` for
words and keep math symbols outside it, as in `3\,\mathrm{k}\Omega` and
`200\,\mu\mathrm{F}`. Inspect the rendered formula for missing symbols.

Text fields (`core`, `h`, prompts and answer models) need `<m>...</m>`
around TeX: `<m>e^{2x}</m>` renders, while bare TeX prints literally.
Validation rejects raw math in prose. Use a math block for a central equation.
Use blank lines for paragraphs in Markdown; single newlines wrap naturally.
Use `<br>` for an intentional line break, or `<p>` for HTML paragraphs.
