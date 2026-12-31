---
name: finalize
description: Make finishing touches and polishes to a change before pushing/submitting for review and publishing/shipping the changes.
---

# Finalize

Apply final touches to a set of changes.

## Simplification

- Knowing what we do now about the code, are there easy ways we could simplify things?
  - Have assumptions changed since the task was started?

## Cleanup comments

Delete or rework comments that add more noise rather than actually improving understanding:

- Delete comments where
  - The code is self-explanatory without it
  - The comment is narration rather than explanation
  - The comment is a changelog or historical note ("added", "now handles X", "without X")
- Update or remove comments that have drifted from the code and no longer serve a purpose
- Rework code where a rename or an extracted block makes the comment unnecessary

## Shipping

Follow the user's instructions and the repository's workflow. Otherwise, use the Git remote and project context to choose the default.

- For side projects, commit directly to `main`.
- For work projects, commit to a feature branch. Use the `create-pr` skill if a pull request is needed.
- If you can't tell which applies, ask before committing.

Push the commits and watch CI.

## Session cleanup

If everything finished successfully and the user doesn't need any notification, use `t3_thread_organize` to settle the thread.
Skip this if something went wrong or the user needs to follow-up on something.
