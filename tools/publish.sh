#!/usr/bin/env bash
# Puts the committed web/ folder on GitHub Pages (branch gh-pages, one commit, no history). Run: bash tools/publish.sh
set -euo pipefail
cd "$(dirname "$0")/.."
export GIT_INDEX_FILE; GIT_INDEX_FILE=$(mktemp -u); trap 'rm -f "$GIT_INDEX_FILE"' EXIT
git read-tree HEAD:web
git update-index --add --cacheinfo "100644,$(git hash-object -w --stdin </dev/null),.nojekyll"  # serve files as they are
git push -f origin "$(git commit-tree "$(git write-tree)" -m "Publish $(git rev-parse --short HEAD)"):refs/heads/gh-pages"
