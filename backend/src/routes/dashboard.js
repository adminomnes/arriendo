const express = require('express');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const consultas = await pool.query('SELECT COUNT(*) as total FROM consultas');
    const consultasPendientes = await pool.query("SELECT COUNT(*) as total FROM consultas WHERE estado = 'pendiente'");
    const reservasActivas = await pool.query("SELECT COUNT(*) as total FROM reservas WHERE estado = 'confirmada' AND fecha_salida >= CURRENT_DATE");
    const reservasPendientes = await pool.query("SELECT COUNT(*) as total FROM reservas WHERE estado = 'pendiente'");
    const bloqueados = await pool.query("SELECT COUNT(*) as total FROM calendario WHERE estado = 'bloqueado' AND fecha_fin >= CURRENT_DATE");

    const ingresosMes = await pool.query(
      `SELECT COALESCE(SUM(monto), 0) as total FROM pagos
       WHERE estado = 'pagado' AND EXTRACT(MONTH FROM fecha_pago) = EXTRACT(MONTH FROM CURRENT_DATE)
       AND EXTRACT(YEAR FROM fecha_pago) = EXTRACT(YEAR FROM CURRENT_DATE)`
    );

    const ingresosAnio = await pool.query(
      `SELECT COALESCE(SUM(monto), 0) as total FROM pagos
       WHERE estado = 'pagado' AND EXTRACT(YEAR FROM fecha_pago) = EXTRACT(YEAR FROM CURRENT_DATE)`
    );

    const totalReservas = await pool.query('SELECT COUNT(*) as total FROM reservas');

    const ocupacion = await pool.query(
      `SELECT COUNT(*) as ocupados FROM calendario
       WHERE estado IN ('reservado', 'pendiente') AND fecha_inicio >= CURRENT_DATE`
    );
    const totalDias = await pool.query(
      `SELECT COUNT(*) as total FROM calendario WHERE fecha_inicio >= CURRENT_DATE`
    );
    const promedioOcupacion = totalDias.rows[0].total > 0
      ? Math.round((parseInt(ocupacion.rows[0].ocupados) / parseInt(totalDias.rows[0].total)) * 100)
      : 0;

    const ingresosPorMes = await pool.query(
      `SELECT EXTRACT(MONTH FROM fecha_pago) as mes, COALESCE(SUM(monto), 0) as total
       FROM pagos WHERE estado = 'pagado' AND EXTRACT(YEAR FROM fecha_pago) = EXTRACT(YEAR FROM CURRENT_DATE)
       GROUP BY mes ORDER BY mes`
    );

    const proximasReservas = await pool.query(
      "SELECT * FROM reservas WHERE estado IN ('confirmada', 'pendiente') AND fecha_ingreso >= CURRENT_DATE ORDER BY fecha_ingreso ASC LIMIT 5"
    );

    const totalPagado = await pool.query("SELECT COALESCE(SUM(monto), 0) as total FROM pagos WHERE estado = 'pagado'");
    const totalPendiente = await pool.query("SELECT COALESCE(SUM(monto), 0) as total FROM pagos WHERE estado = 'pendiente'");

    res.json({
      totalConsultas: parseInt(consultas.rows[0].total),
      consultasPendientes: parseInt(consultasPendientes.rows[0].total),
      reservasActivas: parseInt(reservasActivas.rows[0].total),
      reservasPendientes: parseInt(reservasPendientes.rows[0].total),
      fechasBloqueadas: parseInt(bloqueados.rows[0].total),
      ingresosMes: parseFloat(ingresosMes.rows[0].total),
      ingresosAnio: parseFloat(ingresosAnio.rows[0].total),
      totalReservas: parseInt(totalReservas.rows[0].total),
      promedioOcupacion,
      ingresosPorMes: ingresosPorMes.rows,
      totalPagado: parseFloat(totalPagado.rows[0].total),
      totalPendiente: parseFloat(totalPendiente.rows[0].total),
      proximasReservas: proximasReservas.rows
    });
  } catch (error) {
    console.error('Error obteniendo dashboard:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

module.exports = router;
