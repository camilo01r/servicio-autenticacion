-- =====================================================================
-- Servicio web de registro e inicio de sesión (GA7-220501096-AA5-EV01)
-- Autor: Camilo Andres Rojas Diaz - Ficha 3336203 - SENA ADSO
-- Nota: el servidor crea la base y la tabla automáticamente al iniciar;
-- este script sirve si prefiere crearlas a mano en MySQL Workbench.
-- =====================================================================
CREATE DATABASE IF NOT EXISTS servicio_login
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE servicio_login;

CREATE TABLE IF NOT EXISTS usuario (
  id_usuario      INT UNSIGNED NOT NULL AUTO_INCREMENT,
  usuario         VARCHAR(30)  NOT NULL,
  password_hash   CHAR(60)     NOT NULL COMMENT 'Hash bcrypt: la contraseña nunca se guarda en texto plano',
  fecha_registro  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT pk_usuario PRIMARY KEY (id_usuario),
  CONSTRAINT uq_usuario_usuario UNIQUE (usuario)
) ENGINE = InnoDB;
