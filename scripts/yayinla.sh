#!/bin/sh
# VPS'te siteyi günceller (git ile). data/ klasörüne dokunmaz. Kullanım (sunucuda, proje klasöründe): ./scripts/yayinla.sh
set -eu
cd "$(dirname "$0")/.."
echo "› Kod güncelleniyor"
git pull --ff-only
exec ./scripts/sunucu-guncelle.sh
