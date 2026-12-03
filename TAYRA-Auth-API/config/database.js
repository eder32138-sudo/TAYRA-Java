const mysql = require('mysql2/promise');
require('dotenv').config();

// Crear un grupo de conexiones para reutilizarlas en la API.
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Comprobar que la conexión con MariaDB funciona.
async function probarConexion() {
    const conexion = await pool.getConnection();

    try {
        await conexion.ping();
        console.log('Conexion con MariaDB establecida correctamente.');
    } finally {
        conexion.release();
    }
}

module.exports = { pool, probarConexion };
