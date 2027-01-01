# Response Review Lab

Which answer should a reader trust when both sound convincing? This offline exercise pairs two short responses with a prompt. Pick one, explain the decision and compare your reasoning with a worked review.

**Try it** · Download [index.html](index.html) using GitHub’s **Download raw file** button, then open the saved file in a modern browser. No account, build step or API key is needed.

## A worked decision

> A lab’s pass rate rose from 60% to 75%. Give both the percentage-point change and the relative percentage increase in one sentence.

| Response | What the reviewer should check |
| --- | --- |
| A · The pass rate went up by 15 percentage points, a 15% relative increase. | Correct subtraction, wrong denominator for relative change. |
| B · The pass rate rose by 15 percentage points, a 25% relative increase. | Correct on both measures. The relative increase is 15 ÷ 60 = 0.25. |

**Decision — B.** Both responses follow the one-sentence instruction. The error in A changes the answer, so accuracy decides the preference.

## Review method

1. Identify every explicit constraint and any limits on what the source supports.
2. Check each claim, calculation, unit or translation against the prompt.
3. Choose A or B if it is clearly stronger. Use **Both work** for equally acceptable answers and **Neither works** when both need correction.
4. Cite a specific phrase or figure and explain how it affects the reader. Select **Check review** to see the reference decision, rationale and suggested answer.

The six cases cover percentages, incomplete evidence, formatting, motion, causal claims and Kiswahili translation. The match count compares choices only. A person should still review the written reasoning. These few examples cannot measure professional competence.

## Take your notes with you

**Export reviews** downloads the checked decisions as JSON. Editing a decision or its note removes it from the export until you check it again. Changing cases preserves drafts. Reloading clears all entries.

```json
[
  {
    "id": "percent",
    "category": "Numerical reasoning",
    "choice": "B",
    "rationale": "A uses the point change as a relative percentage. B uses the original 60% as the base.",
    "reference": "B",
    "matches": true
  }
]
```

## Tests and extensions

Run `node --test review.test.cjs` with Node.js 20 or later. The tests simulate controls and the JSON download to check completeness, validation, navigation and edits. They do not test visual layout.

To add a case, append an object to `cases` in [index.html](index.html). Give it a unique ID, both responses, a reference choice, a reason and a corrected answer. Update the case count in the footer and tests.

This AI-assisted practice project uses original fictional examples. It contains no employer assessment material or client data.
