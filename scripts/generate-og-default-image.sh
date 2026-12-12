#!/usr/bin/env bash
# Renders scripts/og-default-image-template.html with headless Chrome/Edge and
# writes public/og-default.jpg (1200x630 JPEG). Requires ImageMagick (magick).
set -euo pipefail
cd "$(dirname "$0")/.."

BROWSER="${BROWSER:-}"
for c in "$BROWSER" google-chrome chromium chrome msedge \
  "/c/Program Files/Google/Chrome/Application/chrome.exe" \
  "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; do
  if [ -n "$c" ] && command -v "$c" >/dev/null 2>&1; then BROWSER="$c"; break; fi
done
[ -n "$BROWSER" ] || { echo "No Chrome/Edge found; set BROWSER=/path/to/chrome" >&2; exit 1; }

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
TEMPLATE="$(pwd)/scripts/og-default-image-template.html"
# Windows browsers need a native path in the file:// URL
command -v cygpath >/dev/null 2>&1 && TEMPLATE="$(cygpath -m "$TEMPLATE")"
SHOT="$TMP/og.png"
command -v cygpath >/dev/null 2>&1 && SHOT="$(cygpath -m "$SHOT")"

"$BROWSER" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot="$SHOT" "file:///$TEMPLATE" >/dev/null 2>&1

magick "$SHOT" -crop 1200x630+0+0 +repage -strip -sampling-factor 4:2:0 -quality 88 public/og-default.jpg
magick identify public/og-default.jpg
