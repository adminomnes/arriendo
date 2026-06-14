const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.*, COUNT(r.id) as total_reservas
       FROM clientes c LEFT JOIN reservas r ON r.cliente_id = c.id
       GROUP BY c.id ORDER BY c.nombre`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo clientes:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const cliente = await pool.query('SELECT * FROM clientes WHERE id=$1', [req.params.id]);
    if (cliente.rows.length === 0) return res.status(404).json({ error: 'Cliente no encontrado' });
    const reservas = await pool.query(
      'SELECT * FROM reservas WHERE cliente_id=$1 ORDER BY fecha_ingreso DESC',
      [req.params.id]
    );
    res.json({ ...cliente.rows[0], reservas: reservas.rows });
  } catch (error) {
    console.error('Error obteniendo cliente:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { nombre, rut, pasaporte, empresa, email, telefono, direccion, ciudad, notas } = req.body;
    if (!nombre || !email || !telefono) {
      return res.status(400).json({ error: 'Nombre, email y teléfono requeridos' });
    }
    const result = await pool.query(
      `INSERT INTO clientes (nombre, rut, pasaporte, empresa, email, telefono, direccion, ciudad, notas)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [nombre, rut || null, pasaporte || null, empresa || null, email, telefono, direccion || null, ciudad || null, notas || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creando cliente:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { nombre, rut, pasaporte, empresa, email, telefono, direccion, ciudad, notas } = req.body;
    const result = await pool.query(
      `UPDATE clientes SET nombre=$1, rut=$2, pasaporte=$3, empresa=$4, email=$5, telefono=$6, direccion=$7, ciudad=$8, notas=$9, updated_at=CURRENT_TIMESTAMP
       WHERE id=$10 RETURNING *`,
      [nombre, rut, pasaporte, empresa, email, telefono, direccion, ciudad, notas, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando cliente:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM clientes WHERE id=$1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json({ mensaje: 'Cliente eliminado' });
  } catch (error) {
    console.error('Error eliminando cliente:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
