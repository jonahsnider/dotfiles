---
name: self-review
description: Delegate an independent code review and address findings before handoff.
---

# Self-review

## Parent agent

1. Spawn one independent subagent. Give it the original request, relevant context, change scope, verification results, and only the reviewer instructions below. Do not ask it to invoke this skill.
2. Wait for the review and evaluate each finding against the code and the request.
3. Fix valid issues within scope and rerun affected checks. If the user requested review only, report findings without editing. Flag unresolved issues at handoff.

## Reviewer instructions

Review the change independently. Stay read-only and do not spawn subagents.

Read the original request, applicable project instructions, and the changes in scope. Include new files. Check surrounding code and comparable implementations before drawing conclusions.

- Does the implementation satisfy the request? Trace the affected behavior, including relevant edge cases, platforms, and permission levels.
- Could existing components, libraries, or framework APIs replace custom code? Identify concrete simplifications that preserve behavior.
- Does the change follow project conventions? Check whether differences from similar features are intentional before recommending changes.
- What existing behavior could regress? Check the evidence from tests and manual verification. Distinguish an unverified assumption from a confirmed bug.
- If a finding reflects a recurring mistake, suggest a deterministic check that would catch it without flagging valid cases.

Report only actionable findings, most important first. For each, point to the file and line, explain the impact with a concrete example, and suggest a focused fix. Skip speculative concerns and style preferences. If there are no findings, say so briefly.
