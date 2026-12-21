FROM php:8.3-fpm-alpine

# Yüklenen fotoğrafları küçültüp WebP'ye çevirmek (ve EXIF/konum bilgisini atmak) için GD + exif
RUN apk add --no-cache libpng libjpeg-turbo libwebp freetype \
 && apk add --no-cache --virtual .build-deps libpng-dev libjpeg-turbo-dev libwebp-dev freetype-dev \
 && docker-php-ext-configure gd --with-jpeg --with-webp --with-freetype \
 && docker-php-ext-install -j"$(nproc)" gd exif \
 && apk del .build-deps

COPY php.ini /usr/local/etc/php/conf.d/site.ini
COPY fpm.conf /usr/local/etc/php-fpm.d/zz-site.conf
# Veri klasörü yoksa oluştur (oturumlar, yüklemeler)
CMD ["sh", "-c", "mkdir -p /srv/data/sessions /srv/data/uploads && chown -R www-data:www-data /srv/data && exec php-fpm"]
