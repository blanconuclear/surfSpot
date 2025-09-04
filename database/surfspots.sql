-- SQL Dump - SurfSpots
-- Version: 1.0
-- Generado a partir de phpMyAdmin
-- Compatible con MySQL 8+
-- Base de datos: surfspots

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

SET NAMES utf8mb4;

-- --------------------------------------------------------
-- Tabla: comments
-- --------------------------------------------------------

CREATE TABLE `comments` (
  `id` int NOT NULL,
  `user_id` int NOT NULL,
  `spot_id` int NOT NULL,
  `comment` text NOT NULL,
  `rating` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `comments` (`id`, `user_id`, `spot_id`, `comment`, `rating`, `created_at`) VALUES
(30, 11, 98, 'Muy buena playa para surfear, olas consistentes todo el año.', 5, '2025-08-11 11:39:59'),
(31, 11, 99, 'Ambiente surfero muy agradable.', 4, '2025-08-11 11:39:59'),
(32, 11, 100, 'Olas potentes, no apta para principiantes.', 4, '2025-08-11 11:39:59'),
(33, 11, 101, 'Increíble para surfistas avanzados.', 5, '2025-08-11 11:39:59'),
(34, 11, 102, 'Buenas olas y fácil acceso.', 4, '2025-08-11 11:39:59'),
(35, 17, 103, 'Lugar tranquilo con olas muy divertidas.', 5, '2025-08-11 11:39:59'),
(36, 17, 104, 'Ideal para surfear en verano.', 4, '2025-08-11 11:39:59'),
(37, 17, 105, 'Olas rápidas y retadoras.', 4, '2025-08-11 11:39:59'),
(38, 17, 106, 'Perfecto para pasar el día en familia.', 5, '2025-08-11 11:39:59'),
(39, 17, 107, 'Ola izquierda espectacular.', 5, '2025-08-11 11:39:59'),
(40, 18, 108, 'Muy buena para aprender y mejorar técnica.', 4, '2025-08-11 11:39:59'),
(41, 18, 109, 'Rompe bien con marejada del norte.', 5, '2025-08-11 11:39:59'),
(42, 18, 110, 'Playa amplia, buenas olas con viento favorable.', 4, '2025-08-11 11:39:59'),
(43, 18, 111, 'Olas suaves, spot relajado.', 3, '2025-08-11 11:39:59'),
(44, 18, 112, 'Perfecta en otoño e invierno.', 5, '2025-08-11 11:39:59'),
(45, 19, 98, 'La mejor playa de Galicia para mí.', 5, '2025-08-11 11:39:59'),
(46, 19, 99, 'Competencias internacionales cada año.', 4, '2025-08-11 11:39:59'),
(47, 19, 100, 'Potencia y constancia, ideal para expertos.', 5, '2025-08-11 11:39:59'),
(48, 19, 101, 'Corrientes fuertes, cuidado si no tienes experiencia.', 4, '2025-08-11 11:39:59'),
(49, 19, 102, 'Spot con muy buen ambiente local.', 4, '2025-08-11 11:39:59'),
(50, 20, 103, 'Arena limpia y olas constantes.', 5, '2025-08-11 11:39:59'),
(51, 20, 104, 'Siempre hay gente, pero las olas valen la pena.', 4, '2025-08-11 11:39:59'),
(52, 20, 105, 'Olas rápidas, recomendadas para nivel medio.', 4, '2025-08-11 11:39:59'),
(53, 20, 106, 'Hermoso paisaje y buenas olas.', 5, '2025-08-11 11:39:59'),
(54, 20, 107, 'Mítica ola izquierda, imperdible.', 5, '2025-08-11 11:39:59'),
(55, 21, 108, 'Muy concurrida, pero excelente para surf.', 4, '2025-08-11 11:39:59'),
(56, 21, 109, 'Varias rompientes, buena opción todo el año.', 5, '2025-08-11 11:39:59'),
(57, 21, 110, 'Olas suaves y fáciles, ideal para empezar.', 3, '2025-08-11 11:39:59'),
(58, 21, 111, 'Playita tranquila cerca de Valencia.', 4, '2025-08-11 11:39:59'),
(59, 21, 112, 'De mis spots favoritos en Andalucía.', 5, '2025-08-11 11:39:59');

-- --------------------------------------------------------
-- Tabla: favorites
-- --------------------------------------------------------

CREATE TABLE `favorites` (
  `id` int NOT NULL,
  `user_id` int NOT NULL,
  `spot_id` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `favorites` (`id`, `user_id`, `spot_id`, `created_at`) VALUES
(70, 17, 99, '2025-08-11 11:37:45'),
(71, 17, 100, '2025-08-11 11:37:45'),
(72, 18, 101, '2025-08-11 11:37:45'),
(73, 18, 102, '2025-08-11 11:37:45'),
(74, 18, 103, '2025-08-11 11:37:45'),
(76, 19, 105, '2025-08-11 11:37:45'),
(77, 19, 106, '2025-08-11 11:37:45'),
(78, 20, 107, '2025-08-11 11:37:45'),
(79, 20, 108, '2025-08-11 11:37:45'),
(80, 20, 109, '2025-08-11 11:37:45'),
(81, 11, 110, '2025-08-11 11:37:45'),
(82, 21, 111, '2025-08-11 11:37:45'),
(83, 11, 112, '2025-08-11 11:37:45'),
(84, 11, 104, '2025-08-12 11:05:19'),
(90, 11, 106, '2025-08-14 11:22:27'),
(91, 11, 98, '2025-08-14 11:24:57');

-- --------------------------------------------------------
-- Tabla: spots
-- --------------------------------------------------------

CREATE TABLE `spots` (
  `id` int NOT NULL,
  `user_id` int NOT NULL,
  `name` varchar(100) NOT NULL,
  `region` varchar(100) DEFAULT NULL,
  `description` text,
  `latitude` decimal(10,7) NOT NULL,
  `longitude` decimal(10,7) NOT NULL,
  `marea` varchar(100) DEFAULT NULL,
  `viento` varchar(100) DEFAULT NULL,
  `fondo` varchar(100) DEFAULT NULL,
  `swell` varchar(100) DEFAULT NULL,
  `dificultad` varchar(100) DEFAULT NULL,
  `acceso` varchar(100) DEFAULT NULL,
  `fotos` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `creator_rating` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `spots` (`id`, `user_id`, `name`, `region`, `description`, `latitude`, `longitude`, `marea`, `viento`, `fondo`, `swell`, `dificultad`, `acceso`, `fotos`, `created_at`, `creator_rating`) VALUES
(98, 17, 'Playa de Razo', 'Galicia', 'Playa muy popular para surfistas de todos los niveles.', 43.2584000, -8.7519000, 'Media', 'Norte', 'Arena', '1-3m', 'Media', 'Fácil', 'uploads/wave2.jpg', '2025-08-11 11:35:09', 5),
(99, 17, 'Playa de Pantín', 'Galicia', 'Famosa por el Pantín Classic, olas consistentes todo el año.', 43.6289000, -8.0428000, 'Media', 'Noroeste', 'Arena', '1-4m', 'Alta', 'Media', 'uploads/wave5.jpg', '2025-08-11 11:35:09', 5),
(100, 17, 'Playa de Doniños', 'Galicia', 'Extensa playa con olas potentes y entorno natural.', 43.5091000, -8.3011000, 'Media', 'Noroeste', 'Arena', '1-3m', 'Alta', 'Media', 'uploads/wave1.jpg', '2025-08-11 11:35:09', 4),
(101, 18, 'Playa de Rodiles', 'Asturias', 'Olas largas y potentes, ideal para surfistas experimentados.', 43.5392000, -5.3623000, 'Baja', 'Oeste', 'Arena', '1-4m', 'Alta', 'Media', 'uploads/wave1.jpg', '2025-08-11 11:35:09', 4),
(102, 18, 'Playa de Salinas', 'Asturias', 'Playa urbana con olas consistentes y gran ambiente surfero.', 43.5786000, -5.9631000, 'Media', 'Norte', 'Arena', '1-3m', 'Media', 'Fácil', 'uploads/wave2.jpg', '2025-08-11 11:35:09', 4),
(103, 18, 'Playa de Xagó', 'Asturias', 'Spot amplio con olas potentes y fondo de arena.', 43.6235000, -5.9024000, 'Media', 'Norte', 'Arena', '1-3m', 'Media', 'Media', 'uploads/wave5.jpg', '2025-08-11 11:35:09', 4),
(104, 19, 'Playa de Somo', 'Cantabria', 'Extensa playa con olas consistentes todo el año.', 43.4495000, -3.7495000, 'Media', 'Norte', 'Arena', '1-3m', 'Media', 'Fácil', 'uploads/wave5.jpg', '2025-08-11 11:35:09', 5),
(105, 19, 'Playa de Los Locos', 'Cantabria', 'Olas rápidas y potentes, ideal para surfistas experimentados.', 43.4251000, -3.9934000, 'Media', 'Norte', 'Arena y roca', '1-3m', 'Alta', 'Media', 'uploads/wave5.jpg', '2025-08-11 11:35:09', 4),
(106, 19, 'Playa de Berria', 'Cantabria', 'Olas largas y fondo de arena, perfecta para todos los niveles.', 43.4543000, -3.4769000, 'Media', 'Norte', 'Arena', '1-2m', 'Media', 'Fácil', 'uploads/wave1.jpg', '2025-08-11 11:35:09', 4),
(107, 20, 'Mundaka', 'País Vasco', 'Famosa por su ola izquierda, una de las mejores de Europa.', 43.4086000, -2.6967000, 'Alta', 'Noroeste', 'Arena y roca', '1-4m', 'Alta', 'Media', 'uploads/wave1.jpg', '2025-08-11 11:35:09', 5),
(108, 20, 'Playa de Zarautz', 'País Vasco', 'Playa muy concurrida, perfecta para todos los niveles.', 43.2841000, -2.1703000, 'Media', 'Norte', 'Arena', '1-3m', 'Baja', 'Fácil', 'uploads/wave2.jpg', '2025-08-11 11:35:09', 4),
(109, 20, 'Playa de Sopelana', 'País Vasco', 'Olas consistentes y varias rompientes, apta para todos.', 43.3798000, -2.9837000, 'Media', 'Norte', 'Arena', '1-2m', 'Media', 'Fácil', 'uploads/wave2.jpg', '2025-08-11 11:35:09', 4),
(110, 21, 'Playa de Castelldefels', 'Cataluña', 'Playa amplia con olas suaves, buena para principiantes.', 41.2667000, 1.9700000, 'Media', 'Este', 'Arena', '0.5-1.5m', 'Baja', 'Fácil', 'uploads/wave5.jpg', '2025-08-11 11:35:09', 3),
(111, 21, 'Playa de El Saler', 'Comunidad Valenciana', 'Spot tranquilo con olas pequeñas y consistentes.', 39.3833000, -0.3333000, 'Baja', 'Este', 'Arena', '0.5-1m', 'Baja', 'Fácil', 'uploads/wave1.jpg', '2025-08-11 11:35:09', 3),
(112, 21, 'Playa de El Palmar', 'Andalucía', 'Spot muy popular, buenas olas en otoño e invierno.', 36.2140000, -6.0566000, 'Media', 'Oeste', 'Arena', '1-3m', 'Media', 'Fácil', 'uploads/wave2.jpg', '2025-08-11 11:35:09', 5),
(129, 17, 'Playa de A Lanzada', 'Galicia', 'Playa muy larga y abierta, con olas consistentes y espacio de sobra.', 42.4469000, -8.8863000, 'Media', 'Noroeste', 'Arena', '1-3m', 'Media', 'Fácil', 'uploads/wave1.jpg', '2025-08-15 06:56:08', 4),
(130, 18, 'Playa de Vega', 'Asturias', 'Spot amplio con olas potentes y entorno natural protegido.', 43.4963000, -5.1105000, 'Media', 'Norte', 'Arena', '1-3m', 'Media', 'Media', 'uploads/wave2.jpg', '2025-08-15 06:56:08', 4),
(131, 19, 'Playa de San Vicente de la Barquera', 'Cantabria', 'Ideal para todos los niveles, con picos repartidos a lo largo de la playa.', 43.3852000, -4.3956000, 'Media', 'Norte', 'Arena', '1-2.5m', 'Baja', 'Fácil', 'uploads/wave5.jpg', '2025-08-15 06:56:08', 4),
(132, 20, 'Playa de Orrúa', 'País Vasco', 'Spot menos concurrido, con olas rápidas y fondo mixto.', 43.4178000, -2.7364000, 'Media', 'Norte', 'Arena y roca', '1-2m', 'Alta', 'Media', 'uploads/wave1.jpg', '2025-08-15 06:56:08', 4),
(133, 21, 'Playa de Zahara de los Atunes', 'Andalucía', 'Gran playa con olas divertidas, especialmente en otoño.', 36.1364000, -5.8389000, 'Media', 'Oeste', 'Arena', '1-2.5m', 'Media', 'Fácil', 'uploads/wave2.jpg', '2025-08-15 06:56:08', 4),
(134, 17, 'Playa de Carnota', 'Galicia', 'Una de las playas más largas de Galicia, con olas suaves y paisaje impresionante.', 42.8220000, -9.0870000, 'Media', 'Oeste', 'Arena', '0.5-2m', 'Baja', 'Fácil', 'uploads/wave5.jpg', '2025-08-15 06:56:08', 3),
(135, 18, 'Playa de Andrín', 'Asturias', 'Pequeña cala con olas potentes, ideal con marea media.', 43.4172000, -4.7592000, 'Media', 'Norte', 'Arena y roca', '1-3m', 'Alta', 'Media', 'uploads/wave1.jpg', '2025-08-15 06:56:08', 4),
(136, 19, 'Playa de Liencres', 'Cantabria', 'Extensa playa con múltiples picos y ambiente surfero.', 43.4550000, -3.9630000, 'Media', 'Noroeste', 'Arena', '1-3m', 'Media', 'Fácil', 'uploads/wave2.jpg', '2025-08-15 06:56:08', 4),
(137, 20, 'Playa de Sopela Norte', 'País Vasco', 'Zona menos concurrida de Sopelana, olas rápidas y potentes.', 43.3850000, -2.9840000, 'Media', 'Norte', 'Arena', '1-2m', 'Alta', 'Media', 'uploads/wave5.jpg', '2025-08-15 06:56:08', 4),
(138, 21, 'Playa de Los Lances', 'Andalucía', 'Gran playa en Tarifa, famosa por el viento y olas para surf y kite.', 36.0155000, -5.6091000, 'Media', 'Oeste', 'Arena', '1-3m', 'Media', 'Fácil', 'uploads/wave1.jpg', '2025-08-15 06:56:08', 4);

-- --------------------------------------------------------
-- Tabla: users
-- --------------------------------------------------------

CREATE TABLE `users` (
  `id` int NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','moderator') DEFAULT 'user',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role`, `created_at`) VALUES
(11, 'efren', 'azak4@hotmail.com', '$2y$10$PVvgqjOrLTb28AqJIKNWZe.B.v0AjijOXJ1hZGfTsj6wvfLE63jJS', 'moderator', '2025-04-23 19:32:46'),
(17, 'Laura', 'laura@gmail.com', '$2y$10$PVvgqjOrLTb28AqJIKNWZe.B.v0AjijOXJ1hZGfTsj6wvfLE63jJS', 'user', '2025-08-11 11:30:20'),
(18, 'Andrés', 'andres@hotmail.com', '$2y$10$PVvgqjOrLTb28AqJIKNWZe.B.v0AjijOXJ1hZGfTsj6wvfLE63jJS', 'user', '2025-08-11 11:30:20'),
(19, 'Sofía', 'sofia@gmail.com', '$2y$10$PVvgqjOrLTb28AqJIKNWZe.B.v0AjijOXJ1hZGfTsj6wvfLE63jJS', 'user', '2025-08-11 11:30:20'),
(20, 'Daniel', 'daniel@hotmail.com', '$2y$10$PVvgqjOrLTb28AqJIKNWZe.B.v0AjijOXJ1hZGfTsj6wvfLE63jJS', 'user', '2025-08-11 11:30:20'),
(21, 'Patricia', 'patricia@gmail.com', '$2y$10$PVvgqjOrLTb28AqJIKNWZe.B.v0AjijOXJ1hZGfTsj6wvfLE63jJS', 'user', '2025-08-11 11:30:20'),
(25, 'otto', 'otto@gmail.com', '$2y$10$WQ3NY.LXeBqhg0zBozBYhO3rPIjReSgx7MbDeH98KY32SmmlMsnAa', 'user', '2025-08-12 15:24:11');

-- --------------------------------------------------------
-- Índices
-- --------------------------------------------------------

ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `spot_id` (`spot_id`);

ALTER TABLE `favorites`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_id` (`user_id`,`spot_id`),
  ADD KEY `spot_id` (`spot_id`);

ALTER TABLE `spots`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

-- --------------------------------------------------------
-- AUTO_INCREMENT
-- --------------------------------------------------------

ALTER TABLE `comments`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

ALTER TABLE `favorites`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=92;

ALTER TABLE `spots`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=139;

ALTER TABLE `users`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

-- --------------------------------------------------------
-- Foreign Keys
-- --------------------------------------------------------

ALTER TABLE `comments`
  ADD CONSTRAINT `comments_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `comments_ibfk_2` FOREIGN KEY (`spot_id`) REFERENCES `spots` (`id`) ON DELETE CASCADE;

ALTER TABLE `favorites`
  ADD CONSTRAINT `favorites_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `favorites_ibfk_2` FOREIGN KEY (`spot_id`) REFERENCES `spots` (`id`) ON DELETE CASCADE;

ALTER TABLE `spots`
  ADD CONSTRAINT `spots_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

COMMIT;

