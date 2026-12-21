#!/bin/sh
# Sunucuda kod güncellendikten sonra çalışır: uygulamayı yeniden derleyip konteynerleri yeniler.
# data/ klasörüne (içerik, panelden yüklenen fotoğraf/videolar, panel şifresi) DOKUNMAZ. Elle yedek: docker/yedekle.sh
set -eu
cd "$(dirname "$0")/.."
docker compose up -d --build --remove-orphans
docker compose exec -T web caddy reload --config /etc/caddy/Caddyfile
docker image prune -f >/dev/null
echo "✓ Yayında: $(date '+%d.%m.%Y %H:%M')"
