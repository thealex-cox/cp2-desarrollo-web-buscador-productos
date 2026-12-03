// server.js - Backend: recibe la búsqueda, la valida, consulta la BD y responde en JSON.
const express = require('express');
const path = require('node:path');
const db = require('./db');

const app = express();
const PUERTO = process.env.PORT || 3000;

// 1) Sirve el frontend (HTML, CSS y JS) desde la carpeta /public
app.use(express.static(path.join(__dirname, '..', 'public')));

// 2) Endpoint de la API: GET /api/productos?q=termino
app.get('/api/productos', (req, res) => {
  const termino = String(req.query.q || '').trim();
  console.log(`[${new Date().toLocaleTimeString()}] GET /api/productos?q=${termino}`);

  // 3) Validación: el término es obligatorio y tiene un tamaño razonable
  if (termino.length < 2) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Escribe al menos 2 caracteres para buscar.'
    });
  }
  if (termino.length > 50) {
    return res.status(400).json({ ok: false, mensaje: 'El término es demasiado largo.' });
  }

  // 4) Consulta parametrizada (evita inyección SQL) sobre el catálogo
  const consulta = db.prepare(`
    SELECT id, nombre, categoria, precio, stock, imagen
    FROM productos
    WHERE nombre LIKE ? OR categoria LIKE ?
    ORDER BY precio ASC
  `);
  const patron = `%${termino}%`;
  const resultados = consulta.all(patron, patron);

  console.log(`   -> ${resultados.length} coincidencia(s) encontradas`);

  // 5) Respuesta al frontend en formato JSON
  res.json({ ok: true, termino, total: resultados.length, resultados });
});

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
});
