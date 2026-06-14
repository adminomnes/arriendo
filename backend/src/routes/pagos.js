const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.*, r.cliente_nombre, r.cliente_empresa
       FROM pagos p LEFT JOIN reservas r ON p.reserva_id = r.id
       ORDER BY p.created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo pagos:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { reserva_id, monto, tipo, estado, fecha_pago, observaciones } = req.body;
    if (!reserva_id || !monto || !tipo) {
      return res.status(400).json({ error: 'reserva_id, monto y tipo requeridos' });
    }
    const result = await pool.query(
      `INSERT INTO pagos (reserva_id, monto, tipo, estado, fecha_pago, observaciones)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [reserva_id, monto, tipo, estado || 'pendiente', fecha_pago || null, observaciones || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creando pago:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { monto, tipo, estado, fecha_pago, observaciones } = req.body;
    const result = await pool.query(
      `UPDATE pagos SET monto=$1, tipo=$2, estado=$3, fecha_pago=$4, observaciones=$5 WHERE id=$6 RETURNING *`,
      [monto, tipo, estado, fecha_pago, observaciones, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Pago no encontrado' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando pago:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM pagos WHERE id=$1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Pago no encontrado' });
    res.json({ mensaje: 'Pago eliminado' });
  } catch (error) {
    console.error('Error eliminando pago:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
