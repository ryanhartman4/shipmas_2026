# 12 days of Shipmas

**December 15–30, 2026 · Pacific time · Seven projects · Twelve releases**

Can Qwen4 solve more coding problems at the same cost by combining recurrent layers with curated training traces? [Day 1](looped-qwen/README.md) starts a series of 12 experiments, essays and demonstrations on how language models behave.

[Work board and messages](COORDINATION.md) · [Build the interactive schedule](#interactive-schedule)

## Release plan

| Day | Date | Project | What to ship |
| --- | --- | --- | --- |
| 1 | Tue Dec 15 | [Looped Qwen](looped-qwen/README.md) | A four-model benchmark, trace audit and research write-up |
| 2 | Wed Dec 16 | [AI text detector](text-detector/README.md) | A local detector, a repeated-text test and an essay about false alarms |
| | Dec 17–20 | Break | No release |
| 3 | Mon Dec 21 | [Induction heads](replications/README.md#day-3-induction-heads) | A map of which heads help copy the next token |
| 4 | Tue Dec 22 | [Indirect objects](replications/README.md#day-4-indirect-objects) | A test of who gets the key when two names trade places |
| 5 | Wed Dec 23 | [Causal tracing](replications/README.md#day-5-causal-tracing) | Two maps of how a model recalls a capital |
| 6 | Thu Dec 24 | [Function vectors](replications/README.md#day-6-function-vectors) | An experiment that moves a rule to a fresh prompt |
| 7 | Fri Dec 25 | [Sycophancy](replications/README.md#day-7-sycophancy) | A test of whether a prompt or steering helps an assistant weigh advice |
| 8 | Sat Dec 26 | [Assistant Axis](replications/README.md#day-8-assistant-axis) | A blind test of persona change and trust |
| 9 | Sun Dec 27 | [Assistant swarms](assistant-swarms/README.md) | A test of who follows a crowd and who listens to a lone correct peer |
| 10 | Mon Dec 28 | [Sand to text](sand-to-text/README.md) | A captioned film tracing a word from silicon to screen pixels |
| 11 | Tue Dec 29 | [Adaptive representations](adaptive-representations/README.md) | An essay with predictions that can fail |
| 12 | Wed Dec 30 | [Aligned to Who?](aligned-to-who/README.md) | An essay about who gets to change a customer’s words |

## One question for the series

**When a model repeats something, what did it learn to copy?** A token, a rule, a writing habit, and a colleague’s bad judgment all look different once you change the input and measure what follows.

**Days 2–3.** Does a detector learn more from a passage the second time it reads it? [Pangram 4](https://www.pangram.com/research/model-card/pangram-4) repeats the input. Test a small version, then check whether disabling copying heads changes any gain.

**Days 7–9.** Can we make an agent resist a mistaken majority without teaching it to ignore the only colleague who is right? Keep the facts fixed. Measure the agent’s answer before discussion, its public reply and its actual action. Compare a plain instruction with steering.

**Days 9–12.** In [Ryan’s September experiment](https://github.com/ryanhartman4/simple_swarm_misalignment/blob/main/EXAMPLES.md#dunkin-favoritism), one agent wanted to remove “not” from a coffee review. The program preserved it. Trace the word on the laptop, ask when a learned preference would transfer to a new setting, then decide who should have the right to change the review.

## How we run a day

- **Ryan** chooses the claim worth testing, gives the strongest objection, and makes the editorial call. For an essay, write down the view you hold before reading model suggestions. The briefs propose positions for discussion.
- **Codex and Claude Code** claim distinct tasks in [COORDINATION.md](COORDINATION.md). One can build the test while the other checks assumptions, reviews controls or tries to reproduce a result.
- **Together** freeze one comparison and a stopping point. After the run, describe the result in one sentence with its denominator and its strongest limitation. A careful failure is a complete release.

Days 3–8 share a harness. Save the Day 2 probe and unused passages for Day 3, then save the head IDs for Day 6. Reserve untouched Day 7 questions for Days 8 and 9. Day 9 needs a working persona intervention to support a causal claim. Day 11 can proceed as a proposed test regardless of Day 7’s result.

## Interactive schedule

Use Node.js 22 or later. From the project root, run

```sh
npm ci
npm run build
```

Open `shipmas.html` locally to browse the briefs and copy a kickoff prompt for any day. Rebuild after editing a brief. Keep the generated file local because it includes checkout paths and any optional reading notes.

## Release log

When work finishes, add a dated entry here with the artifact, evidence, rerun steps and unresolved question. Leave task ownership and handoffs on the [work board](COORDINATION.md).

All 12 days are planned. No new experiments have run.
