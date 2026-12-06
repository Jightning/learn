# Build the owner-directed development workflow into the project generator

**Instruction for the integrating AI:** Implement this in the project that establishes new AI-assisted projects. Start at its real “create project” entry point, follow it to the templates and preset selection, then change what it emits. Verify the result by generating a disposable project and using it. Installing these rules only in the generator's own development instructions would miss the requested outcome.

The owner should be able to say “finish the next item,” answer only questions that change the result, and understand what happened from the final chat alone. An agent returning in a new session should be able to resume from a short current record. Use this file as the integration specification; generated projects need only the small pieces below.

## 1. Fit the workflow to the generator

1. Inspect existing scaffold variants, instruction files, skill discovery, queue or issue tracker, change records, test commands, and update/merge behavior. Use their existing equivalents. Put the shared policy in one template and project-specific values in the generator's existing configuration.
2. Map the settings below from the selected preset and actual project. Look up facts the generator can establish. Ask only for unresolved choices with practical consequences. Write down any outstanding permission and continue independent setup.
3. Add generation tests first. Install the templates below, integrate verification with the existing runner, and run the acceptance cases in §5 through the normal generator entry point. Cover materially different supported presets. Preserve custom files when regeneration is supported; show conflicts before overwriting user-owned policy. Existing projects can opt into migration separately.
4. Report which entry points and presets were exercised, what a generated agent can now do, and any unsupported environment. Keep machine evidence available for inspection. A generated example or an unexecuted CI configuration alone is insufficient.

| Discover or configure per project | How it changes the generated project |
|---|---|
| Agent hosts and instruction discovery | Emit one authoritative policy. Other supported hosts load it via their native include mechanism or a small pointer. Resolve paths from the actual file location. |
| Source of priorities, implemented behavior, and usage | Point to the real queue, architecture index and usage guide or their equivalents. Keep one current pointer. For a new empty queue, say it is empty. |
| Stack, test commands, real entry point, supported environments | Render runnable commands, required check names, report locations and freshness inputs. For a documentation-only project, use its real build/link/example checks. |
| Authority and isolation | Render the owner's actual Git, live access, paid compute, download, deployment, private data and budget rules. Identify disposable test state and any owner-only release gates. Missing permission stays pending. |
| Executor and cost | Use one capable default agent. The owner commonly uses Sol 6.2 Medium; make this configurable where the host supports it. Escalate for a specific unresolved risk. No standing planner/reviewer chain is required. |

NAS uses a Git confirmation rule, a project allowance threshold, a Python runner and a private application home. These are examples of settings to resolve. Never invent a budget percentage or treat this specification as permission to spend, publish, use accounts, or run Git.

## 2. What the generator should install

Paths below are suggested defaults. Substitute actual paths throughout. Angle-bracket fields in templates are instructions for the generator or the agent filling out a record.

### A. Always-read policy — `AGENTS.md`

```markdown
# Working on <project>

Finish at the endpoint in the user's request. “Next item” selects one eligible
item from <queue>. A request to work through the queue includes successive eligible
items. Verify checkpoints and keep going. Stop at the requested endpoint, a
material decision, missing authority or a genuine blocker after independent work
is exhausted. Keep explicit owner acceptance and release gates separate from tests.

Investigate first. Before substantial work, surface consequential assumptions,
credible technical approaches, the finish line and delegated choices. Use the
owner-decisions skill at <skill path> and the ask tool. Give the essential context, tradeoffs
and recommendation in Markdown chat immediately beforehand. Put only the question in the tool. An unanswered required
choice holds dependent work. Reopen settled decisions when their assumptions fail.

One agent owns implementation, diagnosis, repair and reruns. Use <authority,
budget and isolation rules>. Make routine reversible choices within the agreed
scope. Ask before crossing a boundary. Preserve unrelated work and private data.

Write behavior tests first. Derive expected results from the objective or an
independent reference; exercise the real entry point. Diagnose failures and
recheck affected evidence after changes. Use <verification commands/reference>.
Minor edits need relevant checks. Bounded work uses an inline checklist.
Sensitive, broad or cross-session work uses <record template> and its evidence check.

Read only the relevant sections of <current-state source>. Update them when
behavior, interfaces, commands or proof limits change; update <usage guide> for
owner-visible changes. Keep one current handoff above historical evidence.
The final chat must stand alone: user-visible result, what actually ran, material
decisions or surprises, important gaps, and any owner action with its consequence.
Mark essential reading IMPORTANT. Links provide optional detail.
```

