// db.js - Capa de datos: crea la base SQLite y carga un catálogo de ejemplo.
const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

const db = new DatabaseSync(path.join(__dirname, '..', 'tienda.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS productos (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre    TEXT    NOT NULL,
    categoria TEXT    NOT NULL,
    precio    REAL    NOT NULL,
    stock     INTEGER NOT NULL,
    imagen    TEXT    NOT NULL
  );
`);

// Si la tabla está vacía, se insertan productos de ejemplo (semilla).
const total = db.prepare('SELECT COUNT(*) AS n FROM productos').get().n;
if (total === 0) {
  const insertar = db.prepare(
    'INSERT INTO productos (nombre, categoria, precio, stock, imagen) VALUES (?, ?, ?, ?, ?)'
  );
  const semilla = [
    ['Laptop Lenovo IdeaPad 3 15"', 'Computadoras', 649.99, 8, '💻'],
    ['Laptop HP Pavilion 14"', 'Computadoras', 729.00, 5, '💻'],
    ['Laptop Gamer ASUS TUF F15', 'Computadoras', 1099.90, 3, '💻'],
    ['Mouse inalámbrico Logitech M170', 'Accesorios', 14.50, 40, '🖱️'],
    ['Teclado mecánico Redragon Kumara', 'Accesorios', 39.99, 22, '⌨️'],
    ['Audífonos Bluetooth JBL Tune 510', 'Audio', 49.90, 15, '🎧'],
    ['Parlante portátil JBL Go 3', 'Audio', 39.00, 18, '🔊'],
    ['Monitor Samsung 24" Full HD', 'Monitores', 159.00, 10, '🖥️'],
    ['Monitor LG UltraGear 27"', 'Monitores', 289.99, 0, '🖥️'],
    ['Disco SSD Kingston 480 GB', 'Almacenamiento', 34.99, 30, '💾'],
    ['Memoria USB SanDisk 64 GB', 'Almacenamiento', 9.99, 60, '💾'],
    ['Mochila para laptop Targus 15.6"', 'Accesorios', 29.90, 12, '🎒'],
    ['Base refrigerante para laptop', 'Accesorios', 19.50, 9, '🌀'],
    ['Cámara web Logitech C920', 'Accesorios', 69.00, 7, '📷']
  ];
  for (const p of semilla) insertar.run(...p);
}

module.exports = db;
