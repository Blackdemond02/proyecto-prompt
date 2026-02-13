# 📊 Diagramas del Sistema

## 1. Flujo de Autenticación
```
┌─────────────────┐
│  Usuario        │
│                 │
│ admin/admin123  │
└────────┬────────┘
         │
         ▼
┌──────────────────────┐
│   Página Login       │
│  (index.html)        │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────┐
│  Validar Datos       │
│  (auth.js)           │
└────────┬─────────────┘
         │
         ▼
┌──────────────────────┐
│  POST /api/login     │
│  (server.js)         │
└────────┬─────────────┘
         │
    ┌────┴─────────┐
    │              │
    ▼              ▼
  ✅ OK       ❌ ERROR
    │              │
    ▼              ▼
┌──────────┐   ┌──────────┐
│Token+Rol │   │Mostrar   │
│localStorage│  │Mensaje   │
└────┬─────┘   │Error     │
     │         └──────────┘
     ▼
┌──────────────────────┐
│   Dashboard          │
│   (Main Page)        │
└──────────────────────┘
```

## 2. Ciclo de Vida de una Orden

```
                    ┌─────────────┐
                    │   INICIO    │
                    └──────┬──────┘
                           │
                ┌──────────▼──────────┐
                │  FASE 1: REGISTRO   │
                │                     │
                │ • Cliente Ingresa   │
                │ • Selecciona Equipo │
                │ • Describe Falla    │
                │ • Sistema Genera    │
                │   Código (ORD-XXX)  │
                └──────────┬──────────┘
                           │
              ┌────────────▼────────────┐
              │  Estado: REGISTRADA     │
              │  Historial: 1 entrada   │
              └────────────┬────────────┘
                           │
                ┌──────────▼──────────┐
                │  FASE 2: ANÁLISIS   │
                │                     │
                │ • Técnico Revisa    │
                │ • Diagnóstico Real  │
                │ • Presupuesto       │
                │ • Tiempo Estimado   │
                └──────────┬──────────┘
                           │
              ┌────────────▼────────────┐
              │  Estado: DIAGNOSTICADA  │
              │  Historial: 2 entradas  │
              └────────────┬────────────┘
                           │
                ┌──────────▼──────────┐
                │  FASE 3: APROBACIÓN │
                │                     │
                │ • Cliente Aprueba   │
                │   Presupuesto       │
                └──────────┬──────────┘
                           │
              ┌────────────▼────────────┐
              │   Estado: APROBADA      │
              │  Historial: 3 entradas  │
              └────────────┬────────────┘
                           │
                ┌──────────▼──────────┐
                │  FASE 4: REPARACIÓN │
                │                     │
                │ • Técnico Repara    │
                │ • Usa Repuestos     │
                │ • Stock Decrece     │
                └──────────┬──────────┘
                           │
              ┌────────────▼────────────┐
              │  Estado: EN REPARACIÓN  │
              │  Historial: 4 entradas  │
              └────────────┬────────────┘
                           │
                ┌──────────▼──────────┐
                │  FASE 5: PRUEBAS    │
                │                     │
                │ • Equipos Funciona  │
                │ • Listo para Envío  │
                └──────────┬──────────┘
                           │
           ┌───────────────▼───────────────┐
           │  Estado: LISTA PARA ENTREGA   │
           │  Historial: 5 entradas        │
           └───────────────┬───────────────┘
                           │
                ┌──────────▼──────────┐
                │  FASE 6: ENTREGA    │
                │                     │
                │ • Cliente Recibe    │
                │ • Se Registra       │
                │ • Paga Servicio     │
                └──────────┬──────────┘
                           │
              ┌────────────▼────────────┐
              │   Estado: ENTREGADA     │
              │  Historial: 6 entradas  │
              └────────────┬────────────┘
                           │
                ┌──────────▼──────────┐
                │  FASE 7: CIERRE     │
                │                     │
                │ • Registro Final    │
                │ • Orden Archivada   │
                └──────────┬──────────┘
                           │
              ┌────────────▼────────────┐
              │    Estado: CERRADA      │
              │  Historial: 7 entradas  │
              └────────────┬────────────┘
                           │
                    ┌──────▼──────┐
                    │     FIN     │
                    └─────────────┘
```

