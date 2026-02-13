# 🔌 Guía de Uso de la API REST

## 🚀 Base URL

```
http://localhost:5000/api
```

## 🔑 Autenticación

### Login

**Endpoint:** `POST /api/login`

**Request:**
```json
{
  "nombre": "admin",
  "contraseña": "admin123"
}
```

**Response:**
```json
{
  "id_usuario": 1,
  "nombre": "admin",
  "rol": "Administrador",
  "token": 1
}
```

**Uso:**
Guarde el `token` en el header `Authorization` para siguientes peticiones.

---

## 📋 Órdenes de Reparación

### Obtener Todas las Órdenes

**Endpoint:** `GET /api/ordenes`

**Headers:**
```
Authorization: 1
```

**Response:**
```json
[
  {
    "id_orden": 1,
    "codigo_orden": "ORD-001",
    "id_cliente": 1,
    "id_equipo": 1,
    "falla_reportada": "Pantalla rota",
    "estado": "Registrada",
    "fecha_ingreso": "2025-02-10",
    "cliente": {
      "id_cliente": 1,
      "nombre": "Juan Pérez",
      "telefono": "3001234567",
      "email": "juan@email.com"
    },
    "equipo": {
      "id_equipo": 1,
      "marca": "Samsung",
      "modelo": "Galaxy A12"
    },
    "diagnostico": null
  }
]
```

### Filtrar Órdenes por Estado

**Endpoint:** `GET /api/ordenes?estado=Registrada`

**Estados válidos:**
- `Registrada`
- `Diagnosticada`
- `Aprobada`
- `En reparación`
- `Lista para entrega`
- `Entregada`
- `Cerrada`

**Response:** Array filtrado de órdenes

### Obtener Detalle de Orden

**Endpoint:** `GET /api/ordenes/:id`

**Ejemplo:** `GET /api/ordenes/1`

**Response:**
```json
{
  "id_orden": 1,
  "codigo_orden": "ORD-001",
  "id_cliente": 1,
  "id_equipo": 1,
  "falla_reportada": "Pantalla rota",
  "estado": "Registrada",
  "fecha_ingreso": "2025-02-10",
  "cliente": { ... },
  "equipo": { ... },
  "diagnostico": null,
  "repuestos": [],
  "historial": [
    {
      "id": 1,
      "id_orden": 1,
      "estado": "Registrada",
      "fecha": "2025-02-10 10:30:00"
    }
  ]
}
```

### Crear Nueva Orden

**Endpoint:** `POST /api/ordenes`

**Headers:**
```
Authorization: 1
Content-Type: application/json
```

**Request:**
```json
{
  "id_cliente": 1,
  "id_equipo": 2,
  "falla_reportada": "Batería no carga"
}
```

**Response:**
```json
{
  "id_orden": 3,
  "codigo_orden": "ORD-003",
  "id_cliente": 1,
  "id_equipo": 2,
  "falla_reportada": "Batería no carga",
  "estado": "Registrada",
  "fecha_ingreso": "2025-02-10"
}
```

### Actualizar Estado de Orden

**Endpoint:** `PUT /api/ordenes/:id/estado`

**Request:**
```json
{
  "estado": "En reparación"
}
```

**Response:**
```json
{
  "id_orden": 1,
  "codigo_orden": "ORD-001",
  "id_cliente": 1,
  "id_equipo": 1,
  "falla_reportada": "Pantalla rota",
  "estado": "En reparación",
  "fecha_ingreso": "2025-02-10"
}
```

---

## 👥 Clientes

### Obtener Todos los Clientes

**Endpoint:** `GET /api/clientes`

**Response:**
```json
[
  {
    "id_cliente": 1,
    "nombre": "Juan Pérez",
    "telefono": "3001234567",
    "email": "juan@email.com"
  },
  {
    "id_cliente": 2,
    "nombre": "María García",
    "telefono": "3109876543",
    "email": "maria@email.com"
  }
]
```

### Crear Nuevo Cliente

**Endpoint:** `POST /api/clientes`

**Request:**
```json
{
  "nombre": "Pedro González",
  "telefono": "3167891234",
  "email": "pedro@email.com"
}
```

**Response:**
```json
{
  "id_cliente": 4,
  "nombre": "Pedro González",
  "telefono": "3167891234",
  "email": "pedro@email.com"
}
```

---

## 🔍 Diagnósticos

### Crear Diagnóstico

**Endpoint:** `POST /api/diagnosticos`

**Request:**
```json
{
  "id_orden": 2,
  "falla_real": "Puerto de carga dañado",
  "costo": 150000,
  "tiempo_estimado": "2 días"
}
```

**Response:**
```json
{
  "id_diagnostico": 2,
  "id_orden": 2,
  "falla_real": "Puerto de carga dañado",
  "costo": 150000,
  "tiempo_estimado": "2 días"
}
```

