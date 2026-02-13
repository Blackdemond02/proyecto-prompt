# 📱 Sistema de Gestión de Órdenes de Reparación - Taller de Celulares

## 🎯 Descripción del Proyecto

Sistema web profesional para la gestión integral de órdenes de reparación en un taller de celulares. Permite registrar, organizar y dar seguimiento en tiempo real a todas las órdenes de reparación, garantizando un control preciso del estado de cada equipo.

## 🏗️ Arquitectura

### Stack Tecnológico

**Backend:**
- Node.js
- Express.js
- Base de datos en memoria (sin persistencia - para presentación)

**Frontend:**
- HTML5
- CSS3 (Responsive)
- JavaScript Vanilla (ES6+)
- Font Awesome Icons

### Arquitectura en Capas

```
┌─────────────────────────────────────────────┐
│         CAPA DE PRESENTACIÓN               │
│  (Frontend - HTML, CSS, JavaScript)        │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────v──────────────────────────┐
│      CAPA DE LÓGICA DE NEGOCIO            │
│    (Backend - Express.js, Rutas API)       │
└──────────────────┬──────────────────────────┘
                   │
┌──────────────────v──────────────────────────┐
│       CAPA DE DATOS                        │
│   (Base de datos en memoria)               │
└─────────────────────────────────────────────┘
```

## 📋 Estructura del Proyecto

```
proyecto-taller-celulares/
├── backend/
│   ├── package.json
│   ├── server.js (Servidor Express + Base de datos en memoria)
│   └── src/ (Estructura preparada para expansión)
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       └── utils/
│
├── frontend/
│   ├── package.json
│   └── public/
│       ├── index.html (Interfaz principal)
│       ├── css/
│       │   └── styles.css (Estilos responsive)
│       └── js/
│           ├── api.js (Cliente API)
│           ├── auth.js (Autenticación)
│           └── app.js (Lógica aplicativa)
│
├── database/
│   └── (Para esquemas SQL cuando se implemente persistencia)
│
└── docs/
    └── README.md (Este archivo)
```

## 🗄️ Base de Datos (Estructura)

### Tablas Implementadas

#### **usuarios**
```sql
id_usuario | nombre   | contraseña | rol
-----------|----------|------------|--------------------
1          | admin    | admin123   | Administrador
2          | servicio | servicio123| Servicio al Cliente
3          | tecnico  | tecnico123 | Técnico
```

#### **clientes**
```sql
id_cliente | nombre        | telefono   | email
-----------|---------------|------------|-----------------
1          | Juan Pérez    | 3001234567 | juan@email.com
2          | María García  | 3109876543 | maria@email.com
3          | Carlos López  | 3156789012 | carlos@email.com
```

#### **equipos**
```sql
id_equipo | marca    | modelo
----------|----------|------------------
1         | Samsung  | Galaxy A12
2         | iPhone   | 12 Pro
3         | Xiaomi   | Redmi Note 10
```

#### **ordenesReparacion**
```sql
id_orden | codigo_orden | id_cliente | id_equipo | falla_reportada | estado        | fecha_ingreso
---------|--------------|------------|-----------|-----------------|---------------|---------------
1        | ORD-001      | 1          | 1         | Pantalla rota   | Registrada    | 2025-02-10
2        | ORD-002      | 2          | 2         | No carga        | Diagnosticada | 2025-02-09
```

#### **diagnosticos**
```sql
id_diagnostico | id_orden | falla_real              | costo   | tiempo_estimado
---------------|----------|------------------------|---------|------------------
1              | 2        | Puerto de carga dañado | 150000  | 2 días
```

#### **repuestos**
```sql
id_repuesto | nombre                   | precio | stock
------------|--------------------------|--------|-------
1           | Pantalla Samsung A12     | 200000 | 5
2           | Batería iPhone 12        | 150000 | 8
3           | Puerto de carga          | 80000  | 12
```

#### **repuestosOrden**
```sql
id | id_orden | id_repuesto | cantidad
---|----------|-------------|----------
1  | 2        | 3           | 1
```

#### **historialOrden**
```sql
id | id_orden | estado       | fecha
---|----------|--------------|-------------------
1  | 1        | Registrada   | 2025-02-10 10:30:00
2  | 2        | Registrada   | 2025-02-09 11:00:00
3  | 2        | Diagnosticada| 2025-02-10 09:00:00
```

## 🔐 Autenticación y Roles

### Usuarios de Prueba

| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| admin | admin123 | Administrador |
| servicio | servicio123 | Servicio al Cliente |
| tecnico | tecnico123 | Técnico |

## 🚀 Procesos del Negocio Implementados

### 1️⃣ Registro del Equipo
- ✅ Formulario web para registrar el dispositivo
- ✅ Registro de la falla reportada
- ✅ Generación automática de número de orden
- ✅ Creación automática de cliente si es nuevo

### 2️⃣ Diagnóstico Técnico
- ✅ Panel para revisar órdenes pendientes
- ✅ Registro de falla real y repuestos necesarios
- ✅ Tiempo estimado y costo presupuestado

### 3️⃣ Reparación del Equipo
- ✅ Actualización del estado durante reparación
- ✅ Control visual del progreso

### 4️⃣ Control de Repuestos
- ✅ Módulo de inventario web
- ✅ Visualización de stock disponible
- ✅ Alertas de bajo stock

