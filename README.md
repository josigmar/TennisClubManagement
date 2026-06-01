# 🎾 Tennis Club Management - Full-Stack App

This is a comprehensive full-stack application designed to manage the operations of a Tennis Club. Built with a decoupled architecture, it features a modern Single Page Application (SPA) frontend communicating with a robust RESTful API backend, all orchestrated within isolated Docker containers for seamless deployment.

## 🛠️ Key Features
* **Decoupled Architecture:** Clean separation of concerns featuring an **Angular** frontend and a **CodeIgniter 4 (PHP)** backend, ensuring high scalability and independent maintenance.
* **Dockerized Environment:** Full containerization of the application infrastructure (Node.js, PHP/Apache, and MariaDB) using `docker-compose`, guaranteeing a "works on my machine" zero-conflict deployment.
* **Dual Deployment Strategy:** Engineered with a fail-safe approach. It supports both automated containerized deployment (Docker) and native development server execution (XAMPP + Node), adapting to any host environment.
* **Role-Based Access Control (RBAC):** Secure authentication and distinct authorization levels for Administrators (full management) and Users (booking and viewing).
* **Relational Database Design:** Optimized SQL schema managed via phpMyAdmin, handling complex relationships between members, courts, and reservations.

## 📦 Prerequisites
* **Docker Desktop** (Virtualization enabled) and **Docker Compose**.
* *Alternative (Native Deployment):* XAMPP (Apache + MySQL), Node.js (v20+), PHP 8.2+.

## 🚀 Installation & Setup (Docker Method)
1. Clone the repository:
   ```bash
   git clone [https://github.com/josigmar/TennisClubManagement.git](https://github.com/josigmar/TennisClubManagement.git)
   ```
2. Navigate to the root folder:
   ```bash
   cd TennisClubManagement
   ```
3. Build and spin up the containers:
   ```bash
   docker-compose up -d --build
   ```
4. Access the application:
   * **Frontend (UI):** http://localhost:4200
   * **Backend (API):** http://localhost:8080

<details>
<summary><b>⚙️ Alternative: Native Deployment (XAMPP + Node.js)</b></summary>
<br>

1. **Database:** Import `BBDD/josemanuelsantamargarita_tfc.sql` into phpMyAdmin (`josemanuelsantamargarita_tfc` database).
2. **Backend:** Move `front/back/` to XAMPP's `htdocs`. Ensure `.env` has `database.default.hostname = localhost`. Run `php spark serve`.
3. **Frontend:** Open terminal in `front/`, run `npm install`, then `ng serve`.

</details>

## 💻 Tech Stack
* **Frontend:** Angular, Node.js
* **Backend:** CodeIgniter 4, PHP 8.2+
* **Database:** MySQL / MariaDB
* **DevOps:** Docker, Docker Compose

## 🏗️ Project Structure
* **`/front`**: Angular source code, components, services, and routing.
* **`/back`**: CodeIgniter 4 MVC architecture, API controllers, and environment configurations.
* **`/BBDD`**: Initial SQL dump files for database provisioning.
* **`docker-compose.yml`**: Container orchestration and network mapping rules.

---

# 🎾 Gestión de Club de Tenis - Aplicación Full-Stack

Esta es una aplicación full-stack integral diseñada para gestionar las operaciones de un Club de Tenis. Construida bajo una arquitectura desacoplada, cuenta con un frontend moderno (SPA) que se comunica con una API RESTful robusta en el backend, todo ello orquestado mediante contenedores Docker aislados para un despliegue sin fricciones.

## 🛠️ Funcionalidades
* **Arquitectura Desacoplada:** Separación limpia de responsabilidades utilizando **Angular** para el frontend y **CodeIgniter 4 (PHP)** para el backend, garantizando escalabilidad y mantenimiento independiente.
* **Entorno Contenerizado:** Contenerización completa de la infraestructura (Node.js, PHP/Apache y MariaDB) mediante `docker-compose`, asegurando un despliegue libre de conflictos de dependencias en cualquier máquina.
* **Estrategia de Despliegue Dual:** Diseñado con un enfoque a prueba de fallos. Soporta tanto el despliegue automatizado por contenedores (Docker) como la ejecución en servidores de desarrollo nativos (XAMPP + Node).
* **Control de Acceso Basado en Roles (RBAC):** Autenticación segura y niveles de autorización diferenciados para Administradores (gestión total) y Usuarios (reservas y consultas).
* **Diseño de Base de Datos Relacional:** Esquema SQL optimizado y gestionado a través de phpMyAdmin, controlando las relaciones complejas entre socios, pistas y reservas.

## 📦 Requisitos previos
* **Docker Desktop** (Virtualización activada) y **Docker Compose**.
* *Alternativa (Despliegue Nativo):* XAMPP (Apache + MySQL), Node.js (v20+), PHP 8.2+.

## 🚀 Instalación y Configuración (Método Docker)
1. Clonar el repositorio:
   ```bash
   git clone [https://github.com/josigmar/TennisClubManagement.git](https://github.com/josigmar/TennisClubManagement.git)
   ```
2. Navegar a la carpeta raíz:
   ```bash
   cd TennisClubManagement
   ```
3. Construir y levantar los contenedores:
   ```bash
   docker-compose up -d --build
   ```
4. Acceder a la aplicación:
   * **Frontend (Web):** http://localhost:4200
   * **Backend (API):** http://localhost:8080

<details>
<summary><b>⚙️ Alternativa: Despliegue Nativo (XAMPP + Node.js)</b></summary>
<br>

1. **Base de Datos:** Importar el archivo `BBDD/josemanuelsantamargarita_tfc.sql` en phpMyAdmin.
2. **Backend:** Mover `front/back/` a la carpeta `htdocs` de XAMPP. Asegurar que `.env` tiene `database.default.hostname = localhost`. Ejecutar `php spark serve`.
3. **Frontend:** Abrir terminal en `front/`, ejecutar `npm install` y luego `ng serve`.

</details>

## 💻 Tecnologías utilizadas
* **Frontend:** Angular, Node.js
* **Backend:** CodeIgniter 4, PHP 8.2+
* **Base de Datos:** MySQL / MariaDB
* **DevOps:** Docker, Docker Compose

## 🏗️ Estructura del Proyecto
* **`/front`**: Código fuente de Angular, componentes, servicios y enrutamiento.
* **`/back`**: Arquitectura MVC de CodeIgniter 4, controladores API y variables de entorno.
* **`/BBDD`**: Archivos de volcado SQL iniciales para la provisión de datos.
* **`docker-compose.yml`**: Reglas de orquestación de contenedores y mapeo de puertos.

---

Developed by **Jose Santamargarita** 🔗 [GitHub Profile](https://github.com/josigmar) | 👔 [LinkedIn Profile](https://www.linkedin.com/in/jose-manuel-santamargarita-perez-3a786238b/)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jose-manuel-santamargarita-perez-3a786238b/)

*2026*