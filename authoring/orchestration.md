# Course flow

Run `author status <id>` at resume or handoff. Here `author` is the command
in the entrypoint. Read the current stage and role, then load the selected
rules once. Keep current lesson files, prerequisites and exact source spans
in working context. If the planned format changes, open the new recipe.

1. **Plan.** Use `plan.md` to agree scope, establish the reader's starting
   knowledge, and order capabilities by dependency. Check source problems
   against the outline. Put the agreed route in `materials/plan.yaml`.
   On revisions, reconcile stale directives and route the new or substantially
   revised lessons. Reuse existing decisions and unaffected content.
2. **Write.** Run `author write <id>` after metadata setup, then `author batch
   <id>` and process its lessons in order. Use one local brief at a time.
   Open written prerequisite anchors before relying on them. When the approach
   is unproven or learners reported confusion, write a difficult sample and
   apply the first-use check in `core.md` before continuing in the same pass.
   Check one lesson with `pilot --sub sN-M` before repeating a new format or
   serializer. Use `preview --sub sN-M` to read it. Verify answers, then run
   `author done <id> --all`.
3. **Review.** Use `review.md` to check original reading and evidence. Run
   `screen` for current items. Save all issues together. After repairs,
   run `corrected --report PATH` and checked `done --all`, then recheck with
   `screen --changed`. Accept using `reviewed --all [--report PATH]`, run
   `finish`, audit, and pack only after checks pass.

In **single** mode the same model does each stage. In **paired manual**, hand
off once after planning, once after writing, and again only for a correction
and its recheck. Tell the user which role to switch to and to say “Continue
this course.” In **paired auto**, give the configured economical writer
(`agents.toml`) just its batch and file ownership in a fresh context. Reuse
the writer for related lessons. Parallelize independent branches only.
The stronger model owns scope, difficult judgments, and review. In paired
mode only the reviewer accepts corrections. If dispatch is unavailable,
use manual handoffs. Neither batching nor resuming requires another phase choice.

When using an approved usage budget, carry the starting meter, reset and
increment in `.author/<id>/usage.yaml` across handoffs and include child usage.