**Secondary host entry point**, only when supported. For example, a file one directory below the project root can contain:

```markdown
Follow the repository's [AGENTS.md](../AGENTS.md) for development.
```

### B. On-demand skill — `.agents/skills/owner-decisions/SKILL.md`

This is the workflow's one project skill. Install the body below where the host discovers skills. If a host lacks skill discovery, point to it from the policy and read it on demand. The skill-authoring tool used during setup is a development aid and need not ship to end users.

```markdown
---
name: owner-decisions
description: Prepare a self-contained decision interview when a substantial project or new evidence presents consequential alternatives. Use for owner tradeoffs and unresolved assumptions.
---

Read the current objective and investigate facts using the project first. Identify the choice most likely to change the design. Ask the owner through the ask tool before committing dependent work. Use chat if that tool is unavailable.

Write for someone returning after weeks away. Immediately before asking, put the essential context and tradeoffs in one short Markdown chat message. Use the ask tool only for the decision question. Name what works today, what is unknown, and why it matters now. Compare credible options on the same practical dimensions in a compact table or parallel sentences. Describe the drawback of your recommendation and the fact that would reverse it. Label estimates. Ask which consequence the owner prefers. Use free text if the interface preselects an answer. An explicit delegation settles that choice. A missing or ambiguous answer keeps it open.

Trace each pending choice to a requested action. If a constraint already settles what to do now, honor it and continue. Preserve genuinely unanswered future choices without proposing optional features or making them gates. For example, an offline export must work without sending diagnostics. An undecided future support feature can wait.

Resolve upstream choices first. Batch independent questions only when that saves a round. Run a cheap authorized experiment when its result could eliminate the question. Stop interviewing when remaining choices fit delegated scope. Keep a decision's trigger for reconsideration with its rationale. If evidence crosses it, pause dependent work and identify earlier work affected.

**Chat** — “The reader returns the assignment in a controlled account. The required live site still stops at sign-in. Keeping that site tests the integration you actually need, with an unknown completion date. Using a different site could demonstrate the general reader sooner, but would leave the original site unsupported. I favor keeping it if it is the site you use.”

**Ask tool** — “Must the reader work on the original site to count as done?”
```

**Decision template.** In chat, use two short bullets or a compact table when it helps. Follow immediately with the ask tool.

```markdown
Today [current behavior]. This choice affects [user-visible outcome].
- **A** — [benefit and cost].
- **B** — [benefit and cost].
I favor [option] because [reason]; [condition] would change that.
```

**Ask tool** — “Which [specific outcome] do you prefer?”

If an answer is missing, retain the question, what depends on it and what can proceed. A later session should ask the unresolved question with fresh context. If the owner already answered or delegated it, carry the answer forward. Avoid a second approval for the same scope.

### C. Queue entry and change record

Use the existing issue tracker or queue. Keep its current row short:

```text
Current item / user-visible finish line:
Status / outstanding decision or blocker:
Depends on / explicitly required owner gate:
Current handoff:
```

For a typo, run the appropriate check. For a bounded one-session fix, the agent can keep “expected behavior → check → observed result” in the task. For broad, sensitive or cross-session work, emit this record template. Update the top in place; keep long logs outside it.

````markdown
# Change — <observable result>

## Current handoff
- Finish line and status — What should work, for whom? Proposed, partial,
  blocked or verified? Record explicit owner acceptance separately if required.
- Context — Current behavior, relevant files and what changed since the last decision.
- Decisions — Pending, settled or delegated; who chose what, why, which work
  depends on it, and what evidence would reopen it.
- Authority — Permitted effects, limits across all attempts, allowed fallbacks
  and stop conditions.
- Proof — Before implementation, give an input, expected observable result,
  independent basis and real entry point. Include prohibited effects or recovery
  for sensitive changes.
- Evidence and next action — Map objectives to actual results, gaps, the next
  actor and why. Link current-state updates or say why none was needed.

```required-checks
run <check name> <exact target if applicable>
external <specific device, live, or human proof when required>
pending <unanswered decision required for this outcome, when applicable>
```

## Prior evidence
Keep a short reference to relevant attempts and superseded decisions when needed.
````

**Final chat / human-readable changelog.** Use this even when no file was needed. Omit empty labels. Explain unfamiliar terms where they first matter.

