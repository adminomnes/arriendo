const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { nombre, telefono, email, fecha_ingreso, fecha_salida, tipo_arriendo, mensaje } = req.body;
    if (!nombre || !telefono || !email) {
      return res.status(400).json({ error: 'Nombre, teléfono y email requeridos' });
    }

    const result = await pool.query(
      `INSERT INTO consultas (nombre, telefono, email, fecha_ingreso, fecha_salida, tipo_arriendo, mensaje)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [nombre, telefono, email, fecha_ingreso || null, fecha_salida || null, tipo_arriendo || null, mensaje || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creando consulta:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM consultas ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo consultas:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id/estado', authMiddleware, async (req, res) => {
  try {
    const { estado } = req.body;
    const result = await pool.query(
      'UPDATE consultas SET estado = $1 WHERE id = $2 RETURNING *',
      [estado, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Consulta no encontrada' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando consulta:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM consultas WHERE id = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Consulta no encontrada' });
    res.json({ mensaje: 'Consulta eliminada' });
  } catch (error) {
    console.error('Error eliminando consulta:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
