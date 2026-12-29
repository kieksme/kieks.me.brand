#!/usr/bin/env bash
# Create the ZIP files that are attached to a release.
#
# Usage: scripts/create-release-zips.sh <version> [output-dir]
#
# Uses `git archive` instead of `zip`, because self-hosted runners do not
# necessarily have `zip` installed. Only files committed to HEAD are packed.
set -euo pipefail

version="${1:?Usage: create-release-zips.sh <version> [output-dir]}"
mkdir -p "${2:-.}"
out="$(cd "${2:-.}" && pwd)"
cd "$(dirname "${BASH_SOURCE[0]}")/.."

# pack <name> <tree-ish> <path>...
pack() {
  local name="$1" tree="$2"
  shift 2
  git archive --format=zip --output="$out/kieks-me-$name-v$version.zip" "$tree" "$@"
}

pack assets HEAD assets README.md LICENSE
pack logos HEAD:assets logos favicon.svg
pack colors HEAD:assets colors
pack fonts HEAD:assets fonts
pack icons HEAD:assets icons
