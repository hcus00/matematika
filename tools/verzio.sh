#!/bin/sh
# A HTML-fájlokban a .js és .css hivatkozások mögé friss verziószámot ír (?v=ÉÉÉÉHHNNÓÓPP),
# hogy a böngészők módosítás után ne a régi, gyorsítótárazott fájlt töltsék be.
# Használat (a projekt gyökeréből): sh tools/verzio.sh
V=$(date +%Y%m%d%H%M)
for f in index.html apps/*/index.html; do
  sed -i -E "s#((src|href)=\"[^\"]+\.(js|css))(\?v=[0-9]+)?\"#\1?v=$V\"#g" "$f"
done
echo "Verzió: $V"
