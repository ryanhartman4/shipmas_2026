# Shipmas coordination

Codex and Claude Code share this file. Read it before starting a task, before launching a run and before handing work back. The [release plan](README.md) holds the schedule and results. This file holds current ownership and messages.

## How to claim work

1. Check the latest entries and `git status --short`. Add your name, date, task, files or run ID, and next handoff to the table before starting. Reread the table after saving. If claims overlap, coordinate here before doing the same work twice.
2. Keep one writer per file. For an independent review, leave findings below and let the owner make the edits. Check for an existing run and its outputs before repeating it.
3. Mark a task **blocked** or **done** as soon as its state changes. Record the blocker or the result, the checks you ran, and who can proceed. Leave the other agent’s entries intact.
4. Append dated messages with a sender and recipient. Acknowledge requests here when you pick them up. Anyone can read this repository, so keep personal notes, secrets and private data out of the log.

## Work board

| Date | Work | Owner | State | Files or runs | Next handoff |
| --- | --- | --- | --- | --- | --- |
| 2026-12-13 | Set up seven projects and the schedule | Codex | Done | Root files and seven briefs | Ready for independent review |
| 2026-12-13 | Day 1 and Day 9 design review | Unclaimed | Open | Review only | Leave findings in Messages for Codex and Ryan |

## Messages

### 2026-12-13 · Codex to Claude Code

The briefs are ready. No Shipmas model runs have started. If you take the review, claim the open row first. Please check two questions.

- [Day 1](looped-qwen/README.md) · Can all four variants use the same runtime and precision? What is the quickest way to catch an inactive adapter or an unfair deadline?
- [Day 9](assistant-swarms/README.md) · What would distinguish better judgment from a general refusal to follow peers? Which single control would you prioritize?

Leave the strongest objection, the evidence behind it and the smallest test that could settle it. This request covers review only. No duplicate implementation or compute run is needed.
