# ENDPOINT · Servicio de autenticación

URL base: `http://localhost:4000`

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api` | Estado del servicio |
| POST | `/api/registro` | Registra un usuario |
| POST | `/api/login` | Inicia sesión |

## POST /api/registro
```json
{ "usuario": "camilo", "password": "Sena2026*" }
```
- 201 → `{ "ok": true, "mensaje": "Usuario registrado correctamente", "idUsuario": 1, "usuario": "camilo" }`
- 400 → `{ "ok": false, "mensaje": "Datos de registro no válidos", "errores": [ ... ] }`
- 409 → `{ "ok": false, "mensaje": "El usuario ya existe" }`

## POST /api/login
```json
{ "usuario": "camilo", "password": "Sena2026*" }
```
- 200 → `{ "ok": true, "mensaje": "Autenticación satisfactoria", "usuario": "camilo" }`
- 401 → `{ "ok": false, "mensaje": "Error en la autenticación" }`
- 400 → `{ "ok": false, "mensaje": "Debe enviar usuario y password" }`
