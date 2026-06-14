const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña requeridos' });
    }

    const result = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const usuario = result.rows[0];
    if (!usuario.activo) {
      return res.status(401).json({ error: 'Cuenta desactivada. Contacte al administrador.' });
    }

    const valido = await bcrypt.compare(password, usuario.password);
    if (!valido) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, nombre: usuario.nombre, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    await pool.query(
      "INSERT INTO historial_accesos (usuario_id, email, accion, ip) VALUES ($1, $2, 'login', $3)",
      [usuario.id, usuario.email, req.ip || 'local']
    );

    await pool.query(
      'UPDATE usuarios SET ultimo_acceso = CURRENT_TIMESTAMP WHERE id = $1',
      [usuario.id]
    );

    res.json({
      token,
      usuario: {
        id: usuario.id,
        email: usuario.email,
        nombre: usuario.nombre,
        rol: usuario.rol
      }
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.get('/verify', authMiddleware, (req, res) => {
  res.json({ valido: true, usuario: req.usuario });
});

router.get('/accesos', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT h.*, u.nombre FROM historial_accesos h
       LEFT JOIN usuarios u ON h.usuario_id = u.id
       ORDER BY h.created_at DESC LIMIT 100`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo accesos:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