### 5️⃣ Pruebas de Funcionamiento
- ✅ Seguimiento de cambios de estado

### 6️⃣ Entrega del Equipo
- ✅ Actualización de estado a "Entregada"

### 7️⃣ Cierre de la Orden
- ✅ Cambio de estado a "Cerrada"
- ✅ Guardado de historial completo

## 📊 Estados de la Orden

| Estado | Color | Descripción |
|--------|-------|-------------|
| Registrada | Amarillo | Orden creada, pendiente de diagnóstico |
| Diagnosticada | Cian | Diagnóstico completado, pendiente aprobación |
| Aprobada | Azul | Cliente aprobó presupuesto |
| En reparación | Púrpura | Equipo en proceso de reparación |
| Lista para entrega | Verde | Reparación completada, esperando entrega |
| Entregada | Verde oscuro | Entregada al cliente |
| Cerrada | Gris | Orden finalizada |

## 🔧 API REST - Endpoints

### Autenticación
```
POST /api/login
Body: { "nombre": "admin", "contraseña": "admin123" }
Response: { "id_usuario": 1, "nombre": "admin", "rol": "Administrador", "token": 1 }
```

### Órdenes
```
GET /api/ordenes?estado=Registrada        // Obtener órdenes (con filtro opcional)
GET /api/ordenes/:id                      // Obtener detalle de orden
POST /api/ordenes                         // Crear nueva orden
PUT /api/ordenes/:id/estado               // Actualizar estado
```

### Clientes
```
GET /api/clientes                         // Obtener todos los clientes
POST /api/clientes                        // Crear nuevo cliente
```

### Diagnósticos
```
POST /api/diagnosticos                    // Crear diagnóstico
```

### Repuestos
```
GET /api/repuestos                        // Obtener inventario
PUT /api/repuestos/:id                    // Actualizar stock
```

### Estadísticas
```
GET /api/estadisticas                     // Obtener dashboard stats
```

## 💻 Instalación y Ejecución

### Requisitos Previos
- Node.js v14+
- npm o yarn

### Pasos de Instalación

#### 1. Instalar Backend
```bash
cd proyecto-taller-celulares/backend
npm install
node server.js
```

El servidor inicia en: `http://localhost:5000`

#### 2. Servir Frontend
```bash
# Opción 1: Usando Python (si está instalado)
cd ../frontend/public
python -m http.server 3000

# Opción 2: Usando http-server (npm)
npm install -g http-server
http-server -p 3000

# Opción 3: Abrir directamente en el navegador
Abrir archivo: proyecto-taller-celulares/frontend/public/index.html
```

Frontend accesible en: `http://localhost:3000`

### Credenciales de Prueba
- **Usuario:** admin
- **Contraseña:** admin123

## 🎨 Características de la Interfaz

### Dashboard
- 📊 Estadísticas en tiempo real
- 📋 Órdenes recientes
- ⚠️ Alertas de bajo stock

### Gestión de Órdenes
- 📝 Crear nueva orden
- 🔍 Filtrar por estado
- 👁️ Ver detalle completo
- 📈 Historial de cambios
- 🔄 Actualizar estado

### Panel de Clientes
- 👥 Listado de clientes
- ➕ Registrar nuevo cliente
- 📞 Información de contacto

### Inventario de Repuestos
- 🛠️ Visualizar disponibilidad
- 💰 Precios unitarios
- ⚠️ Control de stock

### Panel de Diagnósticos
- 🔍 Órdenes diagnosticadas
- 📋 Detalles de falla y presupuesto

## 📱 Responsive Design

La aplicación es **100% responsive**:
- ✅ Desktop (1920x1080+)
- ✅ Tablet (768px+)
- ✅ Mobile (320px+)

### Breakpoints
- **Desktop:** >1200px
- **Tablet:** 768px - 1199px
- **Mobile:** <768px

## 🎓 Próximos Pasos para Producción

Para convertir esto a un sistema de producción:

1. **Base de Datos Real**
   - Migrar a MySQL/SQL Server
   - Implementar migrations
   - Añadir índices y constraints

2. **Seguridad**
   - Implementar JWT para autenticación
   - Hash de contraseñas (bcrypt)
   - HTTPS/SSL
   - Rate limiting

3. **Validación**
   - Validación en backend
   - Sanitización de inputs
   - CORS configurado

4. **Logging y Monitoreo**
   - Sistema de logs
   - Monitoreo de errores
   - Analytics

5. **Testing**
   - Tests unitarios
   - Tests de integración
   - E2E testing

6. **Infraestructura**
   - Docker containers
   - CI/CD pipeline
   - Hosting (AWS, Heroku, etc.)

## 📖 Documentación Adicional

### Convenciones de Código
- Nombres en camelCase para variables y funciones
- Nombres en UPPER_CASE para constantes
- Comentarios explicativos en secciones principales
- Código organizado en módulos

### Estructura de Respuestas API

**Éxito:**
```json
{
  "id_orden": 1,
  "codigo_orden": "ORD-001",
  "estado": "Registrada",
  ...
}
```

**Error:**
```json
{
  "mensaje": "Descripción del error"
}
```

## 🤝 Soporte

Para reportar bugs o sugerir mejoras, contacte al equipo de desarrollo.

## 📄 Licencia

Este proyecto es de uso interno para el taller de reparación de celulares.

---

**Última actualización:** Febrero 10, 2025
**Versión:** 1.0.0
