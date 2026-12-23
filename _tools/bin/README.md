# dwg2dxf — DWG to DXF converter for the cloud rounds (order 423)
`dwg2dxf.gz` = GNU LibreDWG 0.15 `dwg2dxf`, built 23-12-2026 on Ubuntu 24.04 (x86-64, glibc 2.39), stripped and gzipped.
Licence GPLv3 or later. Source: https://ftp.gnu.org/gnu/libredwg/libredwg-0.15.tar.xz
Built with: ./configure --disable-bindings --disable-python --disable-shared --disable-write && make -j2

Use in a round / session:

    bash _tools/dwg2dxf.sh "/path/in.dwg" "/path/out.dxf"

The script unpacks the binary; if it cannot run on the machine (different system), it builds LibreDWG from the GNU source (about 5 minutes).
Then read the DXF with ezdxf (pip install ezdxf). Tested on real Nefal drawings saved as AutoCAD 2000 and 2018.
Known limits: dynamic-block parameters are skipped (the block keeps its saved shape); unbound Xrefs stay missing.
