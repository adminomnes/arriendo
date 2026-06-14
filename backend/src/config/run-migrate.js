require('dotenv').config();
const fs = require('fs');
const path = require('path');
const pool = require('./database');

async function runMigrate() {
  try {
    const sqlPath = path.join(__dirname, 'migrate.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    console.log('Ejecutando migración...');
    await pool.query(sql);
    console.log('Migración completada exitosamente');

    // Update config data for new branding
    await pool.query(`UPDATE configuracion SET valor = 'Arriendos Cofré & Godoy | Departamento Full Amoblado en Antofagasta' WHERE clave = 'meta_titulo'`);
    await pool.query(`UPDATE configuracion SET valor = 'Departamento full amoblado en Antofagasta. Arriendo diario, semanal y mensual. Ideal para empresas, trabajadores, expositores y turistas. Excelente ubicación.' WHERE clave = 'meta_descripcion'`);
    await pool.query(`UPDATE configuracion SET valor = 'Arriendos Cofré & Godoy' WHERE clave = 'nombre_departamento'`);
    await pool.query(`UPDATE configuracion SET valor = 'Antofagasta, Chile' WHERE clave = 'direccion'`);

    console.log('Configuración actualizada');
    process.exit(0);
  } catch (error) {
    console.error('Error en migración:', error);
    process.exit(1);
  }
}

runMigrate();
