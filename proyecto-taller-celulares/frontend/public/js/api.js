// ============================================
// BASE DE DATOS EN MEMORIA LOCAL
// ============================================

const DATABASE = {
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
    ],
    compras: [
        {
            id_compra: 1,
            codigo_compra: 'COM-001',
            proveedor: 'TechSupply S.A.',
            repuesto: 'Pantalla Samsung A12',
            cantidad: 10,
            costo_total: 2000000,
            estado: 'Aprobada',
            fecha: '2025-02-08'
        },
        {
            id_compra: 2,
            codigo_compra: 'COM-002',
            proveedor: 'Electronics Plus',
            repuesto: 'Batería iPhone 12',
            cantidad: 5,
            costo_total: 750000,
            estado: 'Pendiente',
            fecha: '2025-02-11'
        },
        {
            id_compra: 3,
            codigo_compra: 'COM-003',
            proveedor: 'Global Parts',
            repuesto: 'Puerto de carga',
            cantidad: 20,
            costo_total: 1600000,
            estado: 'Recibida',
            fecha: '2025-02-05'
        }
    ],
    ventas: [
        {
            id_venta: 1,
            codigo_venta: 'VEN-001',
            cliente: 'Juan Pérez',
            producto: 'Reparación Pantalla',
            cantidad: 1,
            monto_total: 250000,
            estado: 'Completada',
            fecha: '2025-02-07'
        },
        {
            id_venta: 2,
            codigo_venta: 'VEN-002',
            cliente: 'María García',
            producto: 'Cambio Batería',
            cantidad: 1,
            monto_total: 180000,
            estado: 'En proceso',
            fecha: '2025-02-10'
        },
        {
            id_venta: 3,
            codigo_venta: 'VEN-003',
            cliente: 'Carlos López',
            producto: 'Diagnóstico',
            cantidad: 1,
            monto_total: 50000,
            estado: 'Pendiente',
            fecha: '2025-02-11'
        }
    ],
    cobros: [
        {
            id_cobro: 1,
            id_venta: 1,
            codigo_venta: 'VEN-001',
            cliente: 'Juan Pérez',
            monto_venta: 250000,
            monto_cobrado: 250000,
            saldo: 0,
            metodo_pago: 'Efectivo',
            numeracion: 'REF-001',
            estado: 'Pagado',
            fecha: '2025-02-07'
        },
        {
            id_cobro: 2,
            id_venta: 2,
            codigo_venta: 'VEN-002',
            cliente: 'María García',
            monto_venta: 180000,
            monto_cobrado: 100000,
            saldo: 80000,
            metodo_pago: 'Tarjeta Crédito',
            numeracion: 'REF-002',
            estado: 'Parcial',
            fecha: '2025-02-10'
        }
    ]
};

// ============================================
// CLASE API CLIENT CON BASE DE DATOS LOCAL
// ============================================

class APIClient {
    constructor() {
        this.token = localStorage.getItem('token');
    }

    setToken(token) {
        this.token = token;
        localStorage.setItem('token', token);
    }

    // Simular delay de red
    async simulateDelay() {
        return new Promise(resolve => setTimeout(resolve, 100));
    }

    // Órdenes
    async getOrdenes(estado = null) {
        await this.simulateDelay();
        
        let ordenes = DATABASE.ordenesReparacion;

        if (estado) {
            ordenes = ordenes.filter(o => o.estado === estado);
        }

        return ordenes.map(orden => ({
            ...orden,
            cliente: DATABASE.clientes.find(c => c.id_cliente === orden.id_cliente),
            equipo: DATABASE.equipos.find(e => e.id_equipo === orden.id_equipo),
            diagnostico: DATABASE.diagnosticos.find(d => d.id_orden === orden.id_orden)
        }));
    }

