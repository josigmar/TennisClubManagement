FROM php:8.2-apache

# Habilitar mod_rewrite para las rutas de CodeIgniter
RUN a2enmod rewrite

# Instalar extensiones necesarias para CI4 y MySQL
RUN apt-get update && apt-get install -y libicu-dev \
    && docker-php-ext-configure intl \
    && docker-php-ext-install intl mysqli pdo pdo_mysql

# Copiar el código del backend
COPY . /var/www/html/

# Configurar Apache para que apunte a la carpeta 'public' de CI4
RUN sed -i 's!/var/www/html!/var/www/html/public!g' /etc/apache2/sites-available/000-default.conf

# Dar permisos a la carpeta writable de CI4
RUN chown -R www-data:www-data /var/www/html/writable