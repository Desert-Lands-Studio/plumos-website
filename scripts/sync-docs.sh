#!/bin/bash
# Copy whitelisted pages from a plumdocs checkout into book-ru/src.
# Usage: scripts/sync-docs.sh [path-to-plumdocs]   (default ../plumdocs)
# Links to pages that are not on the whitelist are turned into plain text, so nothing in the book points at private files.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC="${1:-../plumdocs}"
[ -d "$SRC" ] || { echo "plumdocs not found at $SRC" >&2; exit 1; }
grep -vE '^\s*(#|$)' docs-whitelist.txt | while read -r from to; do
  [ -f "$SRC/$from" ] || { echo "missing $from" >&2; exit 1; }
  mkdir -p "book-ru/src/$(dirname "$to")"
  python3 - "$SRC/$from" "book-ru/src/$to" <<'PY'
import re, sys
text = open(sys.argv[1], encoding="utf-8").read()
text = re.sub(r'\[([^\]]+)\]\((?!https?://|#)[^)]*\)', r'\1', text)
open(sys.argv[2], "w", encoding="utf-8").write(text)
PY
  echo "ok $from"
done