    async getOrden(id) {
        await this.simulateDelay();
        
        const orden = DATABASE.ordenesReparacion.find(o => o.id_orden === parseInt(id));

        if (!orden) {
            throw new Error('Orden no encontrada');
        }

        const diagnostico = DATABASE.diagnosticos.find(d => d.id_orden === orden.id_orden);
        const repuestos = DATABASE.repuestosOrden
            .filter(r => r.id_orden === orden.id_orden)
            .map(r => ({
                ...r,
                repuesto: DATABASE.repuestos.find(rep => rep.id_repuesto === r.id_repuesto)
            }));

        const historial = DATABASE.historialOrden.filter(h => h.id_orden === orden.id_orden);

        return {
            ...orden,
            cliente: DATABASE.clientes.find(c => c.id_cliente === orden.id_cliente),
            equipo: DATABASE.equipos.find(e => e.id_equipo === orden.id_equipo),
            diagnostico,
            repuestos,
            historial
        };
    }

    async crearOrden(datos) {
        await this.simulateDelay();
        
        if (!datos.id_cliente || !datos.id_equipo || !datos.falla_reportada) {
            throw new Error('Datos incompletos');
        }

        const nuevoId = Math.max(...DATABASE.ordenesReparacion.map(o => o.id_orden), 0) + 1;
        const codigo_orden = `ORD-${String(nuevoId).padStart(3, '0')}`;
        const fecha_ingreso = new Date().toISOString().split('T')[0];

        const nuevaOrden = {
            id_orden: nuevoId,
            codigo_orden,
            id_cliente: datos.id_cliente,
            id_equipo: datos.id_equipo,
            falla_reportada: datos.falla_reportada,
            estado: 'Registrada',
            fecha_ingreso
        };

        DATABASE.ordenesReparacion.push(nuevaOrden);

        // Registrar en historial
        const historialId = Math.max(...DATABASE.historialOrden.map(h => h.id), 0) + 1;
        DATABASE.historialOrden.push({
            id: historialId,
            id_orden: nuevoId,
            estado: 'Registrada',
            fecha: new Date().toLocaleString('es-CO')
        });

        return nuevaOrden;
    }

    async actualizarEstadoOrden(id, estado) {
        await this.simulateDelay();
        
        const orden = DATABASE.ordenesReparacion.find(o => o.id_orden === parseInt(id));

        if (!orden) {
            throw new Error('Orden no encontrada');
        }

        const estadosValidos = ['Registrada', 'Diagnosticada', 'Aprobada', 'En reparación', 'Lista para entrega', 'Entregada', 'Cerrada'];

        if (!estadosValidos.includes(estado)) {
            throw new Error('Estado inválido');
        }

        orden.estado = estado;

        // Registrar en historial
        const historialId = Math.max(...DATABASE.historialOrden.map(h => h.id), 0) + 1;
        DATABASE.historialOrden.push({
            id: historialId,
            id_orden: parseInt(id),
            estado,
            fecha: new Date().toLocaleString('es-CO')
        });

        return orden;
    }

    // Clientes
    async getClientes() {
        await this.simulateDelay();
        return DATABASE.clientes;
    }

    async crearCliente(datos) {
        await this.simulateDelay();
        
        if (!datos.nombre || !datos.telefono) {
            throw new Error('Datos incompletos');
        }

        const nuevoId = Math.max(...DATABASE.clientes.map(c => c.id_cliente), 0) + 1;

        const nuevoCliente = {
            id_cliente: nuevoId,
            nombre: datos.nombre,
            telefono: datos.telefono,
            email: datos.email || ''
        };

        DATABASE.clientes.push(nuevoCliente);
        return nuevoCliente;
    }

