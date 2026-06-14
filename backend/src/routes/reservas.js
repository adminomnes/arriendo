const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM reservas ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo reservas:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM reservas WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error obteniendo reserva:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { cliente_nombre, cliente_empresa, cliente_telefono, cliente_email, fecha_ingreso, fecha_salida, cantidad_personas, monto_total, notas } = req.body;
    if (!cliente_nombre || !cliente_telefono || !cliente_email || !fecha_ingreso || !fecha_salida) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }

    const result = await pool.query(
      `INSERT INTO reservas (cliente_nombre, cliente_empresa, cliente_telefono, cliente_email, fecha_ingreso, fecha_salida, cantidad_personas, monto_total, notas)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [cliente_nombre, cliente_empresa || null, cliente_telefono, cliente_email, fecha_ingreso, fecha_salida, cantidad_personas || 1, monto_total || null, notas || null]
    );

    await pool.query(
      `INSERT INTO calendario (fecha_inicio, fecha_fin, estado, cliente_nombre, cliente_email, cliente_telefono, notas)
       VALUES ($1, $2, 'pendiente', $3, $4, $5, $6)`,
      [fecha_ingreso, fecha_salida, cliente_nombre, cliente_email, cliente_telefono, notas || null]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creando reserva:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { cliente_nombre, cliente_empresa, cliente_telefono, cliente_email, fecha_ingreso, fecha_salida, cantidad_personas, estado, monto_total, notas, pago_reserva_50, saldo_pendiente, pago_garantia } = req.body;
    const result = await pool.query(
      `UPDATE reservas SET cliente_nombre=$1, cliente_empresa=$2, cliente_telefono=$3, cliente_email=$4, fecha_ingreso=$5, fecha_salida=$6, cantidad_personas=$7, estado=$8, monto_total=$9, notas=$10, pago_reserva_50=$11, saldo_pendiente=$12, pago_garantia=$13, updated_at=CURRENT_TIMESTAMP
       WHERE id=$14 RETURNING *`,
      [cliente_nombre, cliente_empresa, cliente_telefono, cliente_email, fecha_ingreso, fecha_salida, cantidad_personas, estado, monto_total, notas, pago_reserva_50, saldo_pendiente, pago_garantia, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando reserva:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id/estado', authMiddleware, async (req, res) => {
  try {
    const { estado } = req.body;
    const result = await pool.query(
      'UPDATE reservas SET estado=$1, updated_at=CURRENT_TIMESTAMP WHERE id=$2 RETURNING *',
      [estado, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Reserva no encontrada' });

    const r = result.rows[0];
    const calEstado = estado === 'confirmada' ? 'reservado' : estado === 'cancelada' ? 'disponible' : 'pendiente';
    await pool.query(
      `UPDATE calendario SET estado=$1 WHERE fecha_inicio=$2 AND fecha_fin=$3 AND cliente_email=$4`,
      [calEstado, r.fecha_ingreso, r.fecha_salida, r.cliente_email]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando estado:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM reservas WHERE id=$1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Reserva no encontrada' });

    const r = result.rows[0];
    await pool.query(
      `DELETE FROM calendario WHERE fecha_inicio=$1 AND fecha_fin=$2 AND cliente_email=$3`,
      [r.fecha_ingreso, r.fecha_salida, r.cliente_email]
    );

    res.json({ mensaje: 'Reserva eliminada' });
  } catch (error) {
    console.error('Error eliminando reserva:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
