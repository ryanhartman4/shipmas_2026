# Can looped Qwen fix more bugs before the clock runs out?

[12 days of Shipmas](../README.md) · Day 1 · Monday, December 14, 2026

Give the same bug to four versions of Qwen. Can the Fable coding fine-tune plus two extra passes through the middle layers beat both changes on their own? Could a faster model spend the same time trying again and win?

## What we know

[Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) has a 35B backbone, 3B active parameters per token and a separate 20B n-gram embedding table. The [Fable 5 coding release](https://huggingface.co/banyohavlusu23/Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF) reports training on 400 coding and debugging traces. Its [files](https://huggingface.co/banyohavlusu23/Qwen4-35B-A3B-Fable-5-Coding-Distilled-GGUF/tree/main) include a rank-32 adapter, `adapter_bf16.safetensors`.

[Titus’s December 4 post](https://x.com/jasontitus/status/2129020596189274305) reported a gain of 18.3 percentage points on 60 coding problems. [He revisited that result](https://blog.tiltastech.com/projects/looped-qwen4-controlled-reanalysis/) after [independent reruns](https://github.com/bojieli/looped-qwen-controlled). Sampling and a strict cutoff hurt the original baseline. The [revised v2.2 loop](https://huggingface.co/sliderforthewin/Looped-Qwen4-35B-A3B) runs layers 12–27 three times. Its controlled LiveCodeBench v6 scores were 66.67% versus 65.00%. On HumanEvalFix, the models tied while looping used 45.8% fewer thinking tokens on average. Extra passes cost time per token.

## First 90 minutes

Check available memory, disk, weights and runtime support. Pin the model and adapter revisions. Use one loop-capable runtime for all four variants. Build matching stock and Fable packs from the same base, applying the Fable update before quantization. Keep the embedding table and precision fixed. The two adapters still need a joint test.

On three throwaway prompts, verify that one pass with the loop loaded reproduces each parent’s greedy output. Check that the Fable update changes logits and that the three-pass trace visits each middle layer three times with separate cache state. Stop at 90 minutes if any check fails. Document the failure and use the independent researchers’ public outputs to plot how cutoffs affect earlier results. Leave the Fable question open.

## Freeze the test before scoring

Write 24 small Python repairs across four families of bugs. Give each a failing example and hidden tests. Confirm the original fails and a reference patch passes. Keep the three setup prompts out of the pilot. Disable [LoopCD](https://arxiv.org/abs/2610.02185) and [LoopD](https://arxiv.org/abs/2612.03418) in all four arms. The former changes token selection. The latter adds a trained drafter.

| Weights | One pass | Three passes |
| --- | --- | --- |
| Stock | A | B |
| Fable | C | D |

Use the same prompts, effort, sampling settings and paired seeds. Rotate run order. Set one deadline from setup timings. Start each clock with a warm model at prompt receipt. Allow every variant one retry after a visible test failure if time remains. Charge for tests and retry. Lock in the last complete patch before running hidden tests. Score the first attempt separately. Count missing patches as failures.

## What ships

Save the task manifest, pinned settings, patches, timings, token counts and test outcomes. Record each stop reason and when each patch passed visible tests. Plot repairs by deadline alongside first-try solves and timeouts. On a small prespecified subset, allow a second, longer deadline for every arm. If the lead disappears, label it a deadline-specific win. Show paired wins and losses, plus a 95% bootstrap interval over tasks for the extra loop benefit `(D − C) − (B − A)`.

If D trails either single change, show the regressions. If the interval spans zero, the interaction remains uncertain. A pilot win earns a larger, untouched test against current public loops, including [halofx](https://huggingface.co/halofx/Qwen4-35B-A3B-Looping-Adapter), across several seeds and time budgets. Limit any “best” claim to the tested models, task set and hardware.
