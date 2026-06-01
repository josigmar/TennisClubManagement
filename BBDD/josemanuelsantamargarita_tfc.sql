-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost
-- Tiempo de generación: 31-05-2026 a las 20:39:01
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `josemanuelsantamargarita_tfc`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `noticias`
--

CREATE TABLE `noticias` (
  `id_noticia` int(11) NOT NULL,
  `titulo` varchar(255) NOT NULL,
  `cuerpo` text NOT NULL,
  `imagen` varchar(255) DEFAULT 'default-news.png',
  `fecha` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `noticias`
--

INSERT INTO `noticias` (`id_noticia`, `titulo`, `cuerpo`, `imagen`, `fecha`) VALUES
(1, 'Clases de verano', '¡Ya están disponibles las clases de verano! Disfruta de un curso intensivo durante los meses de Junio y Julio donde podrás mejorar tu juego de forma espectacular.\n\nLas clases se organizan por niveles e incluyen sesiones diarias de físico, estrategia y técnica. Las plazas son limitadas así que ¡No tardes en apuntarte!', 'noticia03.png', '2026-05-30 10:47:56'),
(2, 'Torneo de fin de curso', 'Para despedir el curso 2025/2026 antes del verano se va a celebrar un torneo entre los alumnos.\n\nEl torneo tendrá fase de liga eliminatoria y cuadro final, y habrá trofeo y merienda para los finalistas. ¡Inscríbete ya y no pierdas tu plaza!', 'noticia02.png', '2026-05-30 11:09:09'),
(4, 'Nuevas pistas', '¡Vuelve a estar disponible la pista 1!\n\nEsta pista de superficie dura ha sido completamente reformada. Su superficie reparada, nueva red y nuevas vallas más altas para evitar perder pelotas en el descampado adyacente la convierten en una delicia para jugar.', 'noticia01.png', '2026-05-30 12:15:01');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pistas`
--

CREATE TABLE `pistas` (
  `id_pista` int(10) NOT NULL,
  `nombre_pista` varchar(50) NOT NULL,
  `superficie` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

--
-- Volcado de datos para la tabla `pistas`
--

INSERT INTO `pistas` (`id_pista`, `nombre_pista`, `superficie`) VALUES
(1, 'Pista 1', 'Dura'),
(2, 'Pista 2', 'Tierra batida'),
(4, 'Pista 3', 'Hierba');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `poblaciones`
--

CREATE TABLE `poblaciones` (
  `id_poblacion` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `cp` varchar(10) NOT NULL,
  `provincia` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `poblaciones`
--

INSERT INTO `poblaciones` (`id_poblacion`, `nombre`, `cp`, `provincia`) VALUES
(1, 'Madrid Centro', '28001', 'Madrid'),
(2, 'Alcobendas', '28100', 'Madrid'),
(3, 'Barcelona Eixample', '08001', 'Barcelona'),
(4, 'Valencia Ciutat Vella', '46001', 'Valencia'),
(5, 'Mislata', '46500', 'Valencia'),
(6, 'Sevilla Santa Cruz', '41004', 'Sevilla'),
(7, 'Bilbao Abando', '48001', 'Vizcaya');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reservas`
--

CREATE TABLE `reservas` (
  `id_reserva` int(10) NOT NULL,
  `id_usuario` int(10) NOT NULL,
  `id_pista` int(10) NOT NULL,
  `fecha` date NOT NULL,
  `hora_inicio` time NOT NULL,
  `hora_fin` time NOT NULL,
  `estado_reserva` enum('activa','cancelada','vencida') NOT NULL DEFAULT 'activa',
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

--
-- Volcado de datos para la tabla `reservas`
--

INSERT INTO `reservas` (`id_reserva`, `id_usuario`, `id_pista`, `fecha`, `hora_inicio`, `hora_fin`, `estado_reserva`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 2, 1, '2026-05-28', '10:15:00', '11:15:00', 'cancelada', '2026-05-28 08:14:27', '2026-05-28 22:33:41', NULL),
(5, 2, 2, '2026-05-29', '09:14:00', '12:14:00', 'cancelada', '2026-05-29 07:14:51', '2026-05-29 10:42:21', '2026-05-29 10:42:21'),
(12, 2, 2, '2026-06-07', '20:00:00', '21:00:00', 'cancelada', '2026-05-29 20:29:02', '2026-05-31 19:25:15', '2026-05-31 19:25:15'),
(13, 22, 1, '2026-06-08', '20:00:00', '21:30:00', 'cancelada', '2026-05-29 20:29:48', '2026-05-30 16:04:12', '2026-05-30 16:04:12'),
(14, 20, 2, '2026-06-02', '10:00:00', '12:00:00', 'activa', '2026-05-29 23:51:34', '2026-05-30 16:03:08', NULL),
(16, 2, 2, '2026-06-03', '11:30:00', '14:00:00', 'activa', '2026-05-30 00:10:48', '2026-05-30 16:03:46', NULL),
(17, 21, 2, '2026-06-05', '16:00:00', '18:00:00', 'cancelada', '2026-05-30 01:34:11', '2026-05-31 19:38:18', '2026-05-31 19:38:18'),
(18, 23, 2, '2026-06-05', '12:30:00', '13:30:00', 'cancelada', '2026-05-30 15:59:46', '2026-05-31 19:55:00', '2026-05-31 19:55:00'),
(19, 2, 1, '2026-05-30', '16:30:00', '17:30:00', 'cancelada', '2026-05-30 16:06:39', '2026-05-30 22:54:55', '2026-05-30 22:54:55'),
(21, 20, 1, '2026-05-31', '17:00:00', '18:00:00', 'vencida', '2026-05-31 18:33:03', '2026-05-31 18:33:44', NULL),
(26, 20, 2, '2026-06-05', '12:30:00', '13:00:00', 'cancelada', '2026-05-31 19:39:08', '2026-05-31 19:44:13', '2026-05-31 19:44:13'),
(27, 22, 4, '2026-06-04', '11:00:00', '12:00:00', 'cancelada', '2026-05-31 19:45:14', '2026-05-31 19:54:50', NULL),
(28, 34, 1, '2026-05-31', '20:30:00', '22:00:00', 'cancelada', '2026-05-31 19:52:52', '2026-05-31 19:53:20', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id_usuario` int(10) NOT NULL,
  `rol` enum('admin','user') NOT NULL DEFAULT 'user',
  `nombre` varchar(50) NOT NULL,
  `apellido_1` varchar(50) NOT NULL,
  `apellido_2` varchar(50) DEFAULT NULL,
  `direccion` varchar(150) NOT NULL,
  `id_poblacion` int(11) DEFAULT NULL,
  `telefono` varchar(20) NOT NULL,
  `nif` varchar(15) NOT NULL,
  `iban` varchar(34) NOT NULL,
  `fecha_nacimiento` date NOT NULL,
  `genero` enum('masculino','femenino','otro') NOT NULL,
  `nivel_tenis` enum('tenis base','pre-competicion','competicion') NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `acepta_privacidad` tinyint(1) NOT NULL,
  `fecha_aceptacion` date NOT NULL,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_520_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id_usuario`, `rol`, `nombre`, `apellido_1`, `apellido_2`, `direccion`, `id_poblacion`, `telefono`, `nif`, `iban`, `fecha_nacimiento`, `genero`, `nivel_tenis`, `email`, `password`, `acepta_privacidad`, `fecha_aceptacion`, `created_at`, `updated_at`, `deleted_at`) VALUES
(2, 'user', 'Test1', 'Prueba', 'Borrar', 'Calle 1', 5, '111111111', '11111111G', 'ES11 1111 1111 1111 1111', '1991-01-01', 'masculino', 'pre-competicion', 'test1@test.com', '$2y$10$MC26i6TqBoTLMRwPpWi72uRYjxuGqOe.0Ru9RGuw1a28i6Ax/4noi', 1, '2026-05-28', '2026-05-28 07:41:01', '2026-05-31 19:56:47', NULL),
(20, 'user', 'Test2', 'Prueba', 'Borrar', 'C/dos', 6, '622222222', '22222222I', 'ES22', '2012-02-02', 'otro', 'pre-competicion', 'test2@test.com', '$2y$10$R7UPKWgGaBygSa8R6v1/BOCnSQOwLGAEhZForKkTbvrBnyixoGd6S', 1, '2026-05-29', '2026-05-29 20:39:59', '2026-05-29 20:39:59', NULL),
(21, 'user', 'Test3', 'Prueba', 'Borrar', 'C/tres', 3, '633333333', '33333333L', 'ES33', '2003-03-03', 'femenino', 'competicion', 'test3@test.com', '$2y$10$TWb1iy2vpA3uqrWEtOteTe5IbCGX.ihHQMQ8vQr1b5bgRvgmoUyqG', 1, '2026-05-29', '2026-05-29 20:43:19', '2026-05-29 20:43:19', NULL),
(22, 'user', 'Test4', 'Prueba', 'Borrar', 'C/cuatro', 2, '644444444', '44444444G', 'ES44', '1974-04-04', 'masculino', 'competicion', 'test4@test.com', '$2y$10$6.tzoDrRoFvVVQ5c/sS/HuKz/fo9VEIbk8nqVxjZtgWB2F0zAaUe.', 1, '2026-05-29', '2026-05-29 20:48:02', '2026-05-30 00:11:22', NULL),
(23, 'user', 'Test5', 'Prueba', 'Borrar', 'C/cinco', 6, '655555555', '55555555B', 'ES55', '1995-05-05', 'femenino', 'tenis base', 'test5@test.com', '$2y$10$HfVIh9YlRoz/i48Qyds2tudJP5UskOfwsYCp3FtJEXAMv8cWdsDCa', 1, '2026-05-29', '2026-05-29 20:49:30', '2026-05-30 16:00:57', NULL),
(27, 'admin', 'Administrador', 'General', '', 'Dirección', 4, '666666666', '00000000M', 'ES00', '2026-05-31', 'otro', 'competicion', 'admin@admin.com', '$2y$10$erh03u.Jippjne/fPRjTpuF8kUIBPbmGeEMN3BjphtNHPb0Kf/uAa', 1, '2026-05-31', '2026-05-31 18:30:20', '2026-05-31 18:30:45', NULL),
(34, 'user', 'borrar', 'borrar', 'borrar', 'borrar', 1, 'borrar', 'borrar', 'ES00', '2026-05-31', 'otro', 'pre-competicion', 'borrar@borrar.com', '$2y$10$rxYpcd.1ZVGbxII2mFMMZunjUq3X98xcXxgPGBuoi0gSKyzHpEyiK', 1, '2026-05-31', '2026-05-31 19:51:59', '2026-05-31 19:53:20', '2026-05-31 19:53:20');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `noticias`
--
ALTER TABLE `noticias`
  ADD PRIMARY KEY (`id_noticia`);

--
-- Indices de la tabla `pistas`
--
ALTER TABLE `pistas`
  ADD PRIMARY KEY (`id_pista`);

--
-- Indices de la tabla `poblaciones`
--
ALTER TABLE `poblaciones`
  ADD PRIMARY KEY (`id_poblacion`);

--
-- Indices de la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD PRIMARY KEY (`id_reserva`),
  ADD KEY `id_usuario` (`id_usuario`),
  ADD KEY `id_pista` (`id_pista`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `NIF` (`nif`),
  ADD UNIQUE KEY `E-mail` (`email`),
  ADD KEY `fk_usuario_poblacion` (`id_poblacion`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `noticias`
--
ALTER TABLE `noticias`
  MODIFY `id_noticia` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `pistas`
--
ALTER TABLE `pistas`
  MODIFY `id_pista` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de la tabla `poblaciones`
--
ALTER TABLE `poblaciones`
  MODIFY `id_poblacion` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `reservas`
--
ALTER TABLE `reservas`
  MODIFY `id_reserva` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id_usuario` int(10) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD CONSTRAINT `fk_reservas_pistas` FOREIGN KEY (`id_pista`) REFERENCES `pistas` (`id_pista`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_reservas_usuario` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD CONSTRAINT `fk_usuario_poblacion` FOREIGN KEY (`id_poblacion`) REFERENCES `poblaciones` (`id_poblacion`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