**Nota:** Crear un diagnóstico automáticamente cambia el estado de la orden a "Diagnosticada"

---

## 🛠️ Repuestos

### Obtener Inventario

**Endpoint:** `GET /api/repuestos`

**Response:**
```json
[
  {
    "id_repuesto": 1,
    "nombre": "Pantalla Samsung A12",
    "precio": 200000,
    "stock": 5
  },
  {
    "id_repuesto": 2,
    "nombre": "Batería iPhone 12",
    "precio": 150000,
    "stock": 8
  }
]
```

### Actualizar Stock

**Endpoint:** `PUT /api/repuestos/:id`

**Request:**
```json
{
  "stock": 10
}
```

**Response:**
```json
{
  "id_repuesto": 1,
  "nombre": "Pantalla Samsung A12",
  "precio": 200000,
  "stock": 10
}
```

---

## 📊 Estadísticas

### Obtener Dashboard Stats

**Endpoint:** `GET /api/estadisticas`

**Response:**
```json
{
  "totalOrdenes": 2,
  "ordenesRegistradas": 1,
  "ordenesDiagnosticadas": 1,
  "ordenesEnReparacion": 0,
  "ordenesEntregadas": 0,
  "totalClientes": 3,
  "totalRepuestos": 3,
  "stockTotal": 25,
  "estadoPorMes": {
    "2025-02": 2
  }
}
```

---

## 📝 Ejemplos Prácticos con cURL

### 1. Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"nombre":"admin","contraseña":"admin123"}'
```

### 2. Obtener Órdenes
```bash
curl -X GET http://localhost:5000/api/ordenes \
  -H "Authorization: 1"
```

### 3. Crear Orden
```bash
curl -X POST http://localhost:5000/api/ordenes \
  -H "Authorization: 1" \
  -H "Content-Type: application/json" \
  -d '{
    "id_cliente": 1,
    "id_equipo": 1,
    "falla_reportada": "Pantalla rota"
  }'
```

### 4. Actualizar Estado
```bash
curl -X PUT http://localhost:5000/api/ordenes/1/estado \
  -H "Authorization: 1" \
  -H "Content-Type: application/json" \
  -d '{"estado":"En reparación"}'
```

### 5. Crear Cliente
```bash
curl -X POST http://localhost:5000/api/clientes \
  -H "Authorization: 1" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Carlos López",
    "telefono": "3156789012",
    "email": "carlos@email.com"
  }'
```

---

## 🧪 Ejemplos Prácticos con JavaScript (Fetch API)

### 1. Login
```javascript
const response = await fetch('http://localhost:5000/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    nombre: 'admin',
    contraseña: 'admin123'
  })
});

const usuario = await response.json();
console.log(usuario.token); // Guardar para futuras requests
```

### 2. Obtener Órdenes
```javascript
const response = await fetch('http://localhost:5000/api/ordenes', {
  headers: { 'Authorization': token }
});

const ordenes = await response.json();
console.log(ordenes);
```

### 3. Crear Orden
```javascript
const response = await fetch('http://localhost:5000/api/ordenes', {
  method: 'POST',
  headers: {
    'Authorization': token,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    id_cliente: 1,
    id_equipo: 2,
    falla_reportada: 'No prende'
  })
});

const nuevaOrden = await response.json();
console.log(nuevaOrden.codigo_orden);
```

### 4. Filtrar por Estado
```javascript
const response = await fetch('http://localhost:5000/api/ordenes?estado=En reparación', {
  headers: { 'Authorization': token }
});

const ordenes = await response.json();
console.log(ordenes); // Solo órdenes en reparación
```

### 5. Actualizar Estado
```javascript
const response = await fetch('http://localhost:5000/api/ordenes/1/estado', {
  method: 'PUT',
  headers: {
    'Authorization': token,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    estado: 'Entregada'
  })
});

const ordenActualizada = await response.json();
console.log(ordenActualizada);
```

---

## ⚠️ Códigos de Error

| Código | Descripción | Solución |
|--------|-------------|----------|
| 400 | Bad Request | Verifique datos enviados |
| 401 | Unauthorized | Proporcione token válido |
| 404 | Not Found | Recurso no existe |
| 500 | Server Error | Error interno del servidor |

---

## 💡 Tips de Uso

1. **Guarde el token** después de login para todas las requests posteriores
2. **Use filtros** para órdenes con muchos registros
3. **Verifique estados válidos** antes de actualizar
4. **Los IDs empiezan en 1** y se incrementan
5. **Las fechas** están en formato YYYY-MM-DD
6. **Los códigos de orden** se generan automáticamente

---

**Última actualización:** Febrero 10, 2025
