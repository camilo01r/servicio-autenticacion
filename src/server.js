/**
 * Punto de entrada del servicio web: prepara la base de datos y
 * levanta el servidor en el puerto indicado en .env (4000 por defecto).
 */
require('dotenv').config({ quiet: true });
const app = require('./app');
const { inicializarBaseDatos } = require('./config/db');

const PUERTO = Number(process.env.PUERTO || 4000);

inicializarBaseDatos()
  .then((nombreBd) => {
    console.log(`Base de datos lista: ${nombreBd}`);
    app.listen(PUERTO, () => console.log(`Servicio de autenticación en http://localhost:${PUERTO}/api`));
  })
  .catch((error) => {
    console.error('No se pudo conectar a MySQL. Revise el archivo .env:', error.message);
    process.exit(1);
  });
