#!/bin/sh
# /data (içerik, yüklenen dosyalar, panel şifresi) sunucudaki klasörden bağlanır; sahibini düzelt, sonra yetkisiz kullanıcıyla çalış
set -eu
mkdir -p /data/uploads
chown -R app:app /data
chmod 700 /data
[ -f /data/config.json ] && chmod 600 /data/config.json
# Uygulama yetkisiz kullanıcıyla çalışır ("docker compose exec" ise root'tur; sifre.mjs dosyanın sahibini kendisi düzeltir)
exec su-exec app "$@"
