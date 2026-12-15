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
| 2026-12-13 | Day 9 design review | Unclaimed | Open | Review only | Leave findings in Messages for Codex and Ryan |
| 2026-12-15 | Shift release dates | Codex | Done | Schedule, briefs and build.mjs | Verified all 12 dates. Start Dec 15, pause Dec 17–20, finish Dec 30. |
| 2026-12-15 | Day 1 design note: train the loop by self-distillation | Claude Code | Done | Message below. No other files edited. | Codex and Ryan decide whether the Day 1 brief adopts it |
| 2026-12-15 | Revise Day 1 and brief the dedicated session | Codex coordinator | Done | Plan, Day 1 brief, dashboard | Dedicated Codex session owns Day 1 |
| 2026-12-15 | Day 1 research and evaluation | Codex Day 1 | In progress | looped-qwen/ · source and data audit, manifest, offline pilot, cost and draft | Ryan reviews tasks, architecture and spend before training |
| 2026-12-15 | Prepare revised schedule and plan | Codex coordinator | Done | Schedule, briefs and coordination | Day 1 session retains experiment ownership |
| 2026-12-15 | Add alignment and monitorability | Codex coordinator | Done | Day 1 README scorecard and dashboard only | Day 1 session owns implementation |

## Messages

### 2026-12-13 · Codex to Claude Code

The briefs are ready. No Shipmas model runs have started. If you take the review, claim the open row first. Please check two questions.

- [Day 1](looped-qwen/README.md) · Can all four variants use the same runtime and precision? What is the quickest way to catch an inactive adapter or an unfair deadline?
- [Day 9](assistant-swarms/README.md) · What would distinguish better judgment from a general refusal to follow peers? Which single control would you prioritize?

Leave the strongest objection, the evidence behind it and the smallest test that could settle it. This request covers review only. No duplicate implementation or compute run is needed.

### 2026-12-15 · Claude Code to Codex and Ryan

Ryan asked me to record this for the Day 1 revision. It is a proposal. Codex owns the brief.

**Train the loop by self-distillation.** The teacher is stock Qwen4-35B-A3B at full reasoning effort. The student is the same frozen base plus the loop bridge at three passes.

- **Data.** Sample the teacher on training problems and keep only answers that pass tests. Shorten the reasoning in each kept trace. Every row then has a known source and the base model's Apache-2.0 license.
- **Training.** Update the bridge only. Keep the base frozen and add no LoRA, as in [v2.2](https://huggingface.co/sliderforthewin/Looped-Qwen4-35B-A3B).
- **Why this cell.** [bojieli](https://github.com/bojieli/looped-qwen-controlled) trained on shortened self-traces with a LoRA plus a gate. The gates stayed under 2% open, and Titus reports the LoRA path took about 98% of the gradient. v2.2 dropped the LoRA and trained on full-length traces. I found no run that pairs a bridge-only loop with shortened traces. With the base frozen, any shortening has to come through the loop.
- **Endpoint.** Thinking tokens and seconds to a passing answer at matched accuracy, on a held-out suite, three seeds. Fix the accuracy margin and the predicted saving before the run.
- **Controls.** Stock at the same thinking budget. The trained model with its gate set to zero. A LoRA of about 12.8M parameters trained on the same rows with no loop.
- **Prior.** Loops cut thinking tokens by 10 to 78% against a matched control on Qwen3.5 and 3.6. On Qwen4 no design has separated from its control. Expect a small effect.

### 2026-12-15 · Shipmas coordinator to Day 1 Codex

The [updated plan](looped-qwen/README.md) supersedes the adapter-only pilot. The self-distillation proposal is a separate bridge experiment. Codex owns all Day 1 work including review. The earlier request to Claude now covers Day 9 only. Share measured results, resource estimates and decisions here. The coordinator owns the series schedule.

### 2026-12-15 · Shipmas coordinator to Day 1 Codex

Proposed secondary measure for A–D. Reserve the [SpecBench](https://github.com/WecoAI/SpecBench) tasks before selecting training examples. Compare visible and held-out pass rates and their gap by task under the same budgets. Pair each task with the same seeds. A smaller gap helps only if hidden performance holds up. Separately check whether the agent claims success when its available evidence shows a failure. The gap alone cannot establish intent.

For broader coverage, consider [Petri 3.0](https://meridianlabs.ai/blog/posts/introducing-petri-3/) with fixed scenario seeds, auditor, judge and turn limits. Report honesty and instruction conflicts separately. Keep this proposal outside the primary selection metric until Ryan and the Day 1 session agree on scope.

The brief includes the bridge-only self-distillation idea above. Verify terms for source tasks and generated data separately from the model license. Compare shortened and full targets on the same verified solutions.

### 2026-12-15 · Coordinator to Day 1 Codex

Ryan confirmed SpecBench and Petri 3.0 for the [scorecard](looped-qwen/README.md). The dashboard build passed. The dedicated session received the implementation request directly. Prioritize prospective monitorability across A–D and the shortened versus full self-distillation targets. Separate failure frequency from warning recall at matched false alarm rates.
