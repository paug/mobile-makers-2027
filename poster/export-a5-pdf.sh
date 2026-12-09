#!/usr/bin/env bash
# Exports mobile-makers-2027-a5.svg to a print-ready PDF (A5 + 3mm bleed, with TrimBox/BleedBox).
#
# Chrome is used because it renders the embedded @font-face fonts and the gradients faithfully
# (rsvg-convert/cairo produces wrong font weights/spacing, and ghostscript post-processing breaks
# the images in macOS Preview).
set -euo pipefail
cd "$(dirname "$0")"

SVG=mobile-makers-2027-a5.svg
OUT=mobile-makers-2027-a5.pdf
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

# Chrome rounds page sizes to 1/100 inch: 6.07in x 8.50in = 154.18 x 215.9mm (≈ 154 x 216mm).
{
  echo '<!doctype html><html><head><meta charset="utf-8"><style>'
  echo '@page{size:6.07in 8.5in;margin:0}html,body{margin:0;padding:0}'
  echo 'body>svg{display:block;width:6.07in;height:8.5in}</style></head><body>'
  # drop the XML declaration; make the artwork fill the page (the bleed absorbs Chrome's rounding)
  sed -e '1{/^<?xml/d;}' -e 's/^<svg$/<svg preserveAspectRatio="xMidYMid slice"/' "$SVG"
  echo '</body></html>'
} > "$TMP/print.html"

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --user-data-dir="$TMP/profile" --print-to-pdf="$TMP/out.pdf" "file://$TMP/print.html" 2>/dev/null

# Add TrimBox (A5, centered) and BleedBox to the page with an incremental update.
python3 - "$TMP/out.pdf" "$OUT" <<'EOF'
import re, sys
src, dst = sys.argv[1], sys.argv[2]
d = open(src, 'rb').read()
pages = list(re.finditer(rb'(\d+) 0 obj\s*<<\s*/Type\s*/Page\b', d))
assert len(pages) == 1, f"expected 1 page, got {len(pages)}"
num = int(pages[0].group(1))
start = pages[0].start()
end = d.index(b'endobj', start)
obj = d[start:end]
mb = [float(x) for x in re.search(rb'/MediaBox\s*\[([^\]]*)\]', obj).group(1).split()]
w, h = mb[2] - mb[0], mb[3] - mb[1]
tw, th = 148 / 25.4 * 72, 210 / 25.4 * 72
tx, ty = (w - tw) / 2, (h - th) / 2
boxes = (f'/TrimBox [{tx:.3f} {ty:.3f} {tx + tw:.3f} {ty + th:.3f}]\n'
         f'/BleedBox [{mb[0]} {mb[1]} {mb[2]} {mb[3]}]\n').encode()
i = obj.index(b'/Type')
new_obj = obj[:i] + boxes + obj[i:]
prev = int(re.findall(rb'startxref\s+(\d+)', d)[-1])
trailer = re.findall(rb'trailer\s*<<(.*?)>>\s*startxref', d, re.S)[-1]
trailer = re.sub(rb'/Prev\s+\d+', b'', trailer)
if not d.endswith(b'\n'):
    d += b'\n'
off = len(d)
d += new_obj + b'endobj\n'
xref = len(d)
d += b'xref\n%d 1\n%010d 00000 n \ntrailer\n<<%s/Prev %d>>\nstartxref\n%d\n%%%%EOF\n' % (num, off, trailer, prev, xref)
open(dst, 'wb').write(d)
print(f"{dst}: page {w:.2f}x{h:.2f}pt, TrimBox at ({tx:.2f}, {ty:.2f})")
EOF
