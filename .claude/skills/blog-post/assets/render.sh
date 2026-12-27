#!/bin/bash
# HTML -> webp de 900 px de ancho. Uso: render.sh entrada.html salida.webp [alto=600] [escala=1]
set -euo pipefail
in=${1:?falta el HTML}; out=${2:?falta la salida .webp}; height=${3:-600}; scale=${4:-1}
repo=$(cd "$(dirname "$0")/../../../.." && pwd)
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
sed "s|__REPO__|$repo|g" "$in" > "$tmp/in.html"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --allow-file-access-from-files --user-data-dir="$tmp/profile" --window-size="900,$height" \
  --force-device-scale-factor=2 --screenshot="$tmp/out.png" "file://$tmp/in.html" >/dev/null 2>&1
[ -s "$tmp/out.png" ] || { echo "Chrome no generó la imagen" >&2; exit 1; }
cwebp -quiet -q 85 -resize $((900 * scale)) $((height * scale)) "$tmp/out.png" -o "$out"
echo "$out"
