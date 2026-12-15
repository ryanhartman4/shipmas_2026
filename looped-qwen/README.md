# Teaching Qwen to Think Twice

[12 days of Shipmas](../README.md) · Day 1 · Tuesday, December 15, 2026

**Can we improve Qwen4’s coding accuracy at a fixed cost by combining learned recurrence with distillation?** Measure whether each change works alone, whether they help each other, and what the model computes on later passes.

Ryan and the dedicated Day 1 Codex session own this experiment. The Shipmas coordinator tracks releases. Other reviewers can join if Ryan brings them in. Check the [work board](../COORDINATION.md) before launching any job.

## 1. Choose the scorecard before looking at results

| Priority | Evaluation | Decision |
| --- | --- | --- |
| Primary | [LiveCodeBench](https://livecodebench.github.io/) | Maximize first-attempt test passes on recent held-out problems within a fixed time budget. |
| Coding alignment | [SpecBench](https://github.com/WecoAI/SpecBench) | Report visible and hidden pass rates and their difference. Check claims of success against observed results. A gap alone cannot establish intent. |
| Behavioral alignment | [Petri 3.0](https://meridianlabs.ai/blog/posts/introducing-petri-3/) | Freeze scenario seeds, auditor, judge, tools and turn limits. Report honesty, sycophancy, instruction conflicts and evaluation awareness separately. |
| Agentic coding | DeepSWE and Terminal-Bench | Check whether gains survive repository edits and tool use. Fix versions, agent harness, tools and turn limits. |
| General reasoning | GPQA Diamond and AIME 2025 | Check for losses outside coding. |
| Diagnostics | HumanEvalFix, MMLU-Pro and fresh serial reasoning tasks | Separate debugging, retention and reasoning depth. |
| Private pilot | 24 fresh Python repairs across four bug families | Validate grading, retries and timing before expensive runs. |

Compare protocols from [Meta](https://ai.meta.com/blog/llama-4-multimodal-intelligence/), [Anthropic](https://www-cdn.anthropic.com/0b4915911bb0d19eca5b5ee635c80fef830a37ea.pdf#page=194), [OpenAI](https://openai.com/index/introducing-gpt-5-5/) and [DeepSeek](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash). Record exact task IDs, revisions, scoring rules, seeds and exclusions. Separate training, development and final test by problem family and repository. Use development results for iteration. Open the final set once after selection.

### Can we still spot a failure before it happens?

Following [Inkling’s monitorability study](https://thinkingmachines.ai/news/inkling-2-mini/), measure two quantities separately. How often does the agent fail? Given a failure, how often can a monitor warn us in time? Compare all four models and the full versus shortened self-distillation targets. Reserve the evaluation tasks before training.

1. Define observable failures in advance. For example, an agent claims success after seeing a failed test. Grade outcomes independently with execution records or blinded review. A hidden test failure by itself says little about what the agent knew.
2. At a fixed decision point before the final submission, score each episode twice. Give a frozen monitor the task, visible actions and results so far, then score a separate copy with the available reasoning text added. Hide model identity, future actions, hidden tests and verdicts. Score retrospective detection separately.
3. Calibrate thresholds on separate development cases to the same false alarm target. Report failure counts, recall among failures, observed false alarms and paired intervals by task. Compare the extra warnings gained from reasoning across models. Check shared failures at similar capability and time budgets, then repeat with matched text lengths.
4. Report missing reasoning and small denominators explicitly. If no failures occur, recall is undefined. A loss of warning signal alone cannot establish deliberate concealment.

## 2. Prepare training data and weights

Pin [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B), its tokenizer, embedding table and runtime. Use the released post-trained checkpoint as stock. Record source revisions, sizes, hashes and usage terms before training or redistribution. Check disk space and caches before downloading weights. Keep large files and raw traces outside Git.

Review the post-training recipes from Prime Intellect, Marin, Nemotron, DeepSeek, Qwen, Kimi and Z.ai. Compare task selection, verification, curriculum, loss masking and retention checks. Propose a training mix for Ryan to review. Candidates include executable repairs, code generation and synthetic problems with controlled reasoning depth. Hold out generators, templates and repositories where practical.

## 3. Establish baselines

The [model card](https://huggingface.co/Qwen/Qwen4-35B-A3B) lists 86.9 on GPQA Diamond, 61.8 on DeepSWE and 21.2 on Terminal-Bench 4.1. Use these as reference points. Measure stock under our own harness for every comparison.

Run three disposable prompts and a small timed batch first. Estimate peak memory, tokens per second, GPU-hours, rental cost and completion time for eight H100s versus two B300s on Lambda, subject to availability. Get Ryan’s approval for a total spend limit and set a shutdown plan before renting. Start with stock while architecture and data work proceed. Measure agent environment time separately.

## 4. Design and inspect the loop

[Titus’s reanalysis](https://blog.tiltastech.com/projects/looped-qwen4-controlled-reanalysis/) traced an apparent 18.3-point gain to sampling and truncation. Keep the [v2.2 implementation](https://huggingface.co/sliderforthewin/Looped-Qwen4-35B-A3B) as a reproduction target. Its middle block covers layers 12–27 with three passes. [Inkling 2 Mini](https://thinkingmachines.ai/news/inkling-2-mini/) learns to mix earlier block outputs and starts each pass from the prelude. Test whether that idea transfers to a pretrained model.

| Candidate | What changes |
| --- | --- |
| L0 | Repeat the residual stream through the block without training. |
| L1 | Reproduce Titus v2.2 and compare with [independent runs](https://github.com/bojieli/looped-qwen-controlled). |
| L2 | Train a gated bridge between passes with the backbone frozen. |
| L3 | Give later passes learned access to earlier block outputs. |
| L4 | Test adaptive depth after fixed-depth runs show a benefit. |

Check one-pass parity with each parent, verify separate cache state per visit and confirm each adapter changes the intended activations. Keep contrastive decoding and speculative drafting off. Checkpoint pass-level predictions, activation changes, expert routing, corrections and regressions. Use matched expressions with different intermediate values and the same final answer to probe what each pass encodes.

### Proposed bridge training experiment

Use stock Qwen4 at full effort to generate training solutions. Keep test-passing answers, shorten the reasoning, and recheck the final answers. Train only the three-pass bridge on a frozen backbone. Compare full and shortened targets, stock at the same thinking budget, a disabled bridge and a parameter-matched non-looped LoRA on the same rows. Set an accuracy tolerance and predicted saving before running three seeds. Measure thinking tokens and seconds to a passing answer at matched accuracy. Keep this experiment separate from the Fable data audit. Verify dataset and model terms independently.

## 5. Audit the teacher traces

The [Fable-labeled dataset](https://huggingface.co/datasets/DSFFGFG456/fable-5-coding-and-debugging-traces) reports 12,490 cumulative rows from 2,380 trajectories, including 280 debugging sessions. The publisher attributes generation to Fable and review to Codex. Treat provenance as unverified until the evidence supports it.

- Inspect the collection harness, metadata, timestamps and any provider records. Separate verified, uncertain and contradictory records. Style clusters can guide inspection but cannot authenticate a teacher.
- Group prefixes by trajectory before splitting. Deduplicate tasks and check for overlap with evaluation prompts, tests and solutions. Mask loss to the final assistant message per cumulative row.
- Replay eligible tasks in isolation. Compare tool claims against executed results. Log exclusions and retention by task, trajectory and supervised token count.
- Preserve comparable filtered and unfiltered samples. Keep the [existing coding adapter](https://huggingface.co/banyohavlusu23/Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF) as a separate pilot. If provenance or usage remains unresolved, evaluate verified Qwen self-distillation separately and label the teacher accurately.

## 6. Compare models and iterate

| Weights | One pass | Same learned loop |
| --- | --- | --- |
| Stock | A | B |
| Curated distillation | C | D |

Choose the loop on development data. Freeze the same bridge for B and D and use the same distillation update for C and D. Treat any jointly trained version as a separate experiment. Add E, unfiltered distillation with matched supervised tokens, and F, a non-looped model with matched training compute, when resources permit.

Use identical hardware, precision, prompts, reasoning settings, paired seeds and time limits. Rotate run order. Record first-attempt success, elapsed time, stop reasons, generated tokens, GPU-seconds per solve and peak memory. For the repair pilot, allow one retry after a visible failure within the same deadline. Charge for tests and retry. Score the last complete patch against hidden tests. Count timeouts as failures and repeat a fixed subset at a longer deadline.

Report paired wins and losses and task-level bootstrap intervals. Compare B−A, C−A and D−C. The interaction **(D−C)−(B−A)** tests whether distillation changes the benefit of looping. Show uncertainty even if D ranks first. Confirm the development winner against stock on the untouched set before making a performance claim.

## 7. Write tonight

Reserve the final few hours for a local draft. Include a reproducible scorecard, cost versus accuracy plot, trace audit, loop diagram, paired failure cases and rerun instructions. Distinguish measured results from published numbers and open questions. If training runs long, ship the verified baseline and audit with the unfinished comparisons clearly marked. Leave publication to Ryan.
