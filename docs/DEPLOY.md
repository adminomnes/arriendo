# Guía de Despliegue

## Requisitos

- Node.js 18+
- PostgreSQL 14+
- npm

## Instalación

### 1. Clonar el proyecto

```bash
cd tu-directorio
# El proyecto ya está en esta carpeta
```

### 2. Instalar dependencias

**Windows:**
```bash
scripts\install.bat
```

**Linux/Mac:**
```bash
chmod +x scripts/install.sh
./scripts/install.sh
```

### 3. Configurar base de datos

1. Asegúrate de que PostgreSQL esté corriendo
2. Crea la base de datos:
   ```sql
   CREATE DATABASE arriendo_db;
   ```
3. Edita `backend/.env` con tus credenciales:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=arriendo_db
   DB_USER=postgres
   DB_PASSWORD=tu_contraseña
   JWT_SECRET=un_secreto_seguro_aqui
   ```

### 4. Inicializar base de datos

```bash
cd backend
npm run db:init
```

Esto creará las tablas y el usuario administrador por defecto:
- **Email:** admin@departamento.cl
- **Password:** admin123

### 5. Iniciar el proyecto

**Desarrollo (dos terminales):**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

**O con un solo comando (Windows):**
```bash
scripts\start.bat
```

## Producción

### Construir frontend

```bash
cd frontend
npm run build
```

Los archivos estáticos se generan en `frontend/dist/`.

### Configurar Nginx (ejemplo)

```nginx
server {
    listen 80;
    server_name tudominio.com;

    # Frontend
    location / {
        root /var/www/arriendo/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # API
    location /api/ {
        proxy_pass http://127.0.0.1:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # Uploads
    location /uploads/ {
        proxy_pass http://127.0.0.1:4000;
    }
}
```

### Usar PM2 para el backend

```bash
npm install -g pm2
cd backend
pm2 start src/index.js --name arriendo-api
pm2 save
```

## Estructura del Proyecto

```
pagina-arriendo/
├── backend/
│   ├── src/
│   │   ├── config/       # Configuración BD y schema
│   │   ├── middleware/    # Auth middleware
│   │   ├── routes/       # API routes
│   │   └── index.js      # Servidor Express
│   ├── uploads/          # Imágenes subidas
│   ├── .env              # Variables de entorno
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   ├── pages/        # Páginas
│   │   ├── context/      # Auth context
│   │   ├── api.js        # Cliente Axios
│   │   └── App.jsx       # Router principal
│   ├── public/           # Archivos estáticos
│   └── package.json
├── scripts/              # Scripts de instalación
├── docs/                 # Documentación
└── .gitignore
```

## Seguridad

- Cambiar JWT_SECRET en producción
- Usar HTTPS siempre
- Cambiar contraseña admin por defecto
- Configurar CORS con el dominio real
