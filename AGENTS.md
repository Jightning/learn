# study-sites

This repository builds study courses and the site that reads them. Follow the workflow below for course work; otherwise read `README.md` and `docs/`.

For course-creator changes, reuse existing capabilities and weigh the benefit against added context and agent work within the task. Use the smallest general fix. Follow `authoring/evaluation.md` when changing prompts or the authoring flow.

# Course authoring

Use the named course under local `courses/`, or the sole unfinished one on
“continue.” Ask for its ID if ambiguous. Use `node tools/author.mjs status <id>`
to resume saved work. For a new course, use `npm run new -- <id> "Title"` and
`node tools/author.mjs begin <id> --mode single|paired --handoff manual|auto [--source PATH]...`.
Use single unless the user chooses paired (“paried” also counts). Model switching
is manual; requested subagents are automatic. Keep course content in
`courses/<id>/` and generated state in `.author/`.

Read `authoring/orchestration.md` for the next stage and the packet's selected
rules for the task. Reuse approved scope and avoid reopening finished work.