## 3. Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────┐
│                    NAVEGADOR WEB                            │
│                  (Cliente Usuario)                          │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  index.html (Interfaz de Usuario)                    │  │
│  │  ├─ Login                                            │  │
│  │  ├─ Dashboard                                        │  │
│  │  ├─ Panel Órdenes                                   │  │
│  │  ├─ Nueva Orden                                      │  │
│  │  ├─ Gestión Clientes                                │  │
│  │  ├─ Inventario Repuestos                            │  │
│  │  └─ Panel Diagnósticos                              │  │
│  └──────────────────────────────────────────────────────┘  │
│                         │ Fetch API                        │
│                         ▼                                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  JavaScript (Lógica de Cliente)                      │  │
│  │  ├─ api.js (Cliente HTTP)                          │  │
│  │  ├─ auth.js (Autenticación)                        │  │
│  │  └─ app.js (Lógica Principal)                      │  │
│  └──────────────────────────────────────────────────────┘  │
│                         │ REST API                         │
└─────────────────────────┼─────────────────────────────────┘
                          │
                          │ HTTP/JSON
                          │
┌─────────────────────────▼─────────────────────────────────┐
│                    NODE.JS SERVER                         │
│                  (Servidor Backend)                       │
│                   Puerto: 5000                            │
│                                                           │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  Express.js (Framework)                             │ │
│  │  ├─ CORS habilitado                               │ │
│  │  ├─ Body Parser                                  │ │
│  │  └─ Error Handling                               │ │
│  └──────────────────────────────────────────────────────┘ │
│                      │                                    │
│  ┌─────────────────────▼─────────────────────────────┐    │
│  │  Rutas API (11 Endpoints)                       │    │
│  │  ├─ POST   /api/login                          │    │
│  │  ├─ GET    /api/ordenes                        │    │
│  │  ├─ POST   /api/ordenes                        │    │
│  │  ├─ PUT    /api/ordenes/:id/estado             │    │
│  │  ├─ GET    /api/clientes                       │    │
│  │  ├─ POST   /api/clientes                       │    │
│  │  ├─ POST   /api/diagnosticos                   │    │
│  │  ├─ GET    /api/repuestos                      │    │
│  │  ├─ PUT    /api/repuestos/:id                  │    │
│  │  └─ GET    /api/estadisticas                   │    │
│  └──────────────────────┬──────────────────────────┘    │
│                         │                               │
│  ┌──────────────────────▼──────────────────────────┐    │
│  │  Base de Datos en Memoria                     │    │
│  │  (8 Tablas JSON)                             │    │
│  │                                               │    │
│  │  ├─ usuarios         (3 registros)           │    │
│  │  ├─ clientes        (3 registros)           │    │
│  │  ├─ equipos         (3 registros)           │    │
│  │  ├─ ordenesReparacion (2 registros)        │    │
│  │  ├─ diagnosticos     (1 registro)           │    │
│  │  ├─ repuestos        (3 registros)          │    │
│  │  ├─ repuestosOrden   (1 registro)           │    │
│  │  └─ historialOrden   (3 registros)          │    │
│  └──────────────────────┬──────────────────────┘    │
│                         │                          │
│                    (Variables)                    │
│                                                   │
└───────────────────────────────────────────────────┘
```

## 4. Estructura de Carpetas

```
proyecto-taller-celulares/
│
├── backend/
│   ├── server.js                    ← Servidor + API completa
│   ├── package.json
│   └── src/                         ← Para expansión futura
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── routes/
│       └── utils/
│
├── frontend/
│   ├── package.json
│   └── public/
│       ├── index.html               ← 1 página con 8 secciones
│       ├── css/
│       │   └── styles.css           ← 800+ líneas CSS
│       └── js/
│           ├── api.js               ← Cliente API
│           ├── auth.js              ← Autenticación
│           └── app.js               ← Lógica Principal
│
├── database/                        ← Para SQL en futuro
│   └── (vacío actualmente)
│
├── docs/
│   └── README.md                    ← Documentación completa
│
├── INICIO_RAPIDO.md                 ← Guía de inicio
├── ESTRUCTURA.md                    ← Desglose de componentes
├── API_REFERENCE.md                 ← Referencia de endpoints
└── RESUMEN.md                       ← Resumen ejecutivo
```

## 5. Flujo de una Petición (Crear Orden)

```
USUARIO INGRESA DATOS
    │ (Rellena formulario)
    ▼
