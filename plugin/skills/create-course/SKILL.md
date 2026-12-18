---
name: create-course
description: Create, continue, or revise a course in the courses directory from sources, a repository, or research. Use when the user asks to make, write, generate, resume, fix, or extend a course or its subsections.
---

# Course authoring

Use the named course under local `courses/`, or the sole unfinished one on
“continue.” Ask for its ID if ambiguous. Use `node "${CLAUDE_PLUGIN_ROOT}/scripts/author.mjs" status <id>`
to resume saved work. For a new course, use `node "${CLAUDE_PLUGIN_ROOT}/scripts/new-course.mjs" <id> "Title"` and
`node "${CLAUDE_PLUGIN_ROOT}/scripts/author.mjs" begin <id> --mode single|paired --handoff manual|auto [--source PATH]...`.
Use single unless the user chooses paired (“paried” also counts). Model switching
is manual; requested subagents are automatic. Keep course content in
`courses/<id>/` and generated state in `.author/`.

Read `${CLAUDE_PLUGIN_ROOT}/authoring/orchestration.md` for the next stage and the packet's selected
rules for the task. Reuse approved scope and avoid reopening finished work.
