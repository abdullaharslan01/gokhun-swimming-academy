#!/bin/sh
# data/ klasörünü (site içeriği icerik.json, panelden yüklenen fotoğraf/videolar, panel şifresi) tarihli arşive alır.
# Sunucuda root olarak çalıştırın (data/ yalnız uygulama kullanıcısına açık): sudo docker/yedekle.sh
# Arşiv panel anahtarını da içerir: şifre gibi saklayın.
set -eu
umask 077
KOK="$(cd "$(dirname "$0")/.." && pwd)"
HEDEF="${YEDEK_KLASORU:-$KOK/yedekler}"
[ -r "$KOK/data" ] && [ -x "$KOK/data" ] || { echo "✗ data/ okunamıyor. sudo ile çalıştırın." >&2; exit 1; }
mkdir -p "$HEDEF"
[ -n "${YEDEK_KLASORU:-}" ] || chmod 700 "$HEDEF"

AD="site-$(date +%Y%m%d-%H%M).tar.gz"
GECICI="$HEDEF/.$AD.yarim"
trap 'rm -f "$GECICI"' EXIT
trap 'exit 1' INT TERM
# tar 1 dönerse yalnız "okurken bir dosya değişti" demektir, arşiv sağlamdır; 2 gerçek hatadır
tar -czf "$GECICI" --exclude='*.tmp' --exclude='data/uploads/.*' -C "$KOK" data || [ $? -eq 1 ]
gzip -t "$GECICI"
mv "$GECICI" "$HEDEF/$AD"
# Yalnız en yeni 3 yedek kalır
ls -1t "$HEDEF"/site-*.tar.gz | tail -n +4 | while IFS= read -r eski; do rm -f "$eski"; done
echo "✓ $HEDEF/$AD"
