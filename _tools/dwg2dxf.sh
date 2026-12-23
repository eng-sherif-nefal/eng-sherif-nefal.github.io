#!/usr/bin/env bash
# DWG -> DXF for Nefal rounds (order 423). Usage: bash _tools/dwg2dxf.sh in.dwg out.dxf
set -u
IN="${1:?in.dwg}"; OUT="${2:?out.dxf}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BIN="${TMPDIR:-/tmp}/nefal-dwg2dxf"
if [ ! -x "$BIN" ]; then gunzip -c "$HERE/bin/dwg2dxf.gz" > "$BIN" && chmod +x "$BIN"; fi
if ! "$BIN" --version >/dev/null 2>&1; then
  echo "prebuilt dwg2dxf does not run here - building LibreDWG from source (about 5 min)" >&2
  W="${TMPDIR:-/tmp}/nefal-libredwg"; mkdir -p "$W" && cd "$W" || exit 3
  curl -fsS -m 300 -O https://ftp.gnu.org/gnu/libredwg/libredwg-0.15.tar.xz || exit 3
  tar xf libredwg-0.15.tar.xz && cd libredwg-0.15 || exit 3
  ./configure --disable-bindings --disable-python --disable-shared --disable-write >/dev/null 2>&1 && make -j2 >/dev/null 2>&1 || exit 3
  cp programs/dwg2dxf "$BIN"
fi
"$BIN" -y -o "$OUT" "$IN" >"${OUT}.log" 2>&1
RC=$?
if [ -s "$OUT" ]; then echo "ok $(stat -c %s "$OUT") bytes -> $OUT"; exit 0; fi
echo "failed (exit $RC) - see ${OUT}.log" >&2; exit 2
