# dotfiles

My macOS dotfiles.

## Patterns

- Chezmoi for tracking all the config files
- Prefer installing apps and system-wide dev tools via Homebrew on macOS
  - Run `brew bundle dump --global` and then `chezmoi re-add` to backport Homebrew changes to this repository
- Dev tools that are versioned per-project (ex. Node, Java, etc.) are managed with mise

## Setting up on macOS

1. Install Homebrew
2. Install Chezmoi via Homebrew
3. Clone this Git repository to `~/programming/dotfiles`
4. Set the Chezmoi config to point to that directory
   ```toml
   # ~/.config/chezmoi/chezmoi.toml
   sourceDir = "/Users/jonah.snider/programming/dotfiles"
   ```
5. Set up the 1Password-mounted `.env` file as described below
6. `chezmoi apply` 🫡

## Secrets

- Chezmoi reads secrets from 1Password Environments and writes them to private config files which are loaded by fish
- On macOS, mount the local Environment at `~/.config/op/dotfiles.env` using [1Password's local .env file integration](https://www.1password.dev/environments/local-env-file)
  - Chezmoi parses the `KEY=value` entries directly with `fromIni`
- [onepassword-secrets.json](.chezmoitemplates/onepassword-secrets.json) lists the tokens Chezmoi uses
- To refresh tokens, run `chezmoi apply` and start a new shell

## Making changes

- Edit ordinary files locally, then run `chezmoi re-add`
- Edit templates in this repo or with `chezmoi edit --apply <path>`
