const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');

// Registrar un usuario nuevo.
async function registrar(req, res) {
    try {
        const { nombre, correo, password } = req.body;

        if (!nombre || !correo || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                mensaje: 'La contraseña debe tener al menos 8 caracteres.'
            });
        }

        const [existentes] = await pool.execute(
            'SELECT id FROM usuarios WHERE correo = ?',
            [correo]
        );

        if (existentes.length > 0) {
            return res.status(409).json({
                mensaje: 'El correo ya está registrado.'
            });
        }

        // Nunca guardar la contraseña original: almacenar su hash.
        const passwordHash = await bcrypt.hash(password, 10);

        const [resultado] = await pool.execute(
            'INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)',
            [nombre, correo, passwordHash]
        );

        return res.status(201).json({
            mensaje: 'Usuario registrado correctamente.',
            usuario: {
                id: resultado.insertId,
                nombre,
                correo
            }
        });
    } catch (error) {
        console.error('Error al registrar:', error.message);
        return res.status(500).json({
            mensaje: 'Error interno al registrar el usuario.'
        });
    }
}

// Validar las credenciales de inicio de sesión.
async function iniciarSesion(req, res) {
    try {
        const { correo, password } = req.body;

        if (!correo || !password) {
            return res.status(400).json({
                mensaje: 'Correo y contraseña son obligatorios.'
            });
        }

        const [usuarios] = await pool.execute(
            'SELECT id, nombre, correo, password FROM usuarios WHERE correo = ?',
            [correo]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensaje: 'Credenciales incorrectas.'
            });
        }

        const usuario = usuarios[0];

        // Comparar la contraseña recibida con el hash almacenado.
        const coincide = await bcrypt.compare(password, usuario.password);

        if (!coincide) {
            return res.status(401).json({
                mensaje: 'Credenciales incorrectas.'
            });
        }

        // Crear un token de acceso si la autenticación es correcta.
        const token = jwt.sign(
            { id: usuario.id, correo: usuario.correo },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        return res.status(200).json({
            mensaje: 'Autenticación exitosa.',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo
            }
        });
    } catch (error) {
        console.error('Error al iniciar sesión:', error.message);
        return res.status(500).json({
            mensaje: 'Error interno al iniciar sesión.'
        });
    }
}

module.exports = { registrar, iniciarSesion };