VALIDACIÓN CLIENTE
    │ (JavaScript valida)
    ▼
DATA → ┌────────────────────────────┐
       │ fetch POST /api/ordenes    │
       │ Headers:                   │
       │  - Authorization: token    │
       │  - Content-Type: JSON      │
       │ Body:                      │
       │  - id_cliente              │
       │  - id_equipo               │
       │  - falla_reportada         │
       └────────────┬───────────────┘
                    │ RED/HTTP
        ┌───────────▼──────────┐
        │  servidor.js         │
        │  app.post('/ordenes')│
        └───────────┬──────────┘
                    │
        ┌───────────▼──────────────────┐
        │ Validación Backend           │
        │ - ¿Token válido?             │
        │ - ¿Datos completos?          │
        │ - ¿IDs existen?              │
        └───────────┬──────────────────┘
                    │
        ┌───────────▼──────────────────┐
        │ Crear Orden                  │
        │ - Generar ID                 │
        │ - Generar Código (ORD-XXX)   │
        │ - Crear historial            │
        │ - Agregar a DB               │
        └───────────┬──────────────────┘
                    │
        ┌───────────▼──────────────────┐
        │ Respuesta (JSON)             │
        │ {                            │
        │   "id_orden": 3,             │
        │   "codigo_orden": "ORD-003", │
        │   "estado": "Registrada",    │
        │   ...                        │
        │ }                            │
        └───────────┬──────────────────┘
                    │ RED/HTTP
        ┌───────────▼──────────┐
        │  Browser recibe      │
        │  Procesa JSON        │
        └───────────┬──────────┘
                    │
        ┌───────────▼──────────────────┐
        │ Actualizar DOM                │
        │ - Mostrar éxito               │
        │ - Limpiar formulario          │
        │ - Ir a lista de órdenes       │
        │ - Mostrar orden creada        │
        └───────────┬──────────────────┘
                    │
USUARIO VE RESULTADO
    │ (Nueva orden en sistema)
    ▼
✅ ÉXITO
```

## 6. Estados y Transiciones

```
        ╔═════════════════════╗
        ║    REGISTRADA       ║
        ║   (Estado Inicial)  ║
        ╚═════════════════════╝
                 │
                 │ Técnico revisa
                 ▼
        ╔═════════════════════╗
        ║  DIAGNOSTICADA      ║
        ║  (Falla confirmada) ║
        ╚═════════════════════╝
                 │
                 │ Cliente aprueba
                 ▼
        ╔═════════════════════╗
        ║     APROBADA        ║
        ║  (Presupuestado)    ║
        ╚═════════════════════╝
                 │
                 │ Inicia trabajo
                 ▼
        ╔═════════════════════╗
        ║   EN REPARACIÓN     ║
        ║   (En proceso)      ║
        ╚═════════════════════╝
                 │
                 │ Termina reparación
                 ▼
        ╔═════════════════════╗
        ║ LISTA PARA ENTREGA  ║
        ║  (Pruebas OK)       ║
        ╚═════════════════════╝
                 │
                 │ Cliente recibe
                 ▼
        ╔═════════════════════╗
        ║     ENTREGADA       ║
        ║   (Cliente tiene)   ║
        ╚═════════════════════╝
                 │
                 │ Orden finalizada
                 ▼
        ╔═════════════════════╗
        ║      CERRADA        ║
        ║  (Archivo final)    ║
        ╚═════════════════════╝
