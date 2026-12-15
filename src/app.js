/**
 * Configuración de Express: lectura de JSON, rutas y manejo de errores.
 */
const express = require('express');
const authRoutes = require('./routes/auth.routes');

const app = express();
app.use(express.json());

// Ruta de prueba para saber si el servicio está activo
app.get('/api', (req, res) => {
  res.json({ ok: true, servicio: 'Servicio de autenticación - Mesero Virtual', endpoints: ['POST /api/registro', 'POST /api/login'] });
});

app.use('/api', authRoutes);

// Ruta no encontrada
app.use((req, res) => res.status(404).json({ ok: false, mensaje: 'Ruta no encontrada' }));

// Errores: JSON mal escrito (400) o fallas internas (500)
// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, mensaje: 'El cuerpo de la petición no es un JSON válido' });
  }
  console.error(error);
  return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor' });
});

module.exports = app;
