-- Migration: Add reservas, pagos, garantias tables
-- Run with: node src/config/run-migrate.js

-- Extend calendario estado to include 'pendiente'
ALTER TABLE calendario DROP CONSTRAINT IF EXISTS calendario_estado_check;
ALTER TABLE calendario ADD CONSTRAINT calendario_estado_check
  CHECK (estado IN ('disponible', 'reservado', 'bloqueado', 'pendiente'));

-- Reservas table
CREATE TABLE IF NOT EXISTS reservas (
  id SERIAL PRIMARY KEY,
  cliente_nombre VARCHAR(255) NOT NULL,
  cliente_empresa VARCHAR(255),
  cliente_telefono VARCHAR(50) NOT NULL,
  cliente_email VARCHAR(255) NOT NULL,
  fecha_ingreso DATE NOT NULL,
  fecha_salida DATE NOT NULL,
  cantidad_personas INTEGER DEFAULT 1,
  estado VARCHAR(20) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'confirmada', 'cancelada')),
  monto_total DECIMAL(12,2),
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Pagos table
CREATE TABLE IF NOT EXISTS pagos (
  id SERIAL PRIMARY KEY,
  reserva_id INTEGER REFERENCES reservas(id) ON DELETE CASCADE,
  monto DECIMAL(12,2) NOT NULL,
  tipo VARCHAR(30) NOT NULL CHECK (tipo IN ('reserva_50', 'saldo', 'garantia', 'completo')),
  estado VARCHAR(20) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'pagado', 'parcial', 'devuelto')),
  fecha_pago DATE,
  observaciones TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Garantias table
CREATE TABLE IF NOT EXISTS garantias (
  id SERIAL PRIMARY KEY,
  reserva_id INTEGER REFERENCES reservas(id) ON DELETE CASCADE,
  monto DECIMAL(12,2) NOT NULL,
  estado VARCHAR(30) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'devuelta', 'retenida_parcial', 'retenida_total')),
  fecha_devolucion DATE,
  observaciones TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add column to reservas for pago_garantia reference
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS pago_garantia DECIMAL(12,2);
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS saldo_pendiente DECIMAL(12,2);
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS pago_reserva_50 DECIMAL(12,2);