```

## 7. Modelo de Datos (ER Simplificado)

```
┌─────────────┐         ┌──────────────┐
│  USUARIOS   │         │  CLIENTES    │
├─────────────┤         ├──────────────┤
│ id_usuario  │         │ id_cliente   │
│ nombre      │         │ nombre       │
│ contraseña  │         │ telefono     │
│ rol         │         │ email        │
└─────────────┘         └──────┬───────┘
                                │1:N
                                │
                                ▼
                    ┌──────────────────────┐
                    │  ORDENES REPARACION  │
                    ├──────────────────────┤
                    │ id_orden             │
                    │ codigo_orden (FK)    │
                    │ id_cliente (FK) ────┐
                    │ id_equipo (FK) ─────┤
                    │ falla_reportada      │
                    │ estado               │
                    │ fecha_ingreso        │
                    └──────────────────────┘
                            │ 1:1
                            ▼
                    ┌──────────────────┐
                    │  DIAGNOSTICOS    │
                    ├──────────────────┤
                    │ id_diagnostico   │
                    │ id_orden (FK)    │
                    │ falla_real       │
                    │ costo            │
                    │ tiempo_estimado  │
                    └──────────────────┘

┌─────────────┐         ┌──────────────┐
│  EQUIPOS    │         │  REPUESTOS   │
├─────────────┤         ├──────────────┤
│ id_equipo   │         │ id_repuesto  │
│ marca       │         │ nombre       │
│ modelo      │         │ precio       │
└─────────────┘         │ stock        │
    ↑                   └──────────────┘
    │                        │
    └────────────────────────┤ N:M
     1:N                     │
     │ (Órdenes)            ▼
     │            ┌──────────────────┐
     │            │ REPUESTOS ORDEN  │
     │            ├──────────────────┤
     │            │ id               │
     │            │ id_orden (FK)    │
     │            │ id_repuesto (FK) │
     │            │ cantidad         │
     │            └──────────────────┘
     │
     │ (en Órdenes)
     └─ id_equipo (FK)

┌──────────────────┐
│ HISTORIAL ORDEN  │
├──────────────────┤
│ id               │
│ id_orden (FK)    │
│ estado           │
│ fecha            │
└──────────────────┘
```

## 8. Ciclo de Desarrollo (Iterativo)

```
FASE 1: ANÁLISIS
    │ ├─ Requisitos del cliente
    │ ├─ Definir base de datos
    │ └─ Diseñar interfaz
    ▼
FASE 2: DISEÑO
    │ ├─ Diagrama de datos
    │ ├─ Mockups UI
    │ └─ Arquitectura
    ▼
FASE 3: DESARROLLO BACKEND
    │ ├─ Crear server.js
    │ ├─ Implementar APIs
    │ └─ Base de datos en memoria
    ▼
FASE 4: DESARROLLO FRONTEND
    │ ├─ HTML estructura
    │ ├─ CSS responsive
    │ └─ JavaScript lógica
    ▼
FASE 5: INTEGRACIÓN
    │ ├─ Conectar frontend a backend
    │ ├─ Probar endpoints
    │ └─ Validar flujos
    ▼
FASE 6: TESTING
    │ ├─ Pruebas funcionales
    │ ├─ Pruebas responsive
    │ └─ Casos de error
    ▼
FASE 7: DOCUMENTACIÓN
    │ ├─ Guías de usuario
    │ ├─ Referencia API
    │ └─ Diagramas
    ▼
FASE 8: PRESENTACIÓN
    │ ├─ Demo en vivo
    │ ├─ Entrega de código
    │ └─ Capacitación
    ▼
✅ COMPLETADO
```

---

**Todos los diagramas generados:** Febrero 10, 2025
