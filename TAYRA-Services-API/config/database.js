const mysql = require('mysql2/promise');
require('dotenv').config();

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

async function probarConexion() {
    const conexion = await pool.getConnection();

    try {
        const [resultado] = await conexion.query(
            'SELECT DATABASE() AS baseDatos'
        );

        console.log('Conexión MySQL exitosa:', resultado[0].baseDatos);
    } finally {
        conexion.release();
    }
}

module.exports = { pool, probarConexion };
