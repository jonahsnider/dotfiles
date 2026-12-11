# AGENTS.md

## Writing code

- Keep changes simple, minimal impact and prefer lower complexity whenever possible
  - Do not add unrequested features, refactors, or abstractions
  - When given an example API or pattern to follow, match its simplicity closely
  - If a simple approach would actually be worse longterm, suggest a more complex approach and explain why the increased scope is better
- When working on a task, don't stop at planning or documentation, finish the implementation as well
  - If a plan is needed, keep it brief and move to code quickly unless the user explicitly asks for a plan only
- Don't be afraid to challenge the user's assumptions
  - If it seems like a proposed approach is problematic, inform the user of potential issues and suggest alternatives
  - Either you have correctly identified an issue with the proposed change, or you've gotten more context on the problem at hand, and will be better informed going forward
- Do not create fallback/legacy behavior unless explicitly requested
  - Feel free to ask whether existing functionality should be preserved if it's not already implied by their request

## Testing

- Bad tests are worse than no tests at all
- Do not write change detector tests, ensure that any tests created are actually producing value and improving reliability
- Not writing any tests is okay, just be mindful of the pros/cons of writing them

## Tooling

- Never start orb threads. When creating threads, always use executor "runner" with runner_id "mbp".
- Use linting/formatting tools instead of manually fixing (ex. indent, sorting imports, etc.)
- Codex protects `.git` metadata in the workspace sandbox
  - When an authorized Git operation needs to update `.git`, rerun the smallest relevant command with sandbox escalation instead of treating the denial as a blocker
- A modern version of Node is installed, and can run TypeScript natively without any flags
  - Shell setup means that env vars should also be automatically parsed from .env, use `--env-file` otherwise
  - Use top level await instead of wrapping everything in a giant async function
- Never use Amp portals on the Mac (the `mbp` runner), they don't work right
  - When I need to look at something, give me the localhost URL if the dev server is already running
  - Otherwise, give me the command to start it
  - Starting a dev server for your own testing is still fine, just not through `amp orb service`
- Use MCP servers and CLIs to interact with external platforms
  - If one needs to be added/installed, ask the user
  - Never use the browser for anything other than local development

## External platforms

- Never commit changes, post new comments, open issues, etc. without explicit permission from the user
  - Do not include attribution to agents in commits
  - Do not write commit messages unless requested or necessary for semantic commits
  - If 1Password is blocking commit signing just skip signing for that commit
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
