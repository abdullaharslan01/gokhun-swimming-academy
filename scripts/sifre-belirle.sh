#!/bin/sh
# Panel kullanıcı adı ve şifresini belirler (sunucuda, docker compose up sonrası): ./scripts/sifre-belirle.sh
# Şifre ekranda görünmez; data/config.php'ye yalnız özeti (hash) yazılır.
set -eu
cd "$(dirname "$0")/.."
printf "Panel kullanıcı adı [gokhun]: "; read -r KULLANICI; KULLANICI=${KULLANICI:-gokhun}
echo "Şifreyi yaz (yazarken ekranda bir şey görünmez, bu normal), sonra Enter."
deneme=0
while :; do
  deneme=$((deneme + 1))
  [ $deneme -le 3 ] || { echo "Şifre belirlenemedi, komutu yeniden çalıştır."; exit 1; }
  stty -echo; printf "Yeni şifre (en az 10 karakter): "; read -r SIFRE; printf "\nAynı şifre tekrar: "; read -r SIFRE2; stty echo; echo
  [ "$SIFRE" = "$SIFRE2" ] || { echo "✗ İki şifre aynı değil."; continue; }
  [ "$(printf %s "$SIFRE" | wc -m)" -ge 10 ] || { echo "✗ En az 10 karakter olmalı."; continue; }
  break
done
SIFRE="$SIFRE" KULLANICI="$KULLANICI" docker compose exec -T -e SIFRE -e KULLANICI php php -r '
  $v = ["kullanici" => getenv("KULLANICI"), "sifre_hash" => password_hash(getenv("SIFRE"), PASSWORD_DEFAULT)];
  file_put_contents("/srv/data/config.php", "<?php\nreturn " . var_export($v, true) . ";\n");
  chmod("/srv/data/config.php", 0640); chown("/srv/data/config.php", "www-data");
  echo "✓ Panel şifresi kaydedildi. Giriş adresi: /panel/\n";'
