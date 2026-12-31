---
name: premortem
description: "On explicit request, stress-test a proposed decision, rollout, or migration by imagining failure and identifying early warnings and preventive actions."
disable-model-invocation: true
license: MIT
metadata:
  source: https://github.com/human-avatar/skills-for-humanity/blob/a30df8b67698ccb03ef5e35d68c2eddc5321ad3f/skills/s4h-decision-premortem-analysis/SKILL.md
  source_commit: a30df8b67698ccb03ef5e35d68c2eddc5321ad3f
---

# Decision premortem

Use before committing to a plan. For an incident that has already happened, investigate actual evidence instead.

1. State the decision, intended outcome and success criterion. Use the known time horizon. If a missing fact changes what failure means, ask one focused question rather than inventing a target.
2. Assume the plan failed. Work backward from a concrete symptom. Consider execution failures, invalid assumptions and external changes. Include a case where delivery went as planned but the intended outcome did not follow.
3. Separate what the evidence establishes from hypothetical causes. Rank plausible failures by impact, likelihood and how late they would become visible. Use qualitative judgments when data is missing. Do not invent probabilities.
4. Return the three most consequential risks, or fewer if the evidence supports fewer. For each, give the cause, earliest observable warning, and one specific action before commitment. Identify any irreversible step and the condition for pausing or rolling back.

Example: a migration copies all records but misses writes during cutover. A mismatch in recent record versions is an early warning. Compare versions through the cutover boundary before retiring the old store.

Close with the assumption most worth testing and what result would change the recommendation. This is a planning exercise, not authorization to query live systems, change a plan or assign work.
