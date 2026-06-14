CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS fotos (
  id SERIAL PRIMARY KEY,
  url VARCHAR(500) NOT NULL,
  orden INTEGER DEFAULT 0,
  es_principal BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS calendario (
  id SERIAL PRIMARY KEY,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NOT NULL,
  estado VARCHAR(20) NOT NULL CHECK (estado IN ('disponible', 'reservado', 'bloqueado')),
  cliente_nombre VARCHAR(255),
  cliente_email VARCHAR(255),
  cliente_telefono VARCHAR(50),
  notas TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tarifas (
  id SERIAL PRIMARY KEY,
  tipo VARCHAR(20) UNIQUE NOT NULL CHECK (tipo IN ('diario', 'semanal', 'mensual')),
  valor DECIMAL(12,2) NOT NULL,
  descuento DECIMAL(5,2) DEFAULT 0,
  activo BOOLEAN DEFAULT true,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS consultas (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  telefono VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  fecha_ingreso DATE,
  fecha_salida DATE,
  tipo_arriendo VARCHAR(20) CHECK (tipo_arriendo IN ('diario', 'semanal', 'mensual')),
  mensaje TEXT,
  estado VARCHAR(20) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'contactado', 'cerrado')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS configuracion (
  id SERIAL PRIMARY KEY,
  clave VARCHAR(100) UNIQUE NOT NULL,
  valor TEXT NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO configuracion (clave, valor) VALUES
  ('nombre_departamento', 'Departamento Vista al Mar'),
  ('descripcion', 'Hermoso departamento completamente amoblado con vista panorámica. Ideal para vacaciones o estadías prolongadas.'),
  ('direccion', 'Av. del Mar 123, Viña del Mar, Chile'),
  ('whatsapp', '56912345678'),
  ('correo_contacto', 'contacto@departamento.cl'),
  ('facebook', ''),
  ('instagram', ''),
  ('meta_titulo', 'Departamento Vista al Mar | Arriendo Diario, Semanal y Mensual'),
  ('meta_descripcion', 'Hermoso departamento frente al mar. Arriendo diario, semanal y mensual. Amoblado, vista panorámica, excelente ubicación.')
ON CONFLICT (clave) DO NOTHING;

INSERT INTO tarifas (tipo, valor, descuento) VALUES
  ('diario', 80000, 0),
  ('semanal', 490000, 12),
  ('mensual', 1680000, 30)
ON CONFLICT (tipo) DO NOTHING;

INSERT INTO usuarios (email, password, nombre) VALUES
  ('admin@departamento.cl', '$2a$10$dummy$hash$para$cambiar$en$init', 'Administrador')
ON CONFLICT (email) DO NOTHING;
