const { pool } = require('../config/database');

async function listar(req, res) {
    try {
        const [productos] = await pool.query(
            'SELECT id, ean, nombre, descripcion, cantidad, precio FROM productos ORDER BY id'
        );
        res.json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al consultar productos.' });
    }
}

async function obtener(req, res) {
    try {
        const [productos] = await pool.execute(
            'SELECT id, ean, nombre, descripcion, cantidad, precio FROM productos WHERE id = ?',
            [req.params.id]
        );

        if (productos.length === 0) {
            return res.status(404).json({ mensaje: 'Producto no encontrado.' });
        }

        res.json(productos[0]);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al consultar el producto.' });
    }
}

async function crear(req, res) {
    const { ean, nombre, descripcion, cantidad, precio } = req.body;

    if (!ean || !nombre || !Number.isInteger(cantidad) || cantidad < 0 ||
        typeof precio !== 'number' || precio < 0) {
        return res.status(400).json({ mensaje: 'Datos del producto inválidos.' });
    }

    try {
        const [resultado] = await pool.execute(
            'INSERT INTO productos (ean, nombre, descripcion, cantidad, precio) VALUES (?, ?, ?, ?, ?)',
            [ean, nombre, descripcion || null, cantidad, precio]
        );

        res.status(201).json({
            mensaje: 'Producto registrado correctamente.',
            id: resultado.insertId
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ mensaje: 'El código EAN ya existe.' });
        }
        res.status(500).json({ mensaje: 'Error al registrar el producto.' });
    }
}

async function actualizar(req, res) {
    const { ean, nombre, descripcion, cantidad, precio } = req.body;

    if (!ean || !nombre || !Number.isInteger(cantidad) || cantidad < 0 ||
        typeof precio !== 'number' || precio < 0) {
        return res.status(400).json({ mensaje: 'Datos del producto inválidos.' });
    }

    try {
        const [resultado] = await pool.execute(
            'UPDATE productos SET ean=?, nombre=?, descripcion=?, cantidad=?, precio=? WHERE id=?',
            [ean, nombre, descripcion || null, cantidad, precio, req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Producto no encontrado.' });
        }

        res.json({ mensaje: 'Producto actualizado correctamente.' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ mensaje: 'El código EAN ya existe.' });
        }
        res.status(500).json({ mensaje: 'Error al actualizar el producto.' });
    }
}

async function eliminar(req, res) {
    try {
        const [resultado] = await pool.execute(
            'DELETE FROM productos WHERE id = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Producto no encontrado.' });
        }

        res.json({ mensaje: 'Producto eliminado correctamente.' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el producto.' });
    }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
