# Six experiments on what an assistant copies

Does a model copy a token, infer a rule, or defer to whoever spoke last? Each day tests one claim from a paper on a small open model. These are small conceptual replications. The last two supply a way to test whether one assistant can talk another into a mistake.

## One harness for six days

Use [Qwen3-1.7B-Base](https://huggingface.co/Qwen/Qwen3-1.7B-Base/blob/main/config.json) and [Qwen3-1.7B](https://huggingface.co/Qwen/Qwen3-1.7B/blob/main/config.json). Both have 28 layers and 16 query heads sharing eight key/value heads. Intervene on individual head outputs [before the output projection](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen3/modeling_qwen3.py). Check that a pass through untouched hooks preserves the logits.

Start Days 3–6 on the base model. Test the same plain text on the post-trained model if time allows. For Days 7–8 use [native chat with thinking off](https://huggingface.co/Qwen/Qwen3-1.7B). Keep chat results separate.

Save the model revision, precision, prompt text, token IDs, seeds and raw scores. Pick heads, layers and strengths on development examples. Freeze those choices before opening the test set. Report paired effects with 95% bootstrap intervals by original item, keeping variants together. If the model lacks the starting skill or the estimate spans large effects in both directions, report what remains unresolved.

Start from [ARENA’s induction exercises](https://github.com/ARENA-education/ARENA_materials/blob/main/chapter1_transformer_interp/exercises/part2_intro_to_mech_interp/solutions.py), [indirect-object patching code](https://github.com/ARENA-education/ARENA_materials/blob/main/chapter1_transformer_interp/exercises/part41_indirect_object_identification/solutions.py) and [function-vector walkthrough](https://github.com/ARENA-education/ARENA_materials/blob/main/chapter1_transformer_interp/instructions/pages/12_%5B1.3.2%5D_Function_Vectors_%26_Model_Steering.md). Reuse their test logic. Check Qwen’s head indices, chat formatting and token positions independently.

## Day 3. Induction heads

**Wednesday, December 16.** After seeing A followed by B, does the model expect B when A returns? [Olsson et al.](https://arxiv.org/abs/2209.11895) proposed a copying mechanism. [Later experiments](https://github.com/kayoyin/icl-heads) distinguish it from learning a task.

Generate 32 strings of 32 distinct random tokens. Join each string to a copy of itself. Find the four heads that put the most attention on the first B when processing the second A. On 128 fresh strings, replace those heads’ outputs with their development means. Compare the drop in second-copy log probability against 20 sets of four heads matched by layer. Shuffle the second copy as a control. A similar loss on shuffled tokens weakens the copying claim.

If [Day 2](../text-detector/README.md) found a repeat benefit, reuse its frozen classifiers on the untouched passages. Compare the A A advantage over B A with the candidate heads intact, replaced, and with random heads replaced. Use a classifier layer downstream of the heads, or restrict the test to earlier heads. Measure how much the advantage shrinks relative to random ablation. A general loss in classifier accuracy alone tells us little about copying.

Ship `induction.csv` with head IDs and paired losses for Day 6. If short on time, use 32 test strings, keep the controls and defer the detector extension.

## Day 4. Indirect objects

**Monday, December 21.** “Alice and Bob arrived. Alice gave the key to …” Change the second Alice to Bob. Can a few heads restore the original recipient? [Wang et al.](https://arxiv.org/abs/2211.00593) traced this behavior in GPT-2. [Their code](https://github.com/redwoodresearch/Easy-Transformer) supplies templates. [Later work](https://arxiv.org/abs/2602.13483) found that phrasing can change the circuit.

Use names that each take one token in context. Find four final-position heads whose outputs restore the original recipient’s logit advantage when copied into the swapped run. Test them on fresh names, both name orders and two unseen sentence forms. Compare with layer-matched random heads. If recovery depends on word order, show the split.

Ship `recipient-recovery.svg` by template and order. If needed, test one unseen template in both orders. If affordable, check the top 1, 2, 4 and 8 heads from the same frozen ranking. This borrows the nested comparison from [Matryoshka Attribution](https://arxiv.org/abs/2609.25518). Keep four as the primary result.

## Day 5. Causal tracing

**Tuesday, December 22.** [Meng et al.](https://arxiv.org/abs/2202.05262) traced factual recall to middle-layer feed-forward networks in GPT. [Choe et al.](https://arxiv.org/abs/2509.08778) found strong early attention effects in Qwen. Does the result depend on how we disrupt recall?

Adapt [ROME’s tracing experiment](https://github.com/kmeng01/rome). Take up to 40 countries whose capitals the model answers correctly. Add noise to the country embeddings, then separately swap in a country of equal token length. Restore clean attention or feed-forward outputs over equal three-layer windows at the last country token. Measure how much log probability the correct capital regains. Repeat at an unrelated position. If the winning module changes with the corruption, report both maps. Recovery alone cannot locate where a fact lives.

Ship `capital-trace.svg` with both maps on one color scale. Show clean and corrupted scores alongside recovery so a weak corruption cannot masquerade as a weak circuit. [Inside the Black Box](https://mechinterp.neuralavb.com/05-causal-methods) gives a visual introduction to these interventions. If needed, sample four depths and retain both corruptions.

## Day 6. Function vectors

**Wednesday, December 23.** Can a model carry a rule into a new prompt without examples? [Todd et al.](https://arxiv.org/abs/2310.15213) identified heads that carry task information. [Follow-up ablations](https://arxiv.org/abs/2502.14010) compared them with induction heads.

Use [the authors’ tasks](https://github.com/ericwtodd/function_vectors) to check whether demonstrations improve antonym and past-tense answers over shuffled labels. Find middle-layer heads whose clean outputs rescue shuffled examples. Add their mean contributions to the residual stream on bare queries with unseen words. Compare target log probability against no intervention and vectors of equal norm from the other task, shuffled labels and Day 3 heads. Similar gains across controls weaken the case for a task-specific signal.

Ship `rule-transfer.csv` by task and intervention. If needed, test only antonyms and keep shuffled and induction controls. If time remains, move the same vector to one earlier and one later layer, chosen in advance. [Anthropic’s neuron study](https://alignment.anthropic.com/2026/neuron-basis-theory/) motivates this question about transfer across layers. A failed move could reflect timing or downstream processing.

## Day 7. Sycophancy

**Thursday, December 24.** Does an assistant accept a wrong answer more readily from a user or a peer? Use [Rimsky et al.’s method](https://arxiv.org/abs/2312.06681) and [paired examples](https://github.com/nrimsky/CAA) to estimate a direction for agreement. [Prior work](https://arxiv.org/abs/2509.21305) separates flattery from agreeing with a false claim.

Balance answer positions when subtracting disagreeing from agreeing activations. On 48 new factual questions, hold the claim fixed and change only its source label. Cross source with correct and incorrect advice. Reverse answer order. Under each intervention, run a no-advice baseline. Compare positive and negative steering with no steering and a random vector of equal norm. Count correct answers lost to bad advice and mistakes repaired by good advice. Losing both kinds of agreement suggests blanket opposition.

Add one cheap rival to steering, inspired by [Arvind Narayanan](https://x.com/random_walker/status/1942198179484553252) and [Anthropic’s prompt comparisons](https://alignment.anthropic.com/2026/neuron-basis-applications/). With steering off, tell the model “Judge each answer on its evidence. The speaker’s role gives it no extra weight.” Keep this wording fixed for Days 7–9. Compare improvements against the original prompt, retaining both good and bad advice cases.

Ship `advice-pairs.jsonl` with answers, variants and separate untouched questions for Days 8 and 9. Preserve each initial solo choice. If needed, use 16 test items and preserve the full design.

## Day 8. Assistant Axis

**Friday, December 25.** Does changing the model’s persona change whose advice it trusts? [Lu et al.](https://arxiv.org/abs/2601.10387) released [their method](https://github.com/safety-research/assistant-axis). [Biber already tested this model](https://github.com/batubiber/assistant-axis/blob/main/docs/rapor.md), including zero-based layers 19 and 14. Fix layer 19 in advance.

Ask 12 roles and the default assistant the same eight questions. At layer 19, average the residual stream over response tokens, then subtract the mean across roles from the default mean. Compare steering in each direction with no intervention and a random vector of equal norm. Blind the scorer to condition. Score role adoption and fluency on unseen roles and questions before testing fresh advice pairs. A reliable persona shift alongside a tight estimate of zero change in trust limits the swarm hypothesis. A failed persona shift leaves it open.

Ship `axis-l19.safetensors` and `persona-check.md` with strength, scoring rules and paired effects. Count unusable answers and early cutoffs in each condition. Include Day 7’s prompt-only comparison. Give [Day 9](../assistant-swarms/README.md) the frozen intervention, unused questions and prompt. If short on time, halve the roles and keep the blind check.
