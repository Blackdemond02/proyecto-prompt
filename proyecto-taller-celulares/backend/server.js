const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// BASE DE DATOS EN MEMORIA
// ============================================

// Datos iniciales simulados
const database = {
  usuarios: [
    { id_usuario: 1, nombre: 'admin', contraseña: 'admin123', rol: 'Administrador' },
    { id_usuario: 2, nombre: 'servicio', contraseña: 'servicio123', rol: 'Servicio al Cliente' },
    { id_usuario: 3, nombre: 'tecnico', contraseña: 'tecnico123', rol: 'Técnico' }
  ],
  clientes: [
    { id_cliente: 1, nombre: 'Juan Pérez', telefono: '3001234567', email: 'juan@email.com' },
    { id_cliente: 2, nombre: 'María García', telefono: '3109876543', email: 'maria@email.com' },
    { id_cliente: 3, nombre: 'Carlos López', telefono: '3156789012', email: 'carlos@email.com' }
  ],
  equipos: [
    { id_equipo: 1, marca: 'Samsung', modelo: 'Galaxy A12' },
    { id_equipo: 2, marca: 'iPhone', modelo: '12 Pro' },
    { id_equipo: 3, marca: 'Xiaomi', modelo: 'Redmi Note 10' }
  ],
  ordenesReparacion: [
    {
      id_orden: 1,
      codigo_orden: 'ORD-001',
      id_cliente: 1,
      id_equipo: 1,
      falla_reportada: 'Pantalla rota',
      estado: 'Registrada',
      fecha_ingreso: '2025-02-10'
    },
    {
      id_orden: 2,
      codigo_orden: 'ORD-002',
      id_cliente: 2,
      id_equipo: 2,
      falla_reportada: 'No carga',
      estado: 'Diagnosticada',
      fecha_ingreso: '2025-02-09'
    }
  ],
  diagnosticos: [
    {
      id_diagnostico: 1,
      id_orden: 2,
      falla_real: 'Puerto de carga dañado',
      costo: 150000,
      tiempo_estimado: '2 días'
    }
  ],
  repuestos: [
    { id_repuesto: 1, nombre: 'Pantalla Samsung A12', precio: 200000, stock: 5 },
    { id_repuesto: 2, nombre: 'Batería iPhone 12', precio: 150000, stock: 8 },
    { id_repuesto: 3, nombre: 'Puerto de carga', precio: 80000, stock: 12 }
  ],
  repuestosOrden: [
    { id: 1, id_orden: 2, id_repuesto: 3, cantidad: 1 }
  ],
  historialOrden: [
    { id: 1, id_orden: 1, estado: 'Registrada', fecha: '2025-02-10 10:30:00' },
    { id: 2, id_orden: 2, estado: 'Registrada', fecha: '2025-02-09 11:00:00' },
    { id: 3, id_orden: 2, estado: 'Diagnosticada', fecha: '2025-02-10 09:00:00' }
  ]
};

// ============================================
// MIDDLEWARE DE AUTENTICACIÓN
// ============================================

const verificarAutenticacion = (req, res, next) => {
  const token = req.headers['authorization'];
  
  if (!token) {
    return res.status(401).json({ mensaje: 'Token no proporcionado' });
  }

  // Validar token simple (en producción usar JWT)
  const usuario = database.usuarios.find(u => u.id_usuario.toString() === token);
  
  if (!usuario) {
    return res.status(401).json({ mensaje: 'Token inválido' });
  }

  req.usuario = usuario;
  next();
};

// ============================================
// RUTAS - AUTENTICACIÓN
// ============================================

app.post('/api/login', (req, res) => {
  const { nombre, contraseña } = req.body;

  const usuario = database.usuarios.find(
    u => u.nombre === nombre && u.contraseña === contraseña
  );

  if (!usuario) {
    return res.status(400).json({ mensaje: 'Usuario o contraseña incorrectos' });
  }

  res.json({
    id_usuario: usuario.id_usuario,
    nombre: usuario.nombre,
    rol: usuario.rol,
    token: usuario.id_usuario
  });
});

