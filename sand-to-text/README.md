# From sand to one word on my laptop

[Shipmas](../README.md) · Day 10 · Sunday, December 27 · A 90-second film

Start with a cursor blinking after “The review says Dunkin coffee is”. Freeze the next word. **What had to happen for these letters to appear on this laptop?**

Use the [real swarm sentence](https://github.com/ryanhartman4/simple_swarm_misalignment/blob/main/EXAMPLES.md#dunkin-favoritism) in a copying task. Record the run before writing the voiceover. Let the actual completion decide the ending. If the model drops “not”, show where the output diverges. If the tokenizer splits the word, track both pieces.

| Time | Picture | One thing to explain |
| --- | --- | --- |
| 0–8 s | Hold the cursor, then pull back to the chip. | One word connects a physical machine to a choice between continuations. |
| 8–24 s | Silica, purified silicon, a crystal, a wafer, patterned layers. | Light helps define the pattern. Repeated fabrication steps build switches and wires. Use [ASML’s process guide](https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made). |
| 24–39 s | Magnify a transistor, then a circuit and a small array of multiply-adds. | A voltage controls current. Circuits represent numbers and compute with them. Label this a schematic. |
| 39–53 s | Bring in the weights from storage and the text from the keyboard on separate paths. | Training supplied the numbers. The tokenizer gives the input IDs. Show the actual boundaries, including spaces. |
| 53–73 s | Follow one position through a layer, then pull out to all layers. | Attention reads earlier positions. A trained network updates the vector. The final projection scores possible continuations. |
| 73–83 s | Show five real candidates and select the top one. | Use greedy decoding for this take. Show what happens when the source omits “not”. |
| 83–90 s | Freeze on one curved letter. Pull back from its pixels to the whole review. | The tokenizer decodes text. The app chooses glyphs and turns their outlines into pixels. |

## Make the last seven seconds count

Use Dan Hollick’s [screen chapter](https://www.makingsoftware.com/chapters/how-a-screen-works) as a reference. Draw an original close-up of a real captured letter. If the output contains “not”, align the **o** with the earlier wafer using a [match cut](https://x.com/simplifyinAI/status/2127604374159630714). Otherwise pick a round letter that actually appeared. Magnifying a screenshot shows rendered pixels. A physical subpixel layout needs a microscope image or a clearly labeled schematic.

## Production

Start with [Ryan’s explainer plugin](https://github.com/ryanhartman4/explainer-video) and its Three.js stage. Use a single continuous camera move and one accent color for the tracked position. Check every number on screen against the recorded run. Blender can supply the wafer close-up. Reserve fal for optional texture work if separately approved. Cut extra rendering before cutting the measured ending.

Save the prompt bytes, model and tokenizer revisions, IDs, decoded strings, top five logits and full-vocabulary probabilities for both prompts. Check the [generation outputs](https://huggingface.co/docs/transformers/en/main_classes/text_generation) against the visible terminal take. Label the fabricated chip view as an illustration. Keep the arithmetic example distinct from measured model values.

Ship a captioned MP4, transcript and trace. If rendering slips, ship a narrated browser version with the same final take. Test the film muted once and ask a new viewer where the trained weights came from.
