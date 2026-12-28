---
name: self-review
description: Delegate an independent code review and address findings before handoff.
---

# Self-review

## Parent agent

1. Spawn one new reviewer without conversation history. With `spawn_agent`, set `fork_turns: "none"` explicitly.
2. Use the prompt below. Quote the user's request and clarifications verbatim. If the user approved a proposal by reference, include the proposal they approved. Give only the worktree path and Git base needed to locate the full change.

   > Follow only the “Reviewer instructions” section of `~/.agents/skills/self-review/SKILL.md`.
   >
   > [User request and clarifications]
   >
   > [Worktree and Git base]

   Leave out implementation summaries, file lists, suggested focus areas, suspected bugs, and verification results. Let the reviewer decide what to investigate.
3. Wait for the review and evaluate each finding against the code and the request.
4. Fix valid issues within scope and rerun affected checks. If the user requested review only, report findings without editing. Flag unresolved issues at handoff.

## Reviewer instructions

Review the change independently. Stay read-only and do not spawn subagents.

Read the user's request and applicable project instructions. Inspect the full diff against the base, including staged, unstaged, and untracked changes. Check surrounding code and comparable implementations before drawing conclusions.

- Does the implementation satisfy the request? Trace the affected behavior, including relevant edge cases, platforms, and permission levels.
- Could existing components, libraries, or framework APIs replace custom code? Identify concrete simplifications that preserve behavior.
- Does the change follow project conventions? Check whether differences from similar features are intentional before recommending changes.
- What existing behavior could regress? Check the evidence from tests and manual verification. Distinguish an unverified assumption from a confirmed bug.
- If a finding reflects a recurring mistake, suggest a deterministic check that would catch it without flagging valid cases.

Report only actionable findings, most important first. For each, point to the file and line, explain the impact with a concrete example, and suggest a focused fix. Skip speculative concerns and style preferences. If there are no findings, say so briefly.