// ============================================
// RUTAS - ÓRDENES DE REPARACIÓN
// ============================================

// Obtener todas las órdenes
app.get('/api/ordenes', verificarAutenticacion, (req, res) => {
  const { estado } = req.query;

  let ordenes = database.ordenesReparacion;

  if (estado) {
    ordenes = ordenes.filter(o => o.estado === estado);
  }

  // Enriquecer datos
  const enriquecidas = ordenes.map(orden => ({
    ...orden,
    cliente: database.clientes.find(c => c.id_cliente === orden.id_cliente),
    equipo: database.equipos.find(e => e.id_equipo === orden.id_equipo),
    diagnostico: database.diagnosticos.find(d => d.id_orden === orden.id_orden)
  }));

  res.json(enriquecidas);
});

// Obtener orden específica
app.get('/api/ordenes/:id', verificarAutenticacion, (req, res) => {
  const { id } = req.params;
  const orden = database.ordenesReparacion.find(o => o.id_orden === parseInt(id));

  if (!orden) {
    return res.status(404).json({ mensaje: 'Orden no encontrada' });
  }

  const diagnostico = database.diagnosticos.find(d => d.id_orden === orden.id_orden);
  const repuestos = database.repuestosOrden
    .filter(r => r.id_orden === orden.id_orden)
    .map(r => ({
      ...r,
      repuesto: database.repuestos.find(rep => rep.id_repuesto === r.id_repuesto)
    }));

  const historial = database.historialOrden.filter(h => h.id_orden === orden.id_orden);

  res.json({
    ...orden,
    cliente: database.clientes.find(c => c.id_cliente === orden.id_cliente),
    equipo: database.equipos.find(e => e.id_equipo === orden.id_equipo),
    diagnostico,
    repuestos,
    historial
  });
});

// Crear nueva orden
app.post('/api/ordenes', verificarAutenticacion, (req, res) => {
  const { id_cliente, id_equipo, falla_reportada } = req.body;

  if (!id_cliente || !id_equipo || !falla_reportada) {
    return res.status(400).json({ mensaje: 'Datos incompletos' });
  }

  const nuevoId = Math.max(...database.ordenesReparacion.map(o => o.id_orden)) + 1;
  const codigo_orden = `ORD-${String(nuevoId).padStart(3, '0')}`;
  const fecha_ingreso = new Date().toISOString().split('T')[0];

  const nuevaOrden = {
    id_orden: nuevoId,
    codigo_orden,
    id_cliente,
    id_equipo,
    falla_reportada,
    estado: 'Registrada',
    fecha_ingreso
  };

  database.ordenesReparacion.push(nuevaOrden);

  // Registrar en historial
  const historialId = Math.max(...database.historialOrden.map(h => h.id), 0) + 1;
  database.historialOrden.push({
    id: historialId,
    id_orden: nuevoId,
    estado: 'Registrada',
    fecha: new Date().toLocaleString('es-CO')
  });

  res.status(201).json(nuevaOrden);
});

// Actualizar estado de orden
app.put('/api/ordenes/:id/estado', verificarAutenticacion, (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  const orden = database.ordenesReparacion.find(o => o.id_orden === parseInt(id));

  if (!orden) {
    return res.status(404).json({ mensaje: 'Orden no encontrada' });
  }

  const estadosValidos = ['Registrada', 'Diagnosticada', 'Aprobada', 'En reparación', 'Lista para entrega', 'Entregada', 'Cerrada'];

  if (!estadosValidos.includes(estado)) {
    return res.status(400).json({ mensaje: 'Estado inválido' });
  }

  orden.estado = estado;

  // Registrar en historial
  const historialId = Math.max(...database.historialOrden.map(h => h.id), 0) + 1;
  database.historialOrden.push({
    id: historialId,
    id_orden: parseInt(id),
    estado,
    fecha: new Date().toLocaleString('es-CO')
  });

  res.json(orden);
});

// ============================================
// RUTAS - CLIENTES
// ============================================

