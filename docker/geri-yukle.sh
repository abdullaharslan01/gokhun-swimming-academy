#!/bin/sh
# Yedeği geri yükler: siteyi durdurur, şimdiki data/ klasörünü yedekler/ altına taşır, arşivi açar, siteyi yeniden başlatır.
# Kullanım (sunucuda, root): sudo docker/geri-yukle.sh yedekler/site-20260101-0300.tar.gz
set -eu
umask 077
[ $# -eq 1 ] && [ -f "$1" ] || { echo "Kullanım: $0 yedekler/site-….tar.gz" >&2; exit 1; }
ARSIV="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
cd "$(dirname "$0")/.."
gzip -t "$ARSIV"
tar -tzf "$ARSIV" data/ >/dev/null || { echo "✗ Bu arşivde data/ klasörü yok." >&2; exit 1; }

ESKI="yedekler/onceki-data-$(date +%Y%m%d-%H%M%S)"
mkdir -p yedekler
docker compose stop
if [ -e data ]; then mv data "$ESKI"; fi
if ! tar -xzf "$ARSIV"; then
  echo "✗ Arşiv açılamadı, eski data/ geri konuyor." >&2
  rm -rf data
  if [ -e "$ESKI" ]; then mv "$ESKI" data; fi
  docker compose up -d --force-recreate
  exit 1
fi
# Konteynerler eski klasöre bağlı kalmasın diye yeniden oluşturulur
docker compose up -d --force-recreate
echo "✓ Geri yüklendi. Panel şifresi yedeğin alındığı günkü şifredir."
if [ -e "$ESKI" ]; then echo "  Önceki klasör: $ESKI (siteyi kontrol edince silin)"; fi