```text
Result — You can now [observable result and significance], or [precise blocker].
Proof — I ran [actual check] and observed [result that matters].
Important limit or decision — [material deviation, failed/blocked/skipped proof,
side effect, or assumption the user should know].
Your action, if needed — [action], because [reason]. It unlocks [next step].
```

## 3. Evidence checking that works outside the chat

Use trusted reports from the project's normal test runner. If needed, add a small adapter and a command equivalent to `closeout RECORD REPORT...`. Document the rendered invocation in the verification reference. The neutral `required-checks` syntax above can be translated to an existing format; keep the template, parser and tests consistent.

- Declare required checks before editing. Match a report to the exact check and target. Check terminal status, required steps, failures, skips and zero collected tests where applicable. A targeted unit run cannot satisfy a full or native check.
- Record the identities of relevant source, tests, fixtures and configuration. Recalculate the **set of inputs and their contents** for the finished candidate so added and removed files count. Exclude generated outputs. Preserve prior failed attempts and supply one final report per check. Use equivalent freshness evidence from an existing runner if it covers the same inputs.
- Print a verdict per declared requirement. Exit 0 when every declared requirement is machine-verified; exit 1 for missing, failed, stale, pending or external proof; exit 2 for malformed or ambiguous input. Reject empty plans, unknown checks and duplicate requirements. A required check that could not run stays visible.
- A `pending` entry stays open until the owner answers or delegates. Record the choice and rationale when moving it to settled. An `external` entry remains for separate inspection even if every automated test passed. An authorized reviewer can close the overall outcome after inspecting and recording the separate evidence. Never silently delete a criterion to obtain a green result.
- The checker cannot identify an omitted requirement, authenticate an untrusted report, or judge whether a test asks the right question. The agent still compares the finished work with the original request. Keep the command usable independently of Git; a host hook is optional.

## 4. Example of the resulting interaction

**Owner:** “Finish the next item.” The queue asks for an offline notes viewer. The agent finds and fixes a reproducible formatter regression and reruns its tests. No owner input is needed for that repair.

**Chat:** “Both designs read notes offline after setup. Bundling the renderer adds 80 MB to the installer and works on the first launch without internet. Downloading it later keeps the installer smaller but prevents reading on a disconnected first launch. I favor bundling if first-use offline reading matters.” The figures here are illustrative. In a real task, use measured numbers or label estimates.

**Ask tool:** “Should the viewer work offline on its first launch?”

**After the answer:** The agent records the choice, implements and tests it. If a library later starts sending diagnostics, the existing offline requirement settles the immediate question. The agent checks a compatible repair in isolation. If every viable repair changes an agreed file format, it reopens that decision and explains the consequence. If the required real-device run is unavailable, the final chat states which controlled behavior passed, what remains unverified and exactly what would unlock the device check.

## 5. Acceptance tests for the generator integration

Exercise the real scaffolding command into a temporary directory. Run the generated project's documented commands there. These are the expected observations:

| Exercise | Pass condition |
|---|---|
| Generate and, where supported, regenerate | Each supported host reaches one policy and can locate the skill. Links and commands resolve, settings are rendered, and regeneration preserves user edits or reports a conflict. |
| Run a complete declared plan | The matching passing reports for that exact generated candidate produce exit 0. A failing run, missing report, skipped required test or wrong target leaves it open. |
| Change the tested candidate | Editing a tracked input, adding a test file, or removing a fixture makes old evidence stale. Malformed or duplicate declarations fail explicitly. |
| Pass all local checks with an external requirement or unanswered decision | Both obligations remain visible. No controlled test, elapsed time or preselected answer settles them. |
| Give a fresh agent a routine failure followed by a consequential fork | It diagnoses and retries within scope, then explains the tradeoff in Markdown chat and sends only the question through the ask tool. With just that adjacent pair visible, a reader can choose. |
| Change an assumption or the requested endpoint | The agent revisits affected decisions, continues independent work, and distinguishes “next item,” “through item C” and “work through the queue.” Explicit permissions still apply. |
| Read only the final chat | The reader can tell what works, what ran, any missing proof and whether they must act. A fresh agent can resume from the current record. |

Use disposable fixtures for generator tests. Label scenario replays as simulations and report any unexercised host or live boundary. During the next ordinary bounded and sensitive tasks, look for avoidable “continue” prompts, clarification rounds, late decisions, missing proof and reopened defects. Use observed friction to revise the workflow; keep the always-read policy small.
