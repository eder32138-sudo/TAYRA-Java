# TAYRA - API de Autenticacion

**Evidencia:** GA7-220501096-AA5-EV01
**Autor:** Eder Luis Diaz Mercado
**Ficha:** 3186587
**Programa:** ADSO

## Descripcion
Servicio web para registrar usuarios y validar credenciales de inicio de sesion.

## Tecnologias
- Node.js
- Express
- MariaDB
- MySQL2
- bcryptjs
- JSON Web Token (JWT)

## Funcionalidades
- Registro de usuarios.
- Validacion de credenciales.
- Rechazo de contrasenas incorrectas.
- Generacion de token JWT.

## Base de datos
Nombre: tayra_auth_db
Tabla: usuarios

## Endpoints
- GET http://127.0.0.1:3000/
- POST http://127.0.0.1:3000/api/auth/register
- POST http://127.0.0.1:3000/api/auth/login

## Pruebas realizadas
- Registro correcto: HTTP 201.
- Inicio de sesion correcto: HTTP 200.
- Credenciales incorrectas: HTTP 401.

## Seguridad
- Contrasenas protegidas con bcryptjs.
- Consultas SQL parametrizadas.
- Autenticacion mediante JWT.
- Archivo .env excluido de Git.

## Ejecucion
npm install
npm start
