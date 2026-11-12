CREATE DATABASE IF NOT EXISTS tareas_react
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE tareas_react;

CREATE TABLE IF NOT EXISTS tareas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT NULL,
    prioridad ENUM('baja', 'media', 'alta') NOT NULL DEFAULT 'media',
    completada BOOLEAN NOT NULL DEFAULT FALSE,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tareas (titulo, descripcion, prioridad, completada) VALUES
    ('Instalar Node y MySQL', 'Verificar las versiones desde la terminal', 'alta', TRUE),
    ('Crear el proyecto con Vite', NULL, 'media', FALSE),
    ('Leer sobre componentes', 'Props, estado y efectos', 'baja', FALSE);
