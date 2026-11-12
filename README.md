# Sistema de Gestión de Tareas

Aplicación web para administrar tareas, desarrollada con React, Node.js, Express y MySQL.

## Tecnologías utilizadas

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express
- MySQL
- mysql2

## Funcionalidades

- Listar tareas almacenadas en MySQL.
- Crear nuevas tareas.
- Marcar tareas como completadas o pendientes.
- Eliminar tareas individuales.
- Eliminar todas las tareas completadas.
- Filtrar tareas por estado.
- Ordenar tareas según su prioridad.
- Mostrar el progreso de tareas completadas y pendientes.

## Estructura del proyecto

React/
├── tareas-api/
│   ├── database/
│   ├── src/
│   └── package.json
│
├── tareas-web/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md


## Requisitos

- Node.js
- npm
- MySQL
- Un cliente para administrar la base de datos (por ejemplo, DBeaver).

## Configuración de la base de datos

1. Iniciar el servidor MySQL.
2. Abrir el archivo SQL ubicado en tareas-api/database/.
3. Ejecutar el script para crear la base de datos y la tabla.

Base de datos: tareas_react

Tabla principal: tareas

## Configuración del backend

Ingresar a la carpeta:

cd tareas-api

Instalar dependencias:

npm install

Configurar el archivo .env con los datos de conexión a MySQL.

Ejemplo:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=TU_PASSWORD
DB_NAME=tareas_react
DB_PORT=3306
FRONTEND_URL=http://localhost:5173

Iniciar el servidor:

npm start

Servidor: http://localhost:3000

## Configuración del frontend

Ingresar a la carpeta:

cd tareas-web

Instalar dependencias:

npm install

Configurar el archivo .env:

VITE_API_URL=http://localhost:3000/api

Iniciar la aplicación:

npm run dev

Aplicación: http://localhost:5173

## API REST

| Método |            Ruta            |        Descripción       |
|--------|----------------------------|--------------------------|
| GET    | /api/tareas                | Obtener todas las tareas |
| GET    | /api/tareas/:id            | Obtener una tarea        |
| POST   | /api/tareas                | Crear una tarea          |
| PUT    | /api/tareas/:id            | Actualizar una tarea     |
| PATCH  | /api/tareas/:id/completada | Cambiar su estado        |
| DELETE | /api/tareas/:id            | Eliminar una tarea       |

## Importante

Los archivos .env contienen configuraciones y credenciales privadas. No deben subirse a GitHub.