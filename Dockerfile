FROM php:8.2-cli

RUN apt-get update && apt-get install -y \
    git \
    unzip \
    libzip-dev \
    libonig-dev \
    libxml2-dev \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install \
    pdo_mysql \
    mbstring \
    zip \
    exif \
    pcntl \
    bcmath \
    gd \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www

EXPOSE 8000

CMD ["sh", "-c", "\
    composer install --no-interaction --no-progress --no-scripts && \
    composer dump-autoload --no-scripts && \
    php artisan key:generate --force && \
    php artisan package:discover --ansi && \
    php artisan migrate --force && \
    php artisan db:seed --force; \
    php artisan serve --host=0.0.0.0 --port=8000 \
"]
