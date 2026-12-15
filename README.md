# Servicio web de registro e inicio de sesión

Evidencias **GA7-220501096-AA5-EV01** (diseño y desarrollo de servicios web – caso) y **AA5-EV02** (pruebas con Postman).
Proyecto: Mesero Virtual · Autor: Camilo Andres Rojas Diaz · Ficha 3336203 · SENA ADSO

## Caso
El servicio recibe un **usuario** y una **contraseña**. Si la autenticación es correcta responde
`"Autenticación satisfactoria"`; en caso contrario responde `"Error en la autenticación"`.
También permite **registrar** usuarios (la contraseña se guarda cifrada con bcrypt).

## Tecnologías
Node.js 22 · Express 4 · MySQL 8 (mysql2) · bcryptjs

## Ejecución
1. Tener MySQL encendido.
2. Copiar `.env.example` como `.env` y escribir la clave de MySQL en `DB_CLAVE`.
3. `npm install` y luego `npm start`
4. El servicio crea solo la base `servicio_login` y la tabla `usuario` (también está el script en `database/`).
5. Queda escuchando en http://localhost:4000/api

## Endpoints
| Método | Endpoint | Cuerpo JSON | Respuestas |
|---|---|---|---|
| GET | `/api` | — | 200 estado del servicio |
| POST | `/api/registro` | `{ "usuario": "camilo", "password": "Sena2026*" }` | 201 registrado · 400 datos no válidos · 409 usuario repetido |
| POST | `/api/login` | `{ "usuario": "camilo", "password": "Sena2026*" }` | 200 `Autenticación satisfactoria` · 401 `Error en la autenticación` · 400 datos faltantes |

Reglas: usuario de 4 a 30 caracteres sin espacios (letras, números, `.` `_` `-`); contraseña de mínimo 8 caracteres.

## Pruebas
Importar `postman/Servicio_Autenticacion.postman_collection.json` en Postman y ejecutar la colección.

## Estructura
```
src/server.js                  arranque
src/app.js                     Express, rutas y errores
src/config/db.js               conexión MySQL y creación de la tabla
src/models/usuario.model.js    consultas SQL (capa de datos)
src/controllers/auth.controller.js   lógica de registro y login
src/routes/auth.routes.js      rutas POST /registro y /login
```
