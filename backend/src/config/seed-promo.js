const pool = require('./database');

async function seed() {
  try {
    await pool.query(
      `INSERT INTO configuracion (clave, valor) VALUES ($1, $2) ON CONFLICT (clave) DO NOTHING`,
      ['tarifa_mensual_promo', '']
    );
    console.log('✅ tarifa_mensual_promo agregado');
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await pool.end();
  }
}

seed();
