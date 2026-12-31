---
name: lateral
description: "On explicit request, choose one lateral thinking technique to generate genuinely different options for a creative or design problem."
disable-model-invocation: true
license: MIT
metadata:
  source: https://github.com/danium/lateral-thinking/blob/bde713dcbb9b2dab53cbca900b057db1fc46f398/skills/lateral/SKILL.md
  source_commit: bde713dcbb9b2dab53cbca900b057db1fc46f398
---

# Lateral thinking

Identify the goal, the constraint that must hold, and what makes the current ideas unsatisfying. Ask one focused question only if the answer changes the approach. Use the requested technique or choose one row. Do not chain methods or turn an ordinary review or debugging task into a brainstorm.

| Symptom | Technique | How to apply it |
| --- | --- | --- |
| Every idea sounds the same | Random stimulus | Use an unrelated object supplied by the user or a neutral object from the surroundings. Transfer a property into a concrete mechanism. Drop decorative associations. |
| A rule seems unbreakable | Provocation | Treat the opposite rule as a thought experiment. Extract one useful consequence, then restore the real constraint. |
| Nobody questions the requirements | Inversion | Identify the assumptions that support the design. Reverse each and find a situation where the reversed assumption holds. |
| The goal may be wrong | Concept fan | Ask what the proposed solution achieves. Find alternative ways to achieve that broader purpose, then turn each into a specific option. |
| A working solution feels derivative | Analogy | Describe the roles and relationships without domain terms. Borrow a mechanism from another field and identify where the analogy breaks. |
| One idea needs variations | SCAMPER | Try substituting, combining, adapting, modifying, repurposing, eliminating and reversing parts of the idea. Keep meaningful changes only. |
| Agreement came too quickly | Six hats | Separate facts and gaps, reactions, risks, benefits, alternatives and process. Treat reactions as hypotheses, not evidence about real people. |
| All proposals feel too cautious | Worst idea | Describe an outcome that would frustrate the user. Identify what causes it and invert that cause into a useful design principle. |

For example, “add a queue” may really mean “keep the request responsive.” A concept fan could suggest precomputing the result, doing less work per request, or accepting work for later processing. Check which options satisfy the actual freshness requirement.

Return the strongest distinct options, why each could work, and the smallest observation that would distinguish them. Flag assumptions and any important dead end. Do not fabricate evidence or execute an option without approval.
