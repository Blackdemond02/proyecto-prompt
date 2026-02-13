# 🚀 Guía de Inicio Rápido

## ⚡ Ejecución en 5 Minutos

### Opción 1: Ejecución Manual (Recomendado para Presentación)

#### Paso 1: Iniciar Backend
```bash
cd "c:\Users\PC\Desktop\Pagina prompt\proyecto-taller-celulares\backend"
npm install
node server.js
```

**Output esperado:**
```
🚀 Servidor corriendo en http://localhost:5000
📚 API Base: http://localhost:5000/api

Usuarios de prueba:
  - Usuario: admin, Contraseña: admin123
  - Usuario: servicio, Contraseña: servicio123
  - Usuario: tecnico, Contraseña: tecnico123
```

#### Paso 2: Abrir Frontend
Opción A - Usando Python (si está instalado):
```bash
cd "c:\Users\PC\Desktop\Pagina prompt\proyecto-taller-celulares\frontend\public"
python -m http.server 3000
```

Opción B - Abrir directamente en navegador:
```
Abrir archivo: c:\Users\PC\Desktop\Pagina prompt\proyecto-taller-celulares\frontend\public\index.html
```

#### Paso 3: Acceder a la Aplicación
- **URL:** `http://localhost:3000` (si usó Python)
- O abra el archivo HTML directamente en el navegador

### Paso 4: Iniciar Sesión
```
Usuario: admin
Contraseña: admin123
```

## 📊 Demostración de Funcionalidades

### Dashboard
1. Inicie sesión
2. Verá el panel de control con estadísticas en tiempo real

### Crear Una Orden
1. Haga clic en "Nueva Orden"
2. Seleccione un cliente (Juan Pérez, María García, etc.)
3. Seleccione un equipo (Samsung, iPhone, Xiaomi)
4. Describa la falla
5. Haga clic en "Crear Orden"

### Ver Detalles de Orden
1. Haga clic en "Órdenes"
2. Verá el listado de todas las órdenes
3. Haga clic en "Ver" para ver detalles
4. Puede actualizar el estado de la orden

### Gestionar Clientes
1. Haga clic en "Clientes"
2. Verá el listado de clientes registrados
3. Puede crear nuevos clientes desde "Nueva Orden"

### Ver Inventario
1. Haga clic en "Repuestos"
2. Verá tarjetas con todos los repuestos disponibles
3. Visualice stock y precios

### Panel de Diagnósticos
1. Haga clic en "Diagnósticos"
2. Verá órdenes que han sido diagnosticadas

## 🔄 Estados y Flujo de Trabajo

```
Registrada 
    ↓
Diagnosticada 
    ↓
Aprobada 
    ↓
En reparación 
    ↓
Lista para entrega 
    ↓
Entregada 
    ↓
Cerrada
```

## 🔑 Caracteres de Login por Rol

| Usuario | Contraseña | Rol | Permisos |
|---------|-----------|-----|----------|
| admin | admin123 | Administrador | Acceso total |
| servicio | servicio123 | Servicio al Cliente | Registrar órdenes, consultar estado |
| tecnico | tecnico123 | Técnico | Ver órdenes, registrar diagnósticos |

## ✨ Funcionalidades Principales

### ✅ Implementado
- [x] Autenticación por rol
- [x] CRUD completo de órdenes
- [x] Gestión de clientes
- [x] Inventario de repuestos en tiempo real
- [x] Panel de diagnósticos
- [x] Historial de cambios por orden
- [x] Estadísticas y dashboard
- [x] Filtros de órdenes por estado
- [x] Interfaz responsiva (mobile, tablet, desktop)
- [x] Base de datos en memoria para demostración

### 📋 Estructura preparada para expansión
- [x] Carpetas de controllers (backend/src/controllers)
- [x] Carpetas de routes (backend/src/routes)
- [x] Carpetas de middleware (backend/src/middleware)
- [x] Estructura escalable de frontend

## 🎯 Casos de Uso Demostrados

### Caso 1: Cliente Ingresa Equipo
1. Inicie sesión con usuario "servicio"
2. Vaya a "Nueva Orden"
3. Llene los datos y cree una orden
4. Verá código automático (ORD-XXX)

### Caso 2: Técnico Revisa Órdenes
1. Inicie sesión con usuario "tecnico"
2. Vaya a "Órdenes"
3. Haga clic en ver detalle
4. Actualice el estado a "En reparación"

### Caso 3: Ver Historial Completo
1. Vea una orden que ha cambiado de estado
2. En el detalle verá todos los cambios registrados
3. Fecha y hora de cada cambio

## 🌐 Navegación Responsiva

### Desktop (>1200px)
- Sidebar fijo izquierda
- Contenido principal amplio
- Buscador visible

### Tablet (768px - 1199px)
- Sidebar colapsable
- Tablas con scroll horizontal
- Botón hamburguesa

### Mobile (<768px)
- Sidebar como menú
- Stack vertical de formularios
- Botón flotante de menú

## 🛠️ Troubleshooting

### Puerto 5000 en uso
```bash
# Cambiar en server.js:
const PORT = 5001; // o cualquier otro puerto
```

### CORS Error
Asegúrese que el backend está corriendo en `http://localhost:5000`

### Página en blanco
- Verifique que está en `http://localhost:3000`
- Revise la consola (F12) para errores
- Asegúrese que el backend está corriendo

## 📌 Notas Importantes

- **Base de datos:** Los datos se almacenan en memoria. Recargue la página para resetear
- **Autenticación:** El token se guarda en localStorage
- **CORS:** Está habilitado para localhost
- **Responsive:** Redimensione el navegador para probar en diferentes dispositivos

## 🎬 Video Tutorial

Si necesita ayuda, siga los pasos:
1. Abra terminal en la carpeta backend
2. Ejecute `npm install && node server.js`
3. Abra nueva terminal en frontend/public
4. Ejecute `python -m http.server 3000`
5. Abra navegador en `http://localhost:3000`

---

**¡Sistema listo para usar! 🎉**
