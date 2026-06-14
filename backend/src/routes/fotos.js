const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const tipos = /jpeg|jpg|png|webp/;
    const ext = tipos.test(path.extname(file.originalname).toLowerCase());
    const mime = tipos.test(file.mimetype);
    cb(null, ext && mime);
  }
});

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM fotos ORDER BY orden ASC, id ASC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo fotos:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, upload.single('imagen'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Imagen requerida' });

    const uploadDir = path.join(__dirname, '..', '..', process.env.UPLOAD_DIR || 'uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const filename = `foto_${Date.now()}.webp`;
    const filepath = path.join(uploadDir, filename);

    await sharp(req.file.buffer)
      .resize(1200, 900, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(filepath);

    const url = `/uploads/${filename}`;

    const count = await pool.query('SELECT COUNT(*) FROM fotos');
    const orden = parseInt(count.rows[0].count);

    const result = await pool.query(
      'INSERT INTO fotos (url, orden) VALUES ($1, $2) RETURNING *',
      [url, orden]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error subiendo foto:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id/principal', authMiddleware, async (req, res) => {
  try {
    await pool.query('UPDATE fotos SET es_principal = false');
    await pool.query('UPDATE fotos SET es_principal = true WHERE id = $1', [req.params.id]);
    res.json({ mensaje: 'Imagen principal actualizada' });
  } catch (error) {
    console.error('Error actualizando principal:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/reordenar', authMiddleware, async (req, res) => {
  try {
    const { orden } = req.body;
    for (const item of orden) {
      await pool.query('UPDATE fotos SET orden = $1 WHERE id = $2', [item.orden, item.id]);
    }
    res.json({ mensaje: 'Orden actualizado' });
  } catch (error) {
    console.error('Error reordenando:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM fotos WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Foto no encontrada' });

    const foto = result.rows[0];
    const filepath = path.join(__dirname, '..', '..', foto.url);
    if (fs.existsSync(filepath)) fs.unlinkSync(filepath);

    await pool.query('DELETE FROM fotos WHERE id = $1', [req.params.id]);
    res.json({ mensaje: 'Foto eliminada' });
  } catch (error) {
    console.error('Error eliminando foto:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
