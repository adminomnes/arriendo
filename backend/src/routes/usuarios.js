const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

function checkSuperAdmin(req, res, next) {
  if (req.usuario.rol !== 'super_admin') {
    return res.status(403).json({ error: 'Se requieren permisos de Super Administrador' });
  }
  next();
}

router.get('/', authMiddleware, checkSuperAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, email, nombre, rol, activo, ultimo_acceso, created_at FROM usuarios ORDER BY id"
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo usuarios:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, checkSuperAdmin, async (req, res) => {
  try {
    const { email, password, nombre, rol } = req.body;
    if (!email || !password || !nombre || !rol) {
      return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }
    const hash = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO usuarios (email, password, nombre, rol) VALUES ($1,$2,$3,$4) RETURNING id, email, nombre, rol, activo, created_at",
      [email, hash, nombre, rol]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') return res.status(400).json({ error: 'El email ya está registrado' });
    console.error('Error creando usuario:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id', authMiddleware, checkSuperAdmin, async (req, res) => {
  try {
    const { email, password, nombre, rol, activo } = req.body;
    let query, params;
    if (password) {
      const hash = await bcrypt.hash(password, 10);
      query = "UPDATE usuarios SET email=$1, password=$2, nombre=$3, rol=$4, activo=$5 WHERE id=$6 RETURNING id, email, nombre, rol, activo";
      params = [email, hash, nombre, rol, activo, req.params.id];
    } else {
      query = "UPDATE usuarios SET email=$1, nombre=$2, rol=$3, activo=$4 WHERE id=$5 RETURNING id, email, nombre, rol, activo";
      params = [email, nombre, rol, activo, req.params.id];
    }
    const result = await pool.query(query, params);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando usuario:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, checkSuperAdmin, async (req, res) => {
  try {
    if (parseInt(req.params.id) === req.usuario.id) {
      return res.status(400).json({ error: 'No puedes eliminar tu propio usuario' });
    }
    const result = await pool.query("DELETE FROM usuarios WHERE id=$1 RETURNING id", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json({ mensaje: 'Usuario eliminado' });
  } catch (error) {
    console.error('Error eliminando usuario:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/cambiar-password', authMiddleware, async (req, res) => {
  try {
    const { password_actual, password_nuevo } = req.body;
    const user = await pool.query("SELECT password FROM usuarios WHERE id=$1", [req.usuario.id]);
    if (!(await bcrypt.compare(password_actual, user.rows[0].password))) {
      return res.status(400).json({ error: 'Contraseña actual incorrecta' });
    }
    const hash = await bcrypt.hash(password_nuevo, 10);
    await pool.query("UPDATE usuarios SET password=$1 WHERE id=$2", [hash, req.usuario.id]);
    res.json({ mensaje: 'Contraseña actualizada' });
  } catch (error) {
    console.error('Error cambiando password:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
