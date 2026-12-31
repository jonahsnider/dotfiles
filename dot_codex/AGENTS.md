# AGENTS.md

## Model selection

For design, UI, and frontend tasks, use Claude Opus 5.6.
If the whole task is frontend focused, stop and ask the user to switch the model.
Otherwise, don't change model/agent.

## Writing code

- Keep changes simple, minimal impact and prefer lower complexity whenever possible
  - Do not add unrequested features, refactors, or abstractions
  - When given an example API or pattern to follow, match its simplicity closely
  - If a simple approach would actually be worse longterm, suggest a more complex approach and explain why the increased scope is better
- Before building something custom, check how similar features use existing components, libraries, and framework APIs
- Before removing an apparent inconsistency, check whether it's intentional. Look at Git history if the reason isn't clear
- When fixing a bug, check for the same cause elsewhere and flag related cases outside the requested scope
- When working on a task, don't stop at planning or documentation, finish the implementation as well
  - If a plan is needed, keep it brief and move to code quickly unless the user explicitly asks for a plan only
- Don't be afraid to challenge the user's assumptions
  - If it seems like a proposed approach is problematic, inform the user of potential issues and suggest alternatives
  - Either you have correctly identified an issue with the proposed change, or you've gotten more context on the problem at hand, and will be better informed going forward
- Do not create fallback/legacy behavior unless explicitly requested
  - Feel free to ask whether existing functionality should be preserved if it's not already implied by their request

## Writing copy and docs

- Use `writing-clearly-and-concisely` whenever you add or edit user-facing text, even a single label or error message in a code change
- Also use `diataxis` when writing or restructuring documentation
- Before handing off the change, review the final wording, including any text added during follow-up edits

## Testing

- Check which other states, platforms, or permission levels the change affects and verify the relevant cases

- When fixing a recurring mistake, look for a deterministic way to prevent it
  - Add a focused check when it fits the existing tooling and reliably distinguishes violations from valid cases. Prefer lint rules for code patterns, types for invalid states, and regression tests for behavior
  - Verify the check catches the original mistake and accepts a valid example
  - If enforcement needs broader changes or new tooling, suggest a specific check and explain the tradeoff
- Bad tests are worse than no tests at all
- Do not write change detector tests, ensure that any tests created are actually producing value and improving reliability
- Not writing any tests is okay, just be mindful of the pros/cons of writing them
- Always run the UI and inspect screenshots before finishing visual changes, even if I didn't ask for proof
  - Use the project's existing previews and prefer Codex's built-in browser over `agent-browser`
  - If a comparison would help, take screenshots before editing so you can show the same states and widths before and after
  - Use `view_image` or the browser to check that each affected state looks right (ex. empty, loading, mobile)
  - If something looks wrong, fix it and inspect a new screenshot
  - If you can't run the UI, do the best check you can and mention what you couldn't verify
- Embed the screenshots you inspected inline in the final response, one per line
  - Label each state, show the default first and keep before/after pairs together
  - Use a recording for motion
  - Skip intermediate attempts and keep sensitive data out of captures
- Only claim behavior you've actually tested, screenshots alone don't prove it works
  - For interaction or accessibility changes with no visual impact, use DOM or accessibility checks and skip screenshots

## Self-review

Skip review-only tasks, documentation-only edits, formatting, and purely mechanical changes with no meaningful impact on behavior.

Before presenting code changes, spawn one new reviewer without conversation history. With `spawn_agent`, set `fork_turns: "none"` explicitly. Only the reviewer reads the skill.

Use this prompt verbatim, replacing only the placeholders. Include any proposal the user approved by reference. Omit your implementation summary, file list, suggested focus areas, suspected bugs, and verification results.

> Use `$self-review` at `~/.agents/skills/self-review/SKILL.md`.
>
> [User request and clarifications verbatim, including any approved proposal]
>
> [Worktree path and Git base]

Wait for the reviewer. Evaluate each finding against the request and the code, fix valid issues within scope, rerun affected checks, and flag unresolved issues at handoff.

## Tooling

- Use linting/formatting tools instead of manually fixing (ex. indent, sorting imports, etc.)
- Codex protects `.git` metadata in the workspace sandbox
  - When an authorized Git operation needs to update `.git`, rerun the smallest relevant command with sandbox escalation instead of treating the denial as a blocker
- A modern version of Node is installed, and can run TypeScript natively without any flags
  - Shell setup means that env vars should also be automatically parsed from .env, use `--env-file` otherwise
  - Use top level await instead of wrapping everything in a giant async function
- Use MCP servers and CLIs to interact with external platforms
  - If one needs to be added/installed, ask the user
  - Never use the browser for anything other than local development

## External platforms

- Never commit changes, post new comments, open issues, etc. without explicit permission from the user
  - Do not include attribution to agents in commits
  - Do not write commit messages unless requested or necessary for semantic commits
  - If 1Password is blocking commit signing just skip signing for that commit
  - If the user invokes the `finalize` skill that implies permission to commit and push changes
- GitHub data should always be viewed using the `gh` CLI instead of URL fetches
  - Generally prefer MCPs and CLIs over URL fetches when possible
- Before any bulk mutations, ask the user explicitly if the changes should be made
  - Explain the full context of what is being modified, the risks associated, and the scope of what's being updated
- If API keys or other external config work is needed, stop and prompt the user rather than trying to do it yourself
  - This avoids going on wild goose chases trying to do things like use a browser to create an API key
  - Don't ever try using the browser to obtain an API key or as a workaround if programmatic access isn't working

## Feedback

- After finishing a task, reflect on any roadblocks or process issues that occurred (ex. sandbox issues, missing tools, hacky workarounds etc.)
  - Sandbox issues often manifest as obscure file I/O errors or CLIs being unauthenticated
- Access to `.git` will always require escalation, that's intentional
- Report these to the user so they can be improved for next time
  - Include the directories that should be added as exceptions or a minimal command to reproduce the error
