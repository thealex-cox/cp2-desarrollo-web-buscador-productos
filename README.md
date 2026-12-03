# TecnoShop – Buscador de productos (CP2 Desarrollo Web)

Aplicación web de ejemplo que sigue **una sola acción del usuario de principio a fin: buscar un producto**.

- **Frontend** (`public/`): HTML + CSS + JavaScript. Captura el término escrito, envía la solicitud con `fetch` y dibuja las tarjetas con los resultados.
- **Backend** (`src/server.js`): Node.js + Express. Expone la API `GET /api/productos?q=termino`, valida el término y consulta la base de datos.
- **Base de datos** (`src/db.js`): SQLite (módulo `node:sqlite`). Tabla `productos` con un catálogo de ejemplo.

## Requisitos
- Node.js 22.13 o superior (incluye `node:sqlite`).

## Cómo ejecutar
```bash
npm install
npm start
```
Abrir http://localhost:3000 y buscar, por ejemplo, `laptop`, `audio` o `monitor`.

## Flujo de la información
```
Usuario ──escribe "laptop"──▶ Frontend (app.js)
Frontend ──GET /api/productos?q=laptop──▶ Backend (Express)
Backend ──SELECT ... WHERE nombre LIKE '%laptop%'──▶ SQLite
SQLite ──filas coincidentes──▶ Backend
Backend ──JSON {ok, total, resultados}──▶ Frontend
Frontend ──tarjetas de productos──▶ Pantalla
```

## Autor
Alex Ricardo Chica Cox – Ingeniería en Software, 8.º semestre "A1" – UNEMI
