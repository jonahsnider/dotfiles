# dotfiles

- This is a Chezmoi-managed dotfiles project
- These dotfiles target my Mac.
- Prefer ordinary files so `chezmoi re-add` works. Edit templates in this repo or with `chezmoi edit --apply`.
- Chezmoi reads the 1Password Environment mounted at `~/.config/op/dotfiles.env` with `fromIni` and writes secrets to private dotfiles.
- fish is the main shell being used, though ideally zsh is also kept mostly up-to-date
- Homebrew is the preferred way to install tools that are okay to be kept on the latest version all the time
- mise is used for tools that need to be kept at a specific version (ex. Node.js, Python)

## Finalizing

- Always apply Chezmoi changes locally before reporting that `$finalize` is complete.
- If you shipped from another worktree, first fast-forward the checkout at `chezmoi source-path` to include the shipped commit. Preserve unrelated local changes.
- Run `chezmoi apply` on the affected destination paths, then run `chezmoi verify` on the same paths. Report any conflicts or failures.
