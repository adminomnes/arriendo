-- Migration V2: Roles, clientes, documentos, propiedades, accesos

-- 1. Add role column to usuarios
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS rol VARCHAR(30) DEFAULT 'admin';
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS activo BOOLEAN DEFAULT true;
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS ultimo_acceso TIMESTAMP;

-- 2. Update the calendario estado check to include pendiente
ALTER TABLE calendario DROP CONSTRAINT IF EXISTS calendario_estado_check;
ALTER TABLE calendario ADD CONSTRAINT calendario_estado_check
  CHECK (estado IN ('disponible', 'reservado', 'bloqueado', 'pendiente', 'mantenimiento'));

-- 3. Properties table (multi-propiedad)
CREATE TABLE IF NOT EXISTS propiedades (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  descripcion TEXT,
  direccion VARCHAR(500),
  ciudad VARCHAR(100) DEFAULT 'Antofagasta',
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Add propiedad_id to existing tables
ALTER TABLE calendario ADD COLUMN IF NOT EXISTS propiedad_id INTEGER REFERENCES propiedades(id);
ALTER TABLE fotos ADD COLUMN IF NOT EXISTS propiedad_id INTEGER REFERENCES propiedades(id);
ALTER TABLE tarifas ADD COLUMN IF NOT EXISTS propiedad_id INTEGER REFERENCES propiedades(id);
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS propiedad_id INTEGER REFERENCES propiedades(id);

-- 5. Update reservas with new fields
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS cliente_id INTEGER;
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS check_in TIMESTAMP;
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS check_out TIMESTAMP;
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS tipo_arriendo VARCHAR(20) DEFAULT 'diario';
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS numero_cotizacion VARCHAR(50);
ALTER TABLE reservas ADD COLUMN IF NOT EXISTS updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- 6. Clients table
CREATE TABLE IF NOT EXISTS clientes (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  rut VARCHAR(20),
  pasaporte VARCHAR(50),
  empresa VARCHAR(255),
  email VARCHAR(255) NOT NULL,
  telefono VARCHAR(50) NOT NULL,
  direccion VARCHAR(500),
  ciudad VARCHAR(100),
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_reserva_cliente') THEN
    ALTER TABLE reservas ADD CONSTRAINT fk_reserva_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id);
  END IF;
END $$;

-- 7. Documents table
CREATE TABLE IF NOT EXISTS documentos (
  id SERIAL PRIMARY KEY,
  reserva_id INTEGER REFERENCES reservas(id) ON DELETE CASCADE,
  cliente_id INTEGER REFERENCES clientes(id),
  tipo VARCHAR(30) NOT NULL CHECK (tipo IN ('contrato', 'cotizacion', 'factura', 'comprobante', 'foto', 'otro')),
  nombre VARCHAR(255) NOT NULL,
  archivo_url VARCHAR(500),
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Access log
CREATE TABLE IF NOT EXISTS historial_accesos (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER REFERENCES usuarios(id),
  email VARCHAR(255),
  accion VARCHAR(100) NOT NULL,
  ip VARCHAR(50),
  detalles TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Audit log for changes
CREATE TABLE IF NOT EXISTS auditoria (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER REFERENCES usuarios(id),
  tabla VARCHAR(50) NOT NULL,
  registro_id INTEGER,
  accion VARCHAR(20) NOT NULL,
  datos_anteriores JSONB,
  datos_nuevos JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. Cotizaciones table
CREATE TABLE IF NOT EXISTS cotizaciones (
  id SERIAL PRIMARY KEY,
  numero VARCHAR(50) UNIQUE NOT NULL,
  reserva_id INTEGER REFERENCES reservas(id),
  cliente_id INTEGER REFERENCES clientes(id),
  fecha_emision DATE NOT NULL DEFAULT CURRENT_DATE,
  fecha_expiracion DATE,
  monto_neto DECIMAL(12,2) NOT NULL,
  iva DECIMAL(12,2) NOT NULL,
  monto_total DECIMAL(12,2) NOT NULL,
  estado VARCHAR(20) DEFAULT 'emitida' CHECK (estado IN ('emitida', 'enviada', 'aceptada', 'vencida', 'cancelada')),
  enviada_email BOOLEAN DEFAULT false,
  enviada_whatsapp BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. Insert default property
INSERT INTO propiedades (nombre, slug, descripcion, direccion, ciudad)
VALUES ('Departamento Premium Antofagasta', 'departamento-premium-antofagasta', 'Departamento full amoblado en el corazón de Antofagasta.', 'Antofagasta, Chile', 'Antofagasta')
ON CONFLICT (slug) DO NOTHING;

-- 12. Seed default admin roles
UPDATE usuarios SET rol = 'super_admin' WHERE email = 'admin@departamento.cl';

-- 13. Update config
INSERT INTO configuracion (clave, valor) VALUES
  ('logo_url', ''),
  ('nombre_empresa', 'Arriendos Cofré & Godoy'),
  ('rut_empresa', '76.123.456-7'),
  ('direccion_empresa', 'Antofagasta, Chile'),
  ('telefono_empresa', '+56 9 1234 5678'),
  ('garantia_default', '200000'),
  ('iva', '19'),
  ('dias_descuento', '5'),
  ('porcentaje_descuento', '15'),
  ('valor_diario', '50000'),
   ('valor_mensual', '900000'),
   ('tarifa_mensual_promo', ''),
  ('moneda', 'CLP'),
  ('idioma', 'es'),
  ('nota_servicios', 'Sin pago de servicios incluidos. El arrendatario debe cubrir gastos básicos.')
ON CONFLICT (clave) DO NOTHING;

-- 14. Seed ejecutivo user for demo
INSERT INTO usuarios (email, password, nombre, rol) VALUES
  ('ejecutivo@arriendos.cl', '$2b$10$dummy$hash$para$ejecutivo$cambiar', 'Ejecutivo Demo', 'ejecutivo')
ON CONFLICT (email) DO NOTHING;
