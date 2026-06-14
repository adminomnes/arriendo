require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pool = require('./database');
const bcrypt = require('bcryptjs');

async function runMigrate() {
  try {
    const sqlPath = path.join(__dirname, 'migrate-v2.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    console.log('Ejecutando migración V2...');
    await pool.query(sql);
    console.log('Migración V2 completada');

    // Update the ejecutivo password with a real hash
    const hash = await bcrypt.hash('ejecutivo123', 10);
    await pool.query("UPDATE usuarios SET password = $1 WHERE email = 'ejecutivo@arriendos.cl'", [hash]);

    console.log('Usuario ejecutivo creado: ejecutivo@arriendos.cl / ejecutivo123');
    process.exit(0);
  } catch (error) {
    console.error('Error en migración V2:', error);
    process.exit(1);
  }
}

runMigrate();
