#!/bin/bash
echo "============================================"
echo "Instalacion - Sistema Arriendo Departamento"
echo "============================================"
echo ""

DIR="$(cd "$(dirname "$0")" && pwd)"

echo "1. Instalando dependencias del backend..."
cd "$DIR/../backend"
npm install
if [ $? -ne 0 ]; then
    echo "Error instalando backend"
    exit 1
fi

echo ""
echo "2. Instalando dependencias del frontend..."
cd "$DIR/../frontend"
npm install
if [ $? -ne 0 ]; then
    echo "Error instalando frontend"
    exit 1
fi

echo ""
echo "3. Instalacion completada."
echo ""
echo "Para inicializar la base de datos:"
echo "  1) Asegurate de tener PostgreSQL corriendo"
echo "  2) Crea la base de datos: arriendo_db"
echo "  3) Configura backend/.env con tus credenciales"
echo "  4) Ejecuta: cd backend && npm run db:init"
echo ""
echo "Para iniciar el servidor:"
echo "  Terminal 1: cd backend && npm run dev"
echo "  Terminal 2: cd frontend && npm run dev"
echo ""
echo "Usuario admin por defecto:"
echo "  Email: admin@departamento.cl"
echo "  Password: admin123"
echo ""
