require('dotenv').config();

const express = require('express');
const cors = require('cors');

const { probarConexion } = require('./config/database');
const productoRoutes = require('./routes/productoRoutes');
const recepcionRoutes = require('./routes/recepcionRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        proyecto: 'TAYRA Services API',
        estado: 'Funcionando',
        version: '1.0.0'
    });
});

app.use('/api/productos', productoRoutes);
app.use('/api/recepciones', recepcionRoutes);

const PORT = process.env.PORT || 3001;

async function iniciarServidor() {
    try {
        await probarConexion();

        app.listen(PORT, '127.0.0.1', () => {
            console.log(`TAYRA Services API activa en http://127.0.0.1:${PORT}`);
        });
    } catch (error) {
        console.error('No fue posible iniciar la API:', error.message);
        process.exit(1);
    }
}

iniciarServidor();
