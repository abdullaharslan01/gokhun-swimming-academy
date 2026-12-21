#!/bin/sh
# /data (içerik, yüklenen dosyalar, panel şifresi) sunucudaki klasörden bağlanır; sahibini düzelt, sonra yetkisiz kullanıcıyla çalış
set -eu
mkdir -p /data/uploads
chown -R app:app /data
chmod 700 /data
[ -f /data/config.json ] && chmod 600 /data/config.json
# "docker compose exec app node scripts/sifre.mjs" de aynı kullanıcıyla dosya yazsın diye
exec su-exec app "$@"
