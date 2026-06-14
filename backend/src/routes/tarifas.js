const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tarifas ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo tarifas:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:tipo', authMiddleware, async (req, res) => {
  try {
    const { valor, descuento, activo } = req.body;
    const result = await pool.query(
      `UPDATE tarifas SET valor=$1, descuento=$2, activo=$3, updated_at=CURRENT_TIMESTAMP
       WHERE tipo=$4 RETURNING *`,
      [valor, descuento, activo, req.params.tipo]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Tarifa no encontrada' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando tarifa:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
