const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function run() {
  // 1. Schema base (tablas fundacionales)
  const schema = fs.readFileSync(path.join(__dirname, 'src', 'config', 'schema.sql'), 'utf8');
  await pool.query(schema);
  console.log('✅ Schema base ejecutado');

  // 2. Hash correcto para admin
  const hash = await bcrypt.hash('admin123', 10);
  await pool.query(`UPDATE usuarios SET password = $1 WHERE email = 'admin@departamento.cl'`, [hash]);
  console.log('✅ Password admin actualizado');

  // 3. Migrate (reservas, pagos, garantias)
  const migrate = fs.readFileSync(path.join(__dirname, 'src', 'config', 'migrate.sql'), 'utf8');
  await pool.query(migrate);
  console.log('✅ Migrate ejecutado');

  // 4. Migrate V2 (roles, clientes, documentos, propiedades, etc)
  const migrateV2 = fs.readFileSync(path.join(__dirname, 'src', 'config', 'migrate-v2.sql'), 'utf8');
  await pool.query(migrateV2);
  console.log('✅ Migrate V2 ejecutado');

  // 5. Config extra
  await pool.query("INSERT INTO configuracion (clave, valor) VALUES ('tarifa_mensual_promo', '') ON CONFLICT (clave) DO NOTHING");
  console.log('✅ Config extra insertada');

  // 6. Verificar usuarios
  const { rows } = await pool.query("SELECT id, email, rol FROM usuarios ORDER BY id");
  console.log('✅ Usuarios:', JSON.stringify(rows, null, 2));

  await pool.end();
  console.log('Migración completada exitosamente');
}

run().catch(e => { console.error('ERROR:', e.message); process.exit(1); });
