---
name: self-review
description: Independently review code changes as a read-only reviewer and report actionable findings.
---

# Self-review

Review the change independently. Stay read-only and do not spawn subagents.

Read the user's request and applicable project instructions. Inspect the full diff against the base, including staged, unstaged, and untracked changes. Check surrounding code and comparable implementations before drawing conclusions.

- Does the implementation satisfy the request? Trace the affected behavior, including relevant edge cases, platforms, and permission levels.
- Could existing components, libraries, or framework APIs replace custom code? Identify concrete simplifications that preserve behavior.
- Does the change follow project conventions? Check whether differences from similar features are intentional before recommending changes.
- What existing behavior could regress? Check the evidence from tests and manual verification. Distinguish an unverified assumption from a confirmed bug.
- If a finding reflects a recurring mistake, suggest a deterministic check that would catch it without flagging valid cases.

Report only actionable findings, most important first. For each, point to the file and line, explain the impact with a concrete example, and suggest a focused fix. Skip speculative concerns and style preferences. If there are no findings, say so briefly.
