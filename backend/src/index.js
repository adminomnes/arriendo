require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const fotosRoutes = require('./routes/fotos');
const calendarioRoutes = require('./routes/calendario');
const tarifasRoutes = require('./routes/tarifas');
const consultasRoutes = require('./routes/consultas');
const configRoutes = require('./routes/config');
const dashboardRoutes = require('./routes/dashboard');
const reservasRoutes = require('./routes/reservas');
const pagosRoutes = require('./routes/pagos');
const garantiasRoutes = require('./routes/garantias');
const usuariosRoutes = require('./routes/usuarios');
const clientesRoutes = require('./routes/clientes');
const documentosRoutes = require('./routes/documentos');
const cotizacionesRoutes = require('./routes/cotizaciones');

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:4000',
  'https://arriendos-cofre-godoy.pages.dev',
  'https://arriendo.omnesholding.cl',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
  origin: (origin, cb) => { cb(null, !origin || allowedOrigins.includes(origin)); },
  credentials: true
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/fotos', fotosRoutes);
app.use('/api/calendario', calendarioRoutes);
app.use('/api/tarifas', tarifasRoutes);
app.use('/api/consultas', consultasRoutes);
app.use('/api/config', configRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/reservas', reservasRoutes);
app.use('/api/pagos', pagosRoutes);
app.use('/api/garantias', garantiasRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/documentos', documentosRoutes);
app.use('/api/cotizaciones', cotizacionesRoutes);

app.get('/api/sitemap', async (req, res) => {
  try {
    const pool = require('./config/database');
    const configRes = await pool.query("SELECT valor FROM configuracion WHERE clave = 'meta_titulo'");
    const titulo = configRes.rows[0]?.valor || 'Arriendos Cofré & Godoy';
    res.json({ titulo, url: process.env.FRONTEND_URL || 'http://localhost:5173' });
  } catch {
    res.json({ titulo: 'Arriendos Cofré & Godoy', url: process.env.FRONTEND_URL || 'http://localhost:5173' });
  }
});

app.use((err, req, res, next) => {
  console.error('Error global:', err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
