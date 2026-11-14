FROM php:8.5-fpm-alpine

WORKDIR /var/www/html

RUN apk add --no-interactive \
    libzip-dev zip libpng-dev \
    && docker-php-ext-install pdo_mysql zip gd

COPY --from=composer:2.9 /usr/bin/composer /usr/bin/composer

COPY .docker/entrypoint.sh /usr/bin/
RUN chmod +x /usr/bin/entrypoint.sh

# The code is baked into the image (no bind mount), so every deploy runs
# exactly what is in Git. www-data owns it so Winter can write to storage/.
COPY --chown=www-data:www-data src .

USER www-data

RUN composer install --no-ansi --no-interaction --no-plugins --no-progress \
    --no-scripts --no-dev --optimize-autoloader

ENTRYPOINT ["/usr/bin/entrypoint.sh"]
