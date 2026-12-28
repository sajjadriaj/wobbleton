#!/usr/bin/env bash
# Puts the committed web/ folder on GitHub Pages (branch gh-pages, one commit, no history).
# Run: bash tools/publish.sh     Only build the folder, to test it: bash tools/publish.sh <new folder>
set -euo pipefail
cd "$(dirname "$0")/.."
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
SITE=${1:-$TMP/site}; mkdir -p "$SITE"
git archive HEAD:web | tar -x -C "$SITE"
touch "$SITE/.nojekyll"  # serve files as they are
# GitHub Pages refuses (429) a visitor who asks for many hundreds of files, so the start-up paintings travel as one file.
python3 - "$SITE" <<'P'
import glob, hashlib, json, os, sys
site = sys.argv[1]; at, data = {}, b''
for f in sorted(glob.glob(site + '/paint/*.webp')):
    n = os.path.basename(f)[:-5]
    if n.startswith('far-'): continue  # big backdrops load when needed
    b = open(f, 'rb').read(); at[n] = [len(data), len(data) + len(b)]; data += b
name = 'paint-' + hashlib.sha256(data).hexdigest()[:10] + '.pack'  # new pictures, new name: an old cached list can never cut a new file
open(f'{site}/{name}', 'wb').write(data); open(site + '/pack.js', 'w').write('window.PACK = ' + json.dumps(dict(url=name, at=at)) + ';\n')
h = open(site + '/index.html').read(); a = '<script src="painted.js">'; assert h.count(a) == 1
open(site + '/index.html', 'w').write(h.replace(a, '<script src="pack.js"></script>' + a)); print(len(at), 'paintings in', name, len(data) // 1000, 'kB')
P
[ $# -eq 0 ] || exit 0
export GIT_INDEX_FILE=$TMP/index
git --work-tree="$SITE" add -A -f .
git push -f origin "$(git commit-tree "$(git write-tree)" -m "Publish $(git rev-parse --short HEAD)"):refs/heads/gh-pages"
