/**
 * Modelo Usuario: acceso a la tabla "usuario" (capa de datos).
 * Todas las consultas usan parámetros (?) para evitar inyección SQL.
 */
const { obtenerPool } = require('../config/db');

/** Busca un usuario por su nombre de usuario. Devuelve null si no existe. */
async function buscarPorUsuario(usuario) {
  const [filas] = await obtenerPool().query(
    'SELECT id_usuario, usuario, password_hash FROM usuario WHERE usuario = ?',
    [usuario]
  );
  return filas[0] || null;
}

/** Inserta un usuario nuevo y devuelve su id. */
async function crearUsuario(usuario, passwordHash) {
  const [resultado] = await obtenerPool().query(
    'INSERT INTO usuario (usuario, password_hash) VALUES (?, ?)',
    [usuario, passwordHash]
  );
  return resultado.insertId;
}

module.exports = { buscarPorUsuario, crearUsuario };
