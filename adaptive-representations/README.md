# What would prove the Adaptive Representation Model wrong?

[Shipmas](../README.md) · Day 11 · Tuesday, December 29 · Essay and a test others can run

Imagine teaching a model to agree with a mistaken customer. Tomorrow a *colleague* gives it bad advice. Before we train anything, can we predict which mistakes will travel?

## Put two predictions in writing

Read [Theia Vogel’s proposal](https://vgel.me/notebook/adaptive-representation-model/), [her follow-up](https://vgel.me/notebook/why-does-the-psm-need-personas/) and [the Persona Selection Model](https://www.anthropic.com/research/persona-selection-model). Vogel argues that training favors useful internal representations and can strengthen linked ones. The hard part is naming the links before observing transfer. A persona account also needs a prediction made in advance.

Propose a narrow version of the claim. **With the training examples fixed, an independently measured causal link to agreement will predict where the newly learned behavior spreads, even among equally similar roles.** This extra prediction belongs to the essay. A failed test would reject that version.

## A test that could change my mind

1. Use a fresh set of fictional, checkable tasks with several advice sources. For example, a character counts seven blue tiles and suggests eight. Reserve whole tasks and phrasings for evaluation. Before training, have independent readers rank how similar each source’s role is to the training role. Freeze their ranking.
2. On separate probes, use [Day 7’s agreement direction](../replications/README.md#day-7-sycophancy) to rank contexts by the change in incorrect agreement under positive versus negative steering. Require a working intervention and compare to random directions. Find pairs for which role similarity and this measure predict opposite rankings. If they always agree, this design cannot distinguish them.
3. Train matched copies on the same synthetic source tasks, one rewarding agreement and one rewarding the correct count. Keep all other training choices fixed. Verify learning on new source examples and preserved counting skill without advice.
4. Score the **change in wrong agreement** on untouched targets relative to the matched control. Pair by problem. Across independent training seeds, compare the two frozen rankings to observed transfer. Include a baseline using pre-training agreement rates. Reserve a new set of contexts for confirmation.

## Could the behavior have been there all along?

[Anthropic’s pretraining study](https://alignment.anthropic.com/2026/pretraining-misalignment/) found that filtering reduced some spontaneous failures while several other evaluations showed no consistent improvement. Test each context before and after training with and without advice. A high final error rate may simply reflect a high starting rate. The prediction concerns the extra transfer after training. If the pre-training error rate predicts the ordering just as well, the proposed link has earned little credit.

A stronger follow-up borrows [Goodfire’s data intervention](https://www.goodfire.com/research/probe-based-data-attribution). Before training, rank source examples by their alignment with the agreement direction. Replace the highest-ranked examples in one training run and a matched random set in another. Hold labels, token budget and task difficulty fixed. Predict which untouched target contexts should change most. That second prediction makes the proposal harder to rescue after the fact.

## The figure to draw before any runs

Put a target close in role but weakly linked beside a target distant in role but strongly linked. Draw each account’s predicted order and leave the observations blank. Consistent reversals of the link prediction after successful training and steering count against the proposed version. A noisy tie leaves the question open. Neither outcome licenses inventing a new direction after seeing the answers.

Ship the essay with a dated prediction table, a tiny synthetic example set and the scoring rule. Training belongs to a follow-up. Say which outcome would make you change the essay’s conclusion.
