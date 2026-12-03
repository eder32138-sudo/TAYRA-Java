const { pool } = require('../config/database');

async function registrar(req, res) {
    const { producto_id, cantidad, observacion } = req.body;

    if (!Number.isInteger(producto_id) || producto_id <= 0 ||
        !Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({
            mensaje: 'El producto y la cantidad deben ser válidos.'
        });
    }

    const conexion = await pool.getConnection();

    try {
        await conexion.beginTransaction();

        const [productos] = await conexion.execute(
            'SELECT id FROM productos WHERE id = ? FOR UPDATE',
            [producto_id]
        );

        if (productos.length === 0) {
            await conexion.rollback();
            return res.status(404).json({
                mensaje: 'Producto no encontrado.'
            });
        }

        await conexion.execute(
            'INSERT INTO recepciones (producto_id, cantidad, observacion) VALUES (?, ?, ?)',
            [producto_id, cantidad, observacion || null]
        );

        await conexion.execute(
            'UPDATE productos SET cantidad = cantidad + ? WHERE id = ?',
            [cantidad, producto_id]
        );

        await conexion.commit();

        res.status(201).json({
            mensaje: 'Recepción registrada y existencias actualizadas.',
            producto_id,
            cantidad_recibida: cantidad
        });

    } catch (error) {
        await conexion.rollback();
        console.error('Error en recepción:', error.message);
        res.status(500).json({
            mensaje: 'No fue posible registrar la recepción.'
        });
    } finally {
        conexion.release();
    }
}

async function listar(req, res) {
    try {
        const [recepciones] = await pool.query(`
            SELECT r.id, r.producto_id, p.nombre AS producto,
                   r.cantidad, r.observacion, r.fecha_recepcion
            FROM recepciones r
            INNER JOIN productos p ON p.id = r.producto_id
            ORDER BY r.id DESC
        `);

        res.json(recepciones);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al consultar las recepciones.'
        });
    }
}

module.exports = { registrar, listar };