    // Diagnósticos
    async crearDiagnostico(datos) {
        await this.simulateDelay();
        
        if (!datos.id_orden || !datos.falla_real) {
            throw new Error('Datos incompletos');
        }

        const orden = DATABASE.ordenesReparacion.find(o => o.id_orden === datos.id_orden);
        if (!orden) {
            throw new Error('Orden no encontrada');
        }

        const nuevoId = Math.max(...DATABASE.diagnosticos.map(d => d.id_diagnostico), 0) + 1;

        const nuevoDiagnostico = {
            id_diagnostico: nuevoId,
            id_orden: datos.id_orden,
            falla_real: datos.falla_real,
            costo: datos.costo || 0,
            tiempo_estimado: datos.tiempo_estimado || 'Por definir'
        };

        DATABASE.diagnosticos.push(nuevoDiagnostico);

        // Actualizar estado de la orden
        orden.estado = 'Diagnosticada';

        return nuevoDiagnostico;
    }

    // Repuestos
    async getRepuestos() {
        await this.simulateDelay();
        return DATABASE.repuestos;
    }

    async actualizarRepuesto(id, stock) {
        await this.simulateDelay();
        
        const repuesto = DATABASE.repuestos.find(r => r.id_repuesto === parseInt(id));

        if (!repuesto) {
            throw new Error('Repuesto no encontrado');
        }

        repuesto.stock = stock;
        return repuesto;
    }

    // Autenticación
    async login(nombre, contraseña) {
        await this.simulateDelay();
        
        const usuario = DATABASE.usuarios.find(
            u => u.nombre === nombre && u.contraseña === contraseña
        );

        if (!usuario) {
            throw new Error('Usuario o contraseña incorrectos');
        }

        return {
            id_usuario: usuario.id_usuario,
            nombre: usuario.nombre,
            rol: usuario.rol,
            token: usuario.id_usuario
        };
    }

    // Estadísticas
    async getEstadisticas() {
        await this.simulateDelay();
        
        const totalOrdenes = DATABASE.ordenesReparacion.length;
        const ordenesRegistradas = DATABASE.ordenesReparacion.filter(o => o.estado === 'Registrada').length;
        const ordenesDiagnosticadas = DATABASE.ordenesReparacion.filter(o => o.estado === 'Diagnosticada').length;
        const ordenesEnReparacion = DATABASE.ordenesReparacion.filter(o => o.estado === 'En reparación').length;
        const ordenesEntregadas = DATABASE.ordenesReparacion.filter(o => o.estado === 'Entregada').length;

        const estadoPorMes = {};
        DATABASE.ordenesReparacion.forEach(orden => {
            const mes = orden.fecha_ingreso.substring(0, 7);
            estadoPorMes[mes] = (estadoPorMes[mes] || 0) + 1;
        });

        return {
            totalOrdenes,
            ordenesRegistradas,
            ordenesDiagnosticadas,
            ordenesEnReparacion,
            ordenesEntregadas,
            totalClientes: DATABASE.clientes.length,
            totalRepuestos: DATABASE.repuestos.length,
            stockTotal: DATABASE.repuestos.reduce((sum, r) => sum + r.stock, 0),
            estadoPorMes
        };
    }

    // Compras
    async getCompras(estado = null) {
        await this.simulateDelay();
        
        let compras = DATABASE.compras;

        if (estado) {
            compras = compras.filter(c => c.estado === estado);
        }

        return compras;
    }

    async getCompra(id) {
        await this.simulateDelay();
        
        const compra = DATABASE.compras.find(c => c.id_compra === parseInt(id));

        if (!compra) {
            throw new Error('Compra no encontrada');
        }

        return compra;
    }

    async crearCompra(datos) {
        await this.simulateDelay();
        
        if (!datos.proveedor || !datos.repuesto || !datos.cantidad) {
            throw new Error('Datos incompletos');
        }

        const nuevoId = Math.max(...DATABASE.compras.map(c => c.id_compra), 0) + 1;
        const codigo_compra = `COM-${String(nuevoId).padStart(3, '0')}`;
        const fecha = new Date().toISOString().split('T')[0];

        const nuevaCompra = {
            id_compra: nuevoId,
            codigo_compra,
            proveedor: datos.proveedor,
            repuesto: datos.repuesto,
            cantidad: datos.cantidad,
            costo_total: datos.costo_total || 0,
            estado: 'Pendiente',
            fecha
        };

        DATABASE.compras.push(nuevaCompra);
        return nuevaCompra;
    }

