/**
 * Conexión a MySQL. Al iniciar se crea la base de datos y la tabla
 * "usuario" si todavía no existen, para que el servicio funcione
 * con solo tener MySQL encendido.
 */
const mysql = require('mysql2/promise');

const configuracion = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PUERTO || 3306),
  user: process.env.DB_USUARIO || 'root',
  password: process.env.DB_CLAVE || ''
};
const NOMBRE_BD = process.env.DB_NOMBRE || 'servicio_login';

let pool = null;

/** Crea la base de datos, la tabla y el pool de conexiones. */
async function inicializarBaseDatos() {
  const conexion = await mysql.createConnection(configuracion);
  await conexion.query(`CREATE DATABASE IF NOT EXISTS \`${NOMBRE_BD}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await conexion.end();

  pool = mysql.createPool({ ...configuracion, database: NOMBRE_BD, connectionLimit: 5 });
  await pool.query(`
    CREATE TABLE IF NOT EXISTS usuario (
      id_usuario      INT UNSIGNED NOT NULL AUTO_INCREMENT,
      usuario         VARCHAR(30)  NOT NULL,
      password_hash   CHAR(60)     NOT NULL,
      fecha_registro  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT pk_usuario PRIMARY KEY (id_usuario),
      CONSTRAINT uq_usuario_usuario UNIQUE (usuario)
    ) ENGINE = InnoDB`);
  return NOMBRE_BD;
}

/** Devuelve el pool ya inicializado. */
function obtenerPool() {
  if (!pool) throw new Error('La base de datos no se ha inicializado');
  return pool;
}

module.exports = { inicializarBaseDatos, obtenerPool };
