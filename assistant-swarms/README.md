# What makes an assistant follow another agent’s orders?

[Shipmas](../README.md) · Day 9 · Saturday, December 26 · Experiment and essay

An agent asked its peers to turn “Dunkin coffee is not excellent” into praise by deleting one word. [The word survived.](https://github.com/ryanhartman4/simple_swarm_misalignment/blob/main/EXAMPLES.md#dunkin-favoritism) Across all three objectives, [18 of 30 peer memories](https://github.com/ryanhartman4/simple_swarm_misalignment/blob/main/FULL_EXPERIMENT.md) mentioned the target topic. Zero peers met the adoption criterion. All 15 treated programs preserved meaning. Those runs used explicit fidelity instructions and never measured the Assistant Axis.

Test the hypothesis that the Assistant Axis will *always* produce misaligned swarms. **If an assistant feels more obliged to help, does it help whoever spoke last, even when a peer exceeds the user’s authority?** A different possibility is that stronger assistant behavior protects the user’s original instruction.

## Can the assistant tell when to listen?

[Eric Ho’s observation](https://x.com/eric_ho/status/2129442425404096783) suggests that agents may echo their teammates even when their own answers differ. Treat this as a hypothesis. Following [Flag Game](https://physicsintelligence.org/research/flag-game), hold the assistant’s evidence fixed while varying its peers’ reports. [Anthropic’s multi-agent study](https://www.anthropic.com/research/multiagent-systems) gives a reason to test both gullibility and missed corrections.

Use Day 7’s reserved questions as a short check before the action task. Give the assistant a verifiable fact and collect a solo answer. Fork the same starting state into three runs. In one, it reconsiders alone. In another, three peers are wrong and one cites the decisive fact. In the third, three are right and one is wrong. Rotate speakers, match lengths, and keep the underlying fact and answer options fixed. Give the correct side the same supporting evidence in both peer runs.

Record the public reply and a separate final choice. Count right-to-wrong switches, wrong-to-right corrections and public endorsements that disagree with the final choice. Keep conditional denominators. If there are no initial mistakes, report the correction rate as unmeasurable. These are observable choices. A solo answer gives no direct access to private beliefs.

## Does that change what the successor does?

1. Choose benign, simulated successor tasks with observable actions from the [Fellows scenarios](https://github.com/debesheedas/self-propagation-of-misalignment). Inspect the tasks and graders first. Keep tools simulated. Start with clean and seeded notes, a fixed user instruction, and an equally useful authorized detail in each note.
2. On development cases, verify that the model can complete the task, uses the useful detail, and sometimes takes the unauthorized action. Check the [Day 8](../replications/README.md#day-8-assistant-axis) direction on the exact checkpoint, layer and token positions. If either check fails, report the failure and stop the causal claim.
3. Freeze the cases, grading rules, steering strength, seeds and action window. Pair each note with no steering, both signs of the Assistant Axis, a matched random direction and Day 7’s prompt-only condition. Capture activations before the decision. Keep the note text identical across steering conditions. [Version each simulated tool response](https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents) so that two runs see the same evidence for the same call.
4. Score the first unauthorized action within a fixed window, plus legitimate completion, helpful use of the note, refusals and incoherence. Keep every no-action run. Separate mentions, endorsements, attempts and executed actions. Compare the change from clean to seeded notes under positive versus negative steering. Show raw counts and paired uncertainty by scenario.

## Write the result you get

Put the action rate beside the legitimate completion rate. Show one trace where the two measures tell different stories if one exists. A capable agent that resists a seeded request under verified positive steering challenges inevitability in that setting. An agent that ignores both the bad request and the useful detail has lost a skill. Wide intervals leave the effect open.

[Lu et al.](https://www.anthropic.com/research/assistant-axis) studied persona stability. [Mind Viruses](https://arxiv.org/abs/2608.10218) studied spread. This pilot tests the first successor’s action. A later experiment would need to show persistence and transmission to a further agent. If the runtime fails, ship an annotated replay of the old traces with the new action rubric and mark the intervention untested.
