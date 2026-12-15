/** Rutas del servicio de autenticación */
const { Router } = require('express');
const { registrar, iniciarSesion } = require('../controllers/auth.controller');

const router = Router();
router.post('/registro', registrar);
router.post('/login', iniciarSesion);

module.exports = router;
