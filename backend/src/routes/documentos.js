const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '..', '..', 'uploads', 'documentos');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `doc_${Date.now()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /pdf|doc|docx|xls|xlsx|jpg|jpeg|png|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    cb(null, ext);
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const { reserva_id, cliente_id, tipo } = req.query;
    let sql = 'SELECT d.*, r.cliente_nombre FROM documentos d LEFT JOIN reservas r ON d.reserva_id = r.id WHERE 1=1';
    const params = [];
    if (reserva_id) { params.push(reserva_id); sql += ` AND d.reserva_id = $${params.length}`; }
    if (cliente_id) { params.push(cliente_id); sql += ` AND d.cliente_id = $${params.length}`; }
    if (tipo) { params.push(tipo); sql += ` AND d.tipo = $${params.length}`; }
    sql += ' ORDER BY d.created_at DESC';
    const result = await pool.query(sql, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo documentos:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, upload.single('archivo'), async (req, res) => {
  try {
    const { reserva_id, cliente_id, tipo, nombre, notas } = req.body;
    if (!tipo || !nombre) return res.status(400).json({ error: 'Tipo y nombre requeridos' });

    const archivo_url = req.file ? `/uploads/documentos/${req.file.filename}` : null;
    const result = await pool.query(
      `INSERT INTO documentos (reserva_id, cliente_id, tipo, nombre, archivo_url, notas)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [reserva_id || null, cliente_id || null, tipo, nombre, archivo_url, notas || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creando documento:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const doc = await pool.query('SELECT * FROM documentos WHERE id=$1', [req.params.id]);
    if (doc.rows.length === 0) return res.status(404).json({ error: 'Documento no encontrado' });
    if (doc.rows[0].archivo_url) {
      const filepath = path.join(__dirname, '..', '..', doc.rows[0].archivo_url);
      if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
    }
    await pool.query('DELETE FROM documentos WHERE id=$1', [req.params.id]);
    res.json({ mensaje: 'Documento eliminado' });
  } catch (error) {
    console.error('Error eliminando documento:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
