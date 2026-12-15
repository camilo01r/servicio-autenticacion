/**
 * Controlador del servicio web de autenticación.
 *  - registrar: crea un usuario con su contraseña cifrada (bcrypt).
 *  - iniciarSesion: recibe usuario y contraseña; si coinciden responde
 *    "Autenticación satisfactoria", si no, "Error en la autenticación".
 */
const bcrypt = require('bcryptjs');
const usuarioModel = require('../models/usuario.model');

// Usuario: 4 a 30 caracteres, letras, números, punto, guion o guion bajo
const REGEX_USUARIO = /^[A-Za-z0-9._-]{4,30}$/;
const LONGITUD_MINIMA_CLAVE = 8;

/** Revisa los datos recibidos y devuelve la lista de errores encontrados. */
function validarCredenciales(usuario, password) {
  const errores = [];
  if (typeof usuario !== 'string' || !REGEX_USUARIO.test(usuario)) {
    errores.push('usuario: de 4 a 30 caracteres, sin espacios (letras, números, . _ -)');
  }
  if (typeof password !== 'string' || password.length < LONGITUD_MINIMA_CLAVE) {
    errores.push(`password: mínimo ${LONGITUD_MINIMA_CLAVE} caracteres`);
  }
  return errores;
}

/** POST /api/registro  { "usuario": "...", "password": "..." } */
async function registrar(req, res, next) {
  try {
    const { usuario, password } = req.body || {};
    const errores = validarCredenciales(usuario, password);
    if (errores.length) {
      return res.status(400).json({ ok: false, mensaje: 'Datos de registro no válidos', errores });
    }
    if (await usuarioModel.buscarPorUsuario(usuario)) {
      return res.status(409).json({ ok: false, mensaje: 'El usuario ya existe' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const idUsuario = await usuarioModel.crearUsuario(usuario, passwordHash);
    return res.status(201).json({ ok: true, mensaje: 'Usuario registrado correctamente', idUsuario, usuario });
  } catch (error) {
    return next(error);
  }
}

/** POST /api/login  { "usuario": "...", "password": "..." } */
async function iniciarSesion(req, res, next) {
  try {
    const { usuario, password } = req.body || {};
    if (!usuario || !password) {
      return res.status(400).json({ ok: false, mensaje: 'Debe enviar usuario y password' });
    }
    const registro = await usuarioModel.buscarPorUsuario(usuario);
    const claveCorrecta = registro ? await bcrypt.compare(password, registro.password_hash) : false;
    if (!claveCorrecta) {
      // Mismo mensaje si el usuario no existe o la clave falla: no se dan pistas
      return res.status(401).json({ ok: false, mensaje: 'Error en la autenticación' });
    }
    return res.status(200).json({ ok: true, mensaje: 'Autenticación satisfactoria', usuario: registro.usuario });
  } catch (error) {
    return next(error);
  }
}

module.exports = { registrar, iniciarSesion };
