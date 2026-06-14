const express = require('express');
const PDFDocument = require('pdfkit');
const path = require('path');
const fs = require('fs');
const pool = require('../config/database');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.*, cl.nombre as cliente_nombre, cl.rut as cliente_rut
       FROM cotizaciones c LEFT JOIN clientes cl ON c.cliente_id = cl.id
       ORDER BY c.created_at DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error obteniendo cotizaciones:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { reserva_id, cliente_id, monto_neto, iva, monto_total, fecha_expiracion } = req.body;
    if (!cliente_id || !monto_neto || !monto_total) {
      return res.status(400).json({ error: 'Cliente, monto neto y total requeridos' });
    }

    const numResult = await pool.query("SELECT COALESCE(MAX(id), 0) + 1 as next FROM cotizaciones");
    const numero = `COT-${String(numResult.rows[0].next).padStart(6, '0')}`;

    const result = await pool.query(
      `INSERT INTO cotizaciones (numero, reserva_id, cliente_id, monto_neto, iva, monto_total, fecha_expiracion)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [numero, reserva_id || null, cliente_id, monto_neto, iva || Math.round(monto_neto * 0.19), monto_total, fecha_expiracion || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creando cotización:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { estado, enviada_email, enviada_whatsapp } = req.body;
    const result = await pool.query(
      `UPDATE cotizaciones SET estado=$1, enviada_email=$2, enviada_whatsapp=$3 WHERE id=$4 RETURNING *`,
      [estado, enviada_email, enviada_whatsapp, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Cotización no encontrada' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error actualizando cotización:', error);
    res.status(500).json({ error: 'Error del servidor' });
  }
});

router.get('/:id/pdf', authMiddleware, async (req, res) => {
  try {
    const cot = await pool.query(
      `SELECT c.*, cl.nombre as cliente_nombre, cl.rut as cliente_rut, cl.empresa, cl.email, cl.telefono,
              r.fecha_ingreso, r.fecha_salida, r.cantidad_personas
       FROM cotizaciones c
       LEFT JOIN clientes cl ON c.cliente_id = cl.id
       LEFT JOIN reservas r ON c.reserva_id = r.id
       WHERE c.id = $1`,
      [req.params.id]
    );
    if (cot.rows.length === 0) return res.status(404).json({ error: 'Cotización no encontrada' });

    const data = cot.rows[0];
    const config = await pool.query("SELECT clave, valor FROM configuracion");
    const cfg = {};
    config.rows.forEach(r => { cfg[r.clave] = r.valor; });

    const doc = new PDFDocument({ margin: 50, size: 'A4' });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="cotizacion_${data.numero}.pdf"`);
    doc.pipe(res);

    const leftMargin = 50;
    const pageWidth = 495;

    doc.fillColor('#0f1d35');
    doc.fontSize(22).font('Helvetica-Bold').text('ARRIENDOS COFRÉ & GODOY', leftMargin, 50);
    doc.fontSize(10).font('Helvetica').fillColor('#6b7280')
      .text(cfg.direccion_empresa || 'Antofagasta, Chile', leftMargin, 78)
      .text(`RUT: ${cfg.rut_empresa || '76.123.456-7'}`, leftMargin, 93)
      .text(`Tel: ${cfg.telefono_empresa || '+56 9 1234 5678'}`, leftMargin, 108);

    doc.fillColor('#c9942e').fontSize(14).font('Helvetica-Bold')
      .text('COTIZACIÓN', leftMargin, 145);
    doc.moveTo(leftMargin, 162).lineTo(pageWidth, 162).stroke('#e5e7eb');

    doc.fontSize(10).font('Helvetica').fillColor('#374151')
      .text(`N°: ${data.numero}`, leftMargin, 175)
      .text(`Fecha: ${new Date(data.fecha_emision).toLocaleDateString('es-CL')}`, leftMargin, 190)
      .text(`Válida hasta: ${data.fecha_expiracion ? new Date(data.fecha_expiracion).toLocaleDateString('es-CL') : '30 días'}`, leftMargin, 205);

    doc.fillColor('#0f1d35').fontSize(11).font('Helvetica-Bold').text('CLIENTE', leftMargin, 235);
    doc.fontSize(10).font('Helvetica').fillColor('#374151')
      .text(`Nombre: ${data.cliente_nombre}`, leftMargin, 255)
      .text(`RUT: ${data.cliente_rut || '-'}`, leftMargin, 270)
      .text(`Empresa: ${data.empresa || '-'}`, leftMargin, 285)
      .text(`Email: ${data.email}`, leftMargin, 300)
      .text(`Teléfono: ${data.telefono || '-'}`, leftMargin, 315);

    if (data.fecha_ingreso) {
      doc.fillColor('#0f1d35').fontSize(11).font('Helvetica-Bold').text('ESTADÍA', leftMargin, 345);
      doc.fontSize(10).font('Helvetica').fillColor('#374151')
        .text(`Ingreso: ${new Date(data.fecha_ingreso).toLocaleDateString('es-CL')}`, leftMargin, 365)
        .text(`Salida: ${new Date(data.fecha_salida).toLocaleDateString('es-CL')}`, leftMargin, 380)
        .text(`Personas: ${data.cantidad_personas || 1}`, leftMargin, 395);
    }

    const tableTop = data.fecha_ingreso ? 430 : 365;
    doc.fillColor('#0f1d35').fontSize(11).font('Helvetica-Bold').text('DETALLE', leftMargin, tableTop);

    doc.fillColor('#f3f4f6')
      .rect(leftMargin, tableTop + 15, pageWidth - leftMargin, 20).fill();
    doc.fillColor('#374151').fontSize(9).font('Helvetica-Bold')
      .text('DESCRIPCIÓN', leftMargin + 10, tableTop + 20)
      .text('NETO', pageWidth - 160, tableTop + 20, { width: 70, align: 'right' })
      .text('TOTAL', pageWidth - 80, tableTop + 20, { width: 70, align: 'right' });

    const fmt = (n) => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    doc.fillColor('#374151').fontSize(10).font('Helvetica')
      .text('Arriendo departamento amoblado', leftMargin + 10, tableTop + 45)
      .text(fmt(data.monto_neto), pageWidth - 160, tableTop + 45, { width: 70, align: 'right' })
      .text(fmt(data.monto_total), pageWidth - 80, tableTop + 45, { width: 70, align: 'right' });

    doc.moveTo(leftMargin, tableTop + 70).lineTo(pageWidth, tableTop + 70).stroke('#e5e7eb');

    const yTotal = tableTop + 80;
    doc.fontSize(9).font('Helvetica').fillColor('#6b7280')
      .text('Subtotal', leftMargin + 300, yTotal, { width: 100, align: 'right' })
      .text(fmt(data.monto_neto), pageWidth - 80, yTotal, { width: 70, align: 'right' });
    doc.fontSize(9).font('Helvetica').fillColor('#6b7280')
      .text('IVA 19%', leftMargin + 300, yTotal + 18, { width: 100, align: 'right' })
      .text(fmt(data.iva || Math.round(data.monto_neto * 0.19)), pageWidth - 80, yTotal + 18, { width: 70, align: 'right' });

    doc.fillColor('#0f1d35').fontSize(12).font('Helvetica-Bold')
      .text('TOTAL', leftMargin + 300, yTotal + 42, { width: 100, align: 'right' })
      .fillColor('#c9942e').text(fmt(data.monto_total), pageWidth - 80, yTotal + 42, { width: 70, align: 'right' });

    doc.fillColor('#9ca3af').fontSize(8).font('Helvetica')
      .text('Esta cotización es válida por 30 días. Precios en pesos chilenos (CLP). Incluye IVA.', leftMargin, 700, { width: pageWidth - leftMargin });

    doc.end();
  } catch (error) {
    console.error('Error generando PDF:', error);
    res.status(500).json({ error: 'Error generando PDF' });
  }
});

module.exports = router;
