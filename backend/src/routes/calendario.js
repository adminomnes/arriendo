const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM calendario ORDER BY fecha_inicio ASC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo calendario:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { fecha_inicio, fecha_fin, estado, cliente_nombre, cliente_email, cliente_telefono, notas } = req.body;
    if (!fecha_inicio || !fecha_fin || !estado) {
      return res.status(400).json({ error: 'Fecha inicio, fecha fin y estado requeridos' });
    }

    const result = await pool.query(
      `INSERT INTO calendario (fecha_inicio, fecha_fin, estado, cliente_nombre, cliente_email, cliente_telefono, notas)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [fecha_inicio, fecha_fin, estado, cliente_nombre, cliente_email, cliente_telefono, notas]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creando reserva:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { fecha_inicio, fecha_fin, estado, cliente_nombre, cliente_email, cliente_telefono, notas } = req.body;
    const result = await pool.query(
      `UPDATE calendario SET fecha_inicio=$1, fecha_fin=$2, estado=$3, cliente_nombre=$4, cliente_email=$5, cliente_telefono=$6, notas=$7
       WHERE id=$8 RETURNING *`,
      [fecha_inicio, fecha_fin, estado, cliente_nombre, cliente_email, cliente_telefono, notas, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando reserva:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM calendario WHERE id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json({ mensaje: 'Reserva eliminada' });
  } catch (error) {
    console.error('Error eliminando reserva:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
