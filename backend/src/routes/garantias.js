const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT g.*, r.cliente_nombre, r.cliente_empresa
       FROM garantias g LEFT JOIN reservas r ON g.reserva_id = r.id
       ORDER BY g.created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo garantías:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { reserva_id, monto, estado, fecha_devolucion, observaciones } = req.body;
    if (!reserva_id || !monto) {
      return res.status(400).json({ error: 'reserva_id y monto requeridos' });
    }
    const result = await pool.query(
      `INSERT INTO garantias (reserva_id, monto, estado, fecha_devolucion, observaciones)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [reserva_id, monto, estado || 'pendiente', fecha_devolucion || null, observaciones || null]
    );

    await pool.query(
      'UPDATE reservas SET pago_garantia=$1 WHERE id=$2',
      [monto, reserva_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creando garantía:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { monto, estado, fecha_devolucion, observaciones } = req.body;
    const result = await pool.query(
      `UPDATE garantias SET monto=$1, estado=$2, fecha_devolucion=$3, observaciones=$4, updated_at=CURRENT_TIMESTAMP WHERE id=$5 RETURNING *`,
      [monto, estado, fecha_devolucion, observaciones, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Garantía no encontrada' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando garantía:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM garantias WHERE id=$1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Garantía no encontrada' });
    res.json({ mensaje: 'Garantía eliminada' });
  } catch (error) {
    console.error('Error eliminando garantía:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