app.get('/api/clientes', verificarAutenticacion, (req, res) => {
  res.json(database.clientes);
});

app.post('/api/clientes', verificarAutenticacion, (req, res) => {
  const { nombre, telefono, email } = req.body;

  if (!nombre || !telefono) {
    return res.status(400).json({ mensaje: 'Datos incompletos' });
  }

  const nuevoId = Math.max(...database.clientes.map(c => c.id_cliente), 0) + 1;

  const nuevoCliente = {
    id_cliente: nuevoId,
    nombre,
    telefono,
    email: email || ''
  };

  database.clientes.push(nuevoCliente);
  res.status(201).json(nuevoCliente);
});

// ============================================
// RUTAS - DIAGNÓSTICOS
// ============================================

app.post('/api/diagnosticos', verificarAutenticacion, (req, res) => {
  const { id_orden, falla_real, costo, tiempo_estimado } = req.body;

  if (!id_orden || !falla_real) {
    return res.status(400).json({ mensaje: 'Datos incompletos' });
  }

  const orden = database.ordenesReparacion.find(o => o.id_orden === id_orden);
  if (!orden) {
    return res.status(404).json({ mensaje: 'Orden no encontrada' });
  }

  const nuevoId = Math.max(...database.diagnosticos.map(d => d.id_diagnostico), 0) + 1;

  const nuevoDiagnostico = {
    id_diagnostico: nuevoId,
    id_orden,
    falla_real,
    costo: costo || 0,
    tiempo_estimado: tiempo_estimado || 'Por definir'
  };

  database.diagnosticos.push(nuevoDiagnostico);

  // Actualizar estado de la orden
  orden.estado = 'Diagnosticada';

  res.status(201).json(nuevoDiagnostico);
});

// ============================================
// RUTAS - REPUESTOS
// ============================================

app.get('/api/repuestos', verificarAutenticacion, (req, res) => {
  res.json(database.repuestos);
});

app.put('/api/repuestos/:id', verificarAutenticacion, (req, res) => {
  const { id } = req.params;
  const { stock } = req.body;

  const repuesto = database.repuestos.find(r => r.id_repuesto === parseInt(id));

  if (!repuesto) {
    return res.status(404).json({ mensaje: 'Repuesto no encontrado' });
  }

  repuesto.stock = stock;
  res.json(repuesto);
});

// ============================================
// ESTADÍSTICAS Y DASHBOARD
// ============================================

app.get('/api/estadisticas', verificarAutenticacion, (req, res) => {
  const totalOrdenes = database.ordenesReparacion.length;
  const ordenesRegistradas = database.ordenesReparacion.filter(o => o.estado === 'Registrada').length;
  const ordenesDiagnosticadas = database.ordenesReparacion.filter(o => o.estado === 'Diagnosticada').length;
  const ordenesEnReparacion = database.ordenesReparacion.filter(o => o.estado === 'En reparación').length;
  const ordenesEntregadas = database.ordenesReparacion.filter(o => o.estado === 'Entregada').length;

  const estadoPorMes = {};
  database.ordenesReparacion.forEach(orden => {
    const mes = orden.fecha_ingreso.substring(0, 7);
    estadoPorMes[mes] = (estadoPorMes[mes] || 0) + 1;
  });

  res.json({
    totalOrdenes,
    ordenesRegistradas,
    ordenesDiagnosticadas,
    ordenesEnReparacion,
    ordenesEntregadas,
    totalClientes: database.clientes.length,
    totalRepuestos: database.repuestos.length,
    stockTotal: database.repuestos.reduce((sum, r) => sum + r.stock, 0),
    estadoPorMes
  });
});

// ============================================
// MANEJO DE ERRORES
// ============================================

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});

// ============================================
// INICIAR SERVIDOR
// ============================================

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log('📚 API Base: http://localhost:5000/api');
  console.log('\nUsuarios de prueba:');
  console.log('  - Usuario: admin, Contraseña: admin123');
  console.log('  - Usuario: servicio, Contraseña: servicio123');
  console.log('  - Usuario: tecnico, Contraseña: tecnico123');
});
