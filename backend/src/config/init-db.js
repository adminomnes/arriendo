require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pool = require('./database');
const bcrypt = require('bcryptjs');

async function initDatabase() {
  try {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    await pool.query(schema);

    const hash = await bcrypt.hash('admin123', 10);
    await pool.query(
      `UPDATE usuarios SET password = $1 WHERE email = 'admin@departamento.cl'`,
      [hash]
    );

    console.log('Base de datos inicializada correctamente');
    console.log('Usuario admin: admin@departamento.cl / admin123');
    process.exit(0);
  } catch (error) {
    console.error('Error inicializando base de datos:', error);
    process.exit(1);
  }
}

initDatabase();
