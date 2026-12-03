const express = require('express');
const router = express.Router();

// Importar las funciones del controlador.
const { registrar, iniciarSesion } = require('../controllers/authController');

// Endpoint para registrar usuarios.
router.post('/register', registrar);

// Endpoint para iniciar sesión.
router.post('/login', iniciarSesion);

module.exports = router;
