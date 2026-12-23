# GitHub Actions

Use GitHub Actions for CI.
Prefer one `ci.yml` workflow with several jobs in it (or for monorepos, maybe a single `build-and-test` job)

## Lock dependencies

After creating or updating all workflows, including autofix.ci and any release workflows, run these commands from the repository root.

```sh
gh actions-lock
gh actions-lock --verify
```

Review the version tags in the workflows and the commit SHAs in `.github/workflows/actions.lock`. If the user requests a commit, include both the workflows and the lockfile.

## Example CI

```yaml
name: CI

on:
  push:
  pull_request:

jobs:
  build-and-test:
    name: Build and test
    timeout-minutes: 5
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: pnpm/setup@v3
        with:
          cache: true
      - parallel:
          - run: pnpm format
          - run: pnpm lint
          - run: pnpm test
          - run: pnpm knip
          - run: pnpm build
```

### Vite+

```yaml
name: CI

on:
  push:
  pull_request:

jobs:
  build-and-test:
    name: Build and test
    timeout-minutes: 5
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: voidzero-dev/setup-vp@v1.21.1
        with:
          cache: true
      - parallel:
          - run: vp check
          - run: vp test
          - run: vp exec knip
          - run: vp build
```

For libraries, replace `vp build` with `vp pack`.

## Releases

Use Release Please to handle changelog generation and automate releases when needed (ex. libraries).

In `release-please.yml`:

```yaml
on:
  push:
    branches:
      - main

permissions:
  contents: write
  pull-requests: write
  id-token: write

name: Release Please

jobs:
  release-please:
    timeout-minutes: 15
    runs-on: ubuntu-latest
    steps:
      - name: Run release-please
        uses: googleapis/release-please-action@v5
        id: release
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          release-type: node
      - uses: actions/checkout@v7
        if: ${{ steps.release.outputs.release_created }}
      - uses: voidzero-dev/setup-vp@v1.21.1
        with:
          cache: true
        if: ${{ steps.release.outputs.release_created }}
      - run: vp pack
        if: ${{ steps.release.outputs.release_created }}
      - name: Publish to npm
        run: pnpm publish --provenance --access public
        if: ${{ steps.release.outputs.release_created }}
```
