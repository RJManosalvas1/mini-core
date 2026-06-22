# Mini Core Logística — MVC con Next.js

> Tutorial: filtrado de envíos por fechas para calcular el costo total por repartidor  
> Framework MVC: **Next.js 14** (React) + **PostgreSQL**

##  Video explicativo

https://youtu.be/sfcYxjtWkkI

---

##  Descripción

Aplicación web que demuestra el **patrón MVC** resolviendo un problema concreto de logística:  
dada una empresa con repartidores, envíos y zonas (cada zona con tarifa por kg), el sistema filtra  
los envíos por rango de fechas y calcula el costo total por repartidor.

### Estructura MVC del proyecto
mini-core-logistica/

├── models/

│   └── envioModel.js        ← MODEL: queries SQL a PostgreSQL

├── controllers/

│   └── envioController.js   ← CONTROLLER: lógica de negocio (cálculo de costos)

├── pages/

│   ├── api/

│   │   └── envios.js        ← API endpoint (puente HTTP entre Controller y View)

│   └── index.js             ← VIEW: formulario React + tabla de resultados

├── lib/

│   └── db.js                ← Conexión al pool de PostgreSQL

└── scripts/

└── seed.sql             ← Tablas + datos de prueba

**Flujo MVC:**  
`View (formulario)` → `GET /api/envios` → `Controller (calcula)` → `Model (consulta DB)` → `View (tabla)`

---

##  Correr el proyecto localmente

### Prerrequisitos
- Node.js 18+
- PostgreSQL instalado y corriendo (o una instancia en Railway/Render)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/RJManosalvas1/mini-core.git
cd mini-core

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local y colocar tu DATABASE_URL, por ejemplo:
# DATABASE_URL=postgresql://postgres:password@localhost:5432/logistica_db

# 4. Crear la base de datos e insertar datos de prueba
psql -U postgres -c "CREATE DATABASE logistica_db;"
psql -U postgres -d logistica_db -f scripts/seed.sql

# 5. Levantar el servidor de desarrollo
npm run dev
```

Abrir http://localhost:3000 en el navegador.

**Rango de prueba recomendado:** `2025-05-01` → `2025-05-31`

---

##  Proyecto deployado

**https://mini-core-production.up.railway.app/**

### Deploy en Railway (recomendado)

1. Crear cuenta en [railway.app](https://railway.app)
2. **New Project → Deploy from GitHub** → seleccionar este repositorio
3. **Add Database → PostgreSQL** (Railway genera la variable `DATABASE_URL` automáticamente)
4. En el **Query Editor** de Railway, ejecutar el contenido de `scripts/seed.sql`
5. Railway construye y deploya automáticamente con `npm run build && npm start`

---

- Correo institucional UDLA: `roberto.manosalvas@udla.edu.ec` 
