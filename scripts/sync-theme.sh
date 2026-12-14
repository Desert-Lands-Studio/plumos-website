#!/bin/bash
# theme/plum.css and the fonts are the source; every book gets a copy (mdBook cannot read files outside its folder).
set -euo pipefail
cd "$(dirname "$0")/.."
for b in book-ru book-en; do
  mkdir -p "$b/css" "$b/js" "$b/src/fonts"
  cp theme/plum.css "$b/css/plum.css"
  cp theme/lang.js "$b/js/lang.js"
  cp theme/fonts/*.ttf theme/fonts/FONTS.txt "$b/src/fonts/"
done
echo ok