    // Ventas
    async getVentas(estado = null) {
        await this.simulateDelay();
        
        let ventas = DATABASE.ventas;

        if (estado) {
            ventas = ventas.filter(v => v.estado === estado);
        }

        return ventas;
    }

    async getVenta(id) {
        await this.simulateDelay();
        
        const venta = DATABASE.ventas.find(v => v.id_venta === parseInt(id));

        if (!venta) {
            throw new Error('Venta no encontrada');
        }

        return venta;
    }

    async crearVenta(datos) {
        await this.simulateDelay();
        
        if (!datos.cliente || !datos.producto || !datos.cantidad) {
            throw new Error('Datos incompletos');
        }

        const nuevoId = Math.max(...DATABASE.ventas.map(v => v.id_venta), 0) + 1;
        const codigo_venta = `VEN-${String(nuevoId).padStart(3, '0')}`;
        const fecha = new Date().toISOString().split('T')[0];

        const nuevaVenta = {
            id_venta: nuevoId,
            codigo_venta,
            cliente: datos.cliente,
            producto: datos.producto,
            cantidad: datos.cantidad,
            monto_total: datos.monto_total || 0,
            estado: datos.estado || 'Pendiente',
            fecha
        };

        DATABASE.ventas.push(nuevaVenta);
        return nuevaVenta;
    }

    // Cobros
    async getCobros(estado = null) {
        await this.simulateDelay();
        
        let cobros = DATABASE.cobros;

        if (estado) {
            cobros = cobros.filter(c => c.estado === estado);
        }

        return cobros;
    }

    async getCobro(id) {
        await this.simulateDelay();
        
        const cobro = DATABASE.cobros.find(c => c.id_cobro === parseInt(id));

        if (!cobro) {
            throw new Error('Cobro no encontrado');
        }

        return cobro;
    }

    async crearCobro(datos) {
        await this.simulateDelay();
        
        if (!datos.id_venta || !datos.monto_cobrado || !datos.metodo_pago) {
            throw new Error('Datos incompletos');
        }

        const venta = DATABASE.ventas.find(v => v.id_venta === datos.id_venta);
        if (!venta) {
            throw new Error('Venta no encontrada');
        }

        // Calcular saldo
        const cobrosCobrados = DATABASE.cobros.filter(c => c.id_venta === datos.id_venta);
        const montoCobradoAnterior = cobrosCobrados.reduce((sum, c) => sum + c.monto_cobrado, 0);
        const montoCobradoTotal = montoCobradoAnterior + datos.monto_cobrado;
        const saldo = venta.monto_total - montoCobradoTotal;

        // Determinar estado
        let estado = 'Pendiente';
        if (saldo <= 0) {
            estado = 'Pagado';
        } else if (montoCobradoTotal > 0) {
            estado = 'Parcial';
        }

        const nuevoId = Math.max(...DATABASE.cobros.map(c => c.id_cobro), 0) + 1;
        const fecha = new Date().toISOString().split('T')[0];

        const nuevoCobro = {
            id_cobro: nuevoId,
            id_venta: datos.id_venta,
            codigo_venta: venta.codigo_venta,
            cliente: venta.cliente,
            monto_venta: venta.monto_total,
            monto_cobrado: datos.monto_cobrado,
            saldo: Math.max(0, saldo),
            metodo_pago: datos.metodo_pago,
            numeracion: datos.numeracion || '',
            estado,
            fecha
        };

        DATABASE.cobros.push(nuevoCobro);

        // Actualizar estado de venta si corresponde
        if (estado === 'Pagado') {
            venta.estado = 'Completada';
        }

        return nuevoCobro;
    }
}

// Crear instancia global
const api = new APIClient();
