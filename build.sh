#!/bin/sh
# Wraps the shared page source (the same file the claude.ai version publishes) into a standalone index.html.
cd "$(dirname "$0")"
# Cloudflare Web Analytics (cookieless page counts for woodwerd.github.io). Public page only; the claude.ai Loop never loads it.
BEACON='<!-- Cloudflare Web Analytics --><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='"'"'{"token": "c83cc244531c4aa9950ab2decd8f2303"}'"'"'></script>'
{ printf '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="description" content="Mark up a PDF in your browser, then download it or share it back. Nothing is uploaded.">\n<meta name="robots" content="noindex">\n<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}</style>\n'; printf '%s\n' "$BEACON"; printf '</head>\n<body>\n'; sed "s#<title>WOODWERD Loop</title>#<title>Redline Ctrl</title>#" redline.src.html; printf '\n</body>\n</html>\n'; } > index.html
