# How to build the best AI text detector in the world

[Shipmas](../README.md) · Day 2 · Wednesday, December 16 · Detector and essay

**Would my detector flag the essay where I describe picking up Claude’s writing habits?** In [Memetic Mindworms](https://theryanhartman.com/essays/memetic-mindworms), Ryan noticed his prose changing after weeks of reading model outputs. That gives this project a hard case. A person can write a sentence that sounds like a model.

## Decide what a positive means

For the main test, classify 200–500 word English passages by who wrote the first draft. Keep human edits of model drafts and model edits of human drafts in a separate challenge set. Record draft origin and edit history independently. With unknown provenance, including the published essay, show the score as an anecdote and leave it out of the accuracy estimate.

## Build the test before the detector

1. Start with the labeled training split of [RAID](https://huggingface.co/datasets/liamdugan/raid). Keep all variants of a source together using source IDs and duplicate checks. Match length and domain across labels. Reserve one domain, one generator family and their intersection. Hold out authors where IDs allow, and disclose missing IDs. Freeze a separate calibration sample.
2. Fit a length-only check, then a character n-gram logistic regression. Test the repeated-input idea below on those same passages. Keep headings and formatting consistent across labels. [Binoculars](https://arxiv.org/abs/2401.12070) gives a stronger comparator if two compatible models fit.
3. For each detector, choose the cutoff on calibration humans to target a 1% false alarm rate. Lock it. Rank by the **lowest recall across held-out groups** among detectors meeting the observed false alarm target. Report the actual human error counts and uncertainty for each group. If every detector misses the target, show that. Use source-level resampling for comparisons.
4. Separately break out edited pieces, unfamiliar models, and writers who learned English later when labels support it. [Liang et al.](https://arxiv.org/abs/2304.02819) give a reason to check that last group. Never infer a writer’s background from prose.

## Does reading it twice help?

[Cheng Lou’s post](https://x.com/_chenglou/status/2096849180589469844) points to a detail in [Pangram 4](https://www.pangram.com/research/model-card/pangram-4). It repeats each 512-token window and applies the tokenwise training loss to the second copy. Now even its first token can use information from the end of the passage.

Test one part of this idea with frozen Qwen3-1.7B-Base. Take equally long excerpts without padding. Compare **A**, **A A** and **B A**, where B is an unrelated passage of the same length and domain, sampled independently of A’s label. Keep B within the same split. For each condition, pool the hidden states over the first quarter of the final A and train the same kind of linear classifier to predict A’s draft origin. Fix the layer and pooling rule before scoring. Compare the whole passage as a secondary check.

The comparison with B A controls for position and extra context. A win over both controls would justify [Day 3’s intervention](../replications/README.md#day-3-induction-heads). Save the fitted classifiers, layer, token IDs, prefix assignments and a fresh source-disjoint set for that test. This small experiment cannot identify how Pangram’s trained system works internally.

If available, keep examples from a [writing specialist such as Prose](https://labs.slashy.com/prose) out of development. Score them separately. A writer can avoid stock phrases while still using a model. [Pangram’s research grant](https://www.pangram.com/supporting-research) could fund a later comparison. Its mixed-authorship labels answer a different question from draft origin. Compare first on untouched drafts and report edited cases separately.

## What can ship in a day

Ship a local scorer, frozen split IDs, a rerun command, and an essay built around one chart. Show misses beside false alarms per 1,000 human drafts, with denominators. At 1% prevalence, 80% recall and a 1% false positive rate, 10,000 drafts produce 80 true flags and 99 false flags. Label this arithmetic as an illustration.

If time runs short, release the baseline and error audit. Reserve a world ranking for an independent comparison under the same rules. A flag alone cannot establish misconduct.

Close with the threshold choice from [Exponential Tilt](https://theryanhartman.com/essays/exponential-tilt). What would you do with the 99 people you falsely flagged?
