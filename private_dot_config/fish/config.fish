set modules_dir (dirname (status --current-filename))/modules

# Stage 1 - No dependencies
source $modules_dir/env.fish

# Stage 2 - Depends on env
source $modules_dir/path.fish

# macOS tools
fish_add_path -g /Applications
fish_add_path /opt/homebrew/opt/libpq/bin

# Rex
if not command -sq rex
    fish_add_path -g --append "$HOME/Library/Application Support/com.superlogical.rex/RexServer/Versions/Current/Rex Server.app/Contents/MacOS"
end

fish_add_path --global --prepend "$HOME/programming/sanity/sanity-nix-config/.devenv/bin"
mise activate fish | source

# Stage 3 - Everything else
source $modules_dir/mnemonics.fish
# 1Password plugins
source ~/.config/op/plugins.sh

source $modules_dir/general.fish
source $modules_dir/prompt.fish

test -f "$HOME/programming/sanity/mise-config/shell-hooks/loaded.fish"; and source "$HOME/programming/sanity/mise-config/shell-hooks/loaded.fish"

# Kache shims need to take precedence over the paths added during startup.
fish_add_path --path --move ~/.local/lib/kache/shims
if test (uname -m) = arm64
    if test -z "$CARGO_TARGET_AARCH64_APPLE_DARWIN_RUNNER"
        set -gx CARGO_TARGET_AARCH64_APPLE_DARWIN_RUNNER 'kache test-runner'
    else
        set -gx CARGO_TARGET_AARCH64_APPLE_DARWIN_RUNNER $CARGO_TARGET_AARCH64_APPLE_DARWIN_RUNNER
    end
end
