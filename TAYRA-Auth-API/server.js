require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { probarConexion } = require('./config/database');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.json({ mensaje: 'API de autenticacion TAYRA funcionando.' });
});

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await probarConexion();

        const servidor = app.listen(PORT, '127.0.0.1', () => {
            console.log(`API activa en http://127.0.0.1:${PORT}`);
        });

        servidor.on('error', (error) => {
            console.error('Error del servidor:', error.message);
        });

    } catch (error) {
        console.error('Error al iniciar:', error.message);
    }
}

iniciarServidor();
