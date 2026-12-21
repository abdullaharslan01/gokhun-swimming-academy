#!/bin/sh
# data/ klasörünü (site içeriği icerik.json, panelden yüklenen fotoğraf/videolar, panel şifresi) tarihli arşive alır. Elle çalıştırılır.
set -eu
KOK="$(cd "$(dirname "$0")/.." && pwd)"
HEDEF="${YEDEK_KLASORU:-$KOK/yedekler}"
mkdir -p "$HEDEF"
tar -czf "$HEDEF/site-$(date +%Y%m%d-%H%M).tar.gz" -C "$KOK" data
# Yalnız en yeni 3 yedek kalır
ls -1t "$HEDEF"/site-*.tar.gz 2>/dev/null | tail -n +4 | xargs -r rm -f
