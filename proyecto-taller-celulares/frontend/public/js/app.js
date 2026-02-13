// ============================================
// VARIABLES GLOBALES
// ============================================

let ordenActualId = null;
let clientesCache = [];
let equiposCache = [];
let repuestosCache = [];

// ============================================
// INICIALIZACIÓN Y EVENTOS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Cargado - Iniciando aplicación');
    
    // Verificar autenticación
    if (!Auth.isAuthenticated()) {
        console.log('No autenticado - Mostrando login');
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('loginPage').style.display = 'block';
        return;
    }

    console.log('Autenticado - Mostrando dashboard');
    
    // Mostrar página principal
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainPage').style.display = 'flex';

    // Actualizar info del usuario
    const usuario = Auth.getUsuario();
    document.getElementById('usuarioNombre').textContent = usuario.nombre;
    document.getElementById('usuarioRol').textContent = usuario.rol;

    // Pequeño delay para asegurar que el DOM esté completamente listo
    setTimeout(() => {
        // Eventos de navegación
        configurarNavegacion();

        // Cargar datos iniciales
        cargarDashboard();

        // Eventos de formularios
        configurarFormularios();

        // Eventos de filtros
        configurarFiltros();
        
        console.log('Aplicación inicializada correctamente');
    }, 100);
});

// ============================================
// NAVEGACIÓN
// ============================================

function configurarNavegacion() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    console.log('Configurando navegación - Enlaces encontrados:', navLinks.length);

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();

            const page = link.getAttribute('data-page');
            
            console.log('Click en enlace:', page);

            // Remover clase active de todos
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Agregar clase active al actual
            link.classList.add('active');

            // Mostrar sección correspondiente
            mostrarPagina(page);
        });
    });

    // Toggle sidebar en móvil
    const toggleBtn = document.getElementById('toggleSidebar');
    const sidebar = document.querySelector('.sidebar');

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }
}

function mostrarPagina(pageName) {
    console.log('Mostrando página:', pageName);
    
    // Ocultar todas las secciones
    const sections = document.querySelectorAll('.page-section');
    
    sections.forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });

    // Mostrar sección seleccionada
    let section;
    let titulo = 'Dashboard';

    switch (pageName) {
        case 'dashboard':
            section = document.getElementById('dashboardContent');
            titulo = 'Dashboard';
            cargarDashboard();
            break;

        case 'ordenes':
            section = document.getElementById('ordenesContent');
            titulo = 'Órdenes de Reparación';
            cargarOrdenes();
            break;

        case 'nueva-orden':
            section = document.getElementById('nuevaOrdenContent');
            titulo = 'Nueva Orden';
            cargarClientesYEquipos();
            break;

        case 'clientes':
            section = document.getElementById('clientesContent');
            titulo = 'Gestión de Clientes';
            cargarClientes();
            break;

        case 'repuestos':
            section = document.getElementById('repuestosContent');
            titulo = 'Inventario de Repuestos';
            cargarRepuestos();
            break;

        case 'diagnosticos':
            section = document.getElementById('diagnosticosContent');
            titulo = 'Panel de Diagnósticos';
            cargarDiagnosticos();
            break;

        case 'compra':
            section = document.getElementById('compraContent');
            titulo = 'Departamento de Compra';
            cargarCompra();
            break;

        case 'cobros':
            section = document.getElementById('cobrosContent');
            titulo = 'Sistema de Cobros';
            cargarCobros();
            break;
            
        default:
            section = document.getElementById('dashboardContent');
            titulo = 'Dashboard';
            cargarDashboard();
    }

    if (section) {
        section.classList.add('active');
        section.style.display = 'block';
        console.log('Sección mostrada:', section.id);
    } else {
        console.error('Sección no encontrada:', pageName);
    }

    document.getElementById('pageTitle').textContent = titulo;

    // Cerrar sidebar en móvil
    const sidebar = document.querySelector('.sidebar');
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
}

// ============================================
// DASHBOARD
// ============================================

async function cargarDashboard() {
    try {
        const estadisticas = await api.getEstadisticas();
        const ordenes = await api.getOrdenes();
        const ventas = await api.getVentas();
        const cobros = await api.getCobros();

        // Actualizar stats
        document.getElementById('totalOrdenes').textContent = estadisticas.totalOrdenes;
        document.getElementById('ordenesRegistradas').textContent = estadisticas.ordenesRegistradas;
        document.getElementById('ordenesDiagnosticadas').textContent = estadisticas.ordenesDiagnosticadas;
        document.getElementById('ordenesEnReparacion').textContent = estadisticas.ordenesEnReparacion;
        document.getElementById('ordenesEntregadas').textContent = estadisticas.ordenesEntregadas;
        document.getElementById('totalClientes').textContent = estadisticas.totalClientes;

        // Órdenes recientes
        const recentOrdenes = ordenes.slice(0, 5);
        const recentHtml = recentOrdenes.map(orden => `
            <div class="orden-item">
                <strong>${orden.codigo_orden}</strong>
                <span>Cliente: ${orden.cliente.nombre}</span>
                <span class="status-small status-${orden.estado.toLowerCase().replace(/ /g, '-')}">${orden.estado}</span>
            </div>
        `).join('');

        document.getElementById('recentOrdenes').innerHTML = recentHtml || '<p class="text-muted">Sin órdenes recientes</p>';

        // Repuestos bajo stock
        const repuestos = await api.getRepuestos();
        const bajoStock = repuestos.filter(r => r.stock <= 5);

        const lowStockHtml = bajoStock.map(repuesto => `
            <div class="repuesto-item">
                <strong>${repuesto.nombre}</strong>
                <span class="stock-warning">Stock: ${repuesto.stock}</span>
            </div>
        `).join('');

        document.getElementById('lowStockRepuestos').innerHTML = lowStockHtml || '<p class="text-muted">Inventario normal</p>';

        // Cobros pendientes
        const cobrosPendientes = cobros.filter(c => c.estado === 'Pendiente' || c.estado === 'Parcial');
        const cobrosHtml = cobrosPendientes.slice(0, 3).map(cobro => `
            <div class="cobro-item">
                <strong>${cobro.codigo_venta}</strong>
                <span>${cobro.cliente}</span>
                <span class="monto-destaca">Saldo: $${cobro.saldo.toLocaleString('es-CO')}</span>
            </div>
        `).join('');

        document.getElementById('pendingCobros').innerHTML = cobrosHtml || '<p class="text-muted">Sin cobros pendientes</p>';

    } catch (error) {
        console.error('Error cargando dashboard:', error);
    }
}

// ============================================
// ÓRDENES
// ============================================

async function cargarOrdenes() {
    try {
        const ordenes = await api.getOrdenes();
        mostrarOrdenesEnTabla(ordenes);
    } catch (error) {
        console.error('Error cargando órdenes:', error);
    }
}

function mostrarOrdenesEnTabla(ordenes) {
    const tbody = document.getElementById('ordenesTableBody');

    if (ordenes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No hay órdenes registradas</td></tr>';
        return;
    }

    tbody.innerHTML = ordenes.map(orden => `
        <tr>
            <td><strong>${orden.codigo_orden}</strong></td>
            <td>${orden.cliente ? orden.cliente.nombre : 'N/A'}</td>
            <td>${orden.equipo ? orden.equipo.marca + ' ' + orden.equipo.modelo : 'N/A'}</td>
            <td>${orden.falla_reportada}</td>
            <td><span class="status-badge status-${orden.estado.toLowerCase().replace(/ /g, '-')}">${orden.estado}</span></td>
            <td>${orden.fecha_ingreso}</td>
            <td>
                <button class="btn btn-sm btn-primary action-btn" onclick="verDetalleOrden(${orden.id_orden})">
                    <i class="fas fa-eye"></i> Ver
                </button>
            </td>
        </tr>
    `).join('');
}

async function verDetalleOrden(idOrden) {
    try {
        const orden = await api.getOrden(idOrden);
        ordenActualId = idOrden;

        // Actualizar datos
        document.getElementById('detalleCodigoOrden').textContent = orden.codigo_orden;
        document.getElementById('detalleEstado').innerHTML = `<span class="status-badge status-${orden.estado.toLowerCase().replace(/ /g, '-')}">${orden.estado}</span>`;
        document.getElementById('detalleFechaIngreso').textContent = orden.fecha_ingreso;

        // Cliente
        if (orden.cliente) {
            document.getElementById('detalleClienteNombre').textContent = orden.cliente.nombre;
            document.getElementById('detalleClienteTelefono').textContent = orden.cliente.telefono;
        }

        // Equipo
        if (orden.equipo) {
            document.getElementById('detalleEquipoMarca').textContent = orden.equipo.marca;
            document.getElementById('detalleEquipoModelo').textContent = orden.equipo.modelo;
        }

        document.getElementById('detalleFallaReportada').textContent = orden.falla_reportada;

        // Diagnóstico
        if (orden.diagnostico) {
            const card = document.getElementById('detalleDiagnosticoCard');
            card.style.display = 'block';
            document.getElementById('detalleFallaReal').textContent = orden.diagnostico.falla_real;
            document.getElementById('detalleCosto').textContent = '$' + orden.diagnostico.costo.toLocaleString('es-CO');
            document.getElementById('detalleTiempoEstimado').textContent = orden.diagnostico.tiempo_estimado;
        }

        // Historial
        if (orden.historial && orden.historial.length > 0) {
            const historialHtml = orden.historial.map(h => `
                <div class="historial-item">
                    <strong>${h.estado}</strong>
                    <span>${h.fecha}</span>
                </div>
            `).join('');
            document.getElementById('detalleHistorial').innerHTML = historialHtml;
        }

        // Mostrar sección de detalle
        document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
        document.getElementById('detalleOrdenContent').classList.add('active');
        document.getElementById('pageTitle').textContent = `Detalle Orden - ${orden.codigo_orden}`;

    } catch (error) {
        console.error('Error cargando detalle de orden:', error);
    }
}

function volverAOrdenes() {
    mostrarPagina('ordenes');
}

function cerrarFormularioCliente() {
    const formulario = document.getElementById('formularioNuevoCliente');
    if (formulario) {
        formulario.style.display = 'none';
    }
}

function cerrarFormularioCobro() {
    const formulario = document.getElementById('formularioNuevoCobro');
    if (formulario) {
        formulario.style.display = 'none';
    }
}

function cerrarFormularioCompra() {
    const formulario = document.getElementById('formularioNuevaCompra');
    if (formulario) {
        formulario.style.display = 'none';
    }
}

// ============================================
// CREAR ORDEN
// ============================================

async function cargarClientesYEquipos() {
    try {
        // Cargar clientes
        clientesCache = await api.getClientes();
        const selectCliente = document.getElementById('cliente');
        selectCliente.innerHTML = '<option value="">Seleccione un cliente</option>' +
            clientesCache.map(c => `<option value="${c.id_cliente}">${c.nombre}</option>`).join('');

        selectCliente.addEventListener('change', (e) => {
            const cliente = clientesCache.find(c => c.id_cliente === parseInt(e.target.value));
            if (cliente) {
                document.getElementById('telefono').value = cliente.telefono || '';
            } else {
                document.getElementById('telefono').value = '';
            }
        });

        // Cargar equipos
        equiposCache = await api.getRepuestos();
        const selectEquipo = document.getElementById('equipo');
        selectEquipo.innerHTML = '<option value="">Seleccione un equipo</option>' +
            equiposCache.map(e => `<option value="${e.id_equipo}">${e.marca} ${e.modelo}</option>`).join('');

    } catch (error) {
        console.error('Error cargando clientes y equipos:', error);
    }
}

function configurarFormularios() {
    // Formulario de nueva orden
    const nuevaOrdenForm = document.getElementById('nuevaOrdenForm');
    if (nuevaOrdenForm) {
        nuevaOrdenForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const idCliente = document.getElementById('cliente').value;
            const idEquipo = document.getElementById('equipo').value;
            const fallaReportada = document.getElementById('falla').value;

            // Si hay nuevo cliente
            const nuevoClienteNombre = document.getElementById('nuevoCliente').value;
            const nuevoClienteTelefono = document.getElementById('nuevoTelefono').value;

            try {
                let clienteId = idCliente;

                if (nuevoClienteNombre && nuevoClienteTelefono) {
                    const nuevoCliente = await api.crearCliente({
                        nombre: nuevoClienteNombre,
                        telefono: nuevoClienteTelefono,
                        email: ''
                    });
                    clienteId = nuevoCliente.id_cliente;
                }

                if (!clienteId || !idEquipo || !fallaReportada) {
                    mostrarError(new Error('Por favor complete todos los campos'));
                    return;
                }

                await api.crearOrden({
                    id_cliente: parseInt(clienteId),
                    id_equipo: parseInt(idEquipo),
                    falla_reportada: fallaReportada
                });

                mostrarExito('Orden creada exitosamente');
                nuevaOrdenForm.reset();
                document.getElementById('telefono').value = '';

                setTimeout(() => {
                    mostrarPagina('ordenes');
                }, 1500);

            } catch (error) {
                mostrarError(new Error(error.message));
            }
        });
    }

    // Botón Nuevo Cliente
    const btnNuevoCliente = document.getElementById('btnNuevoCliente');
    if (btnNuevoCliente) {
        btnNuevoCliente.addEventListener('click', () => {
            const formulario = document.getElementById('formularioNuevoCliente');
            if (formulario) {
                formulario.style.display = formulario.style.display === 'none' ? 'block' : 'none';
            }
        });
    }

    // Formulario de nuevo cliente
    const nuevoClienteForm = document.getElementById('nuevoClienteForm');
    if (nuevoClienteForm) {
        nuevoClienteForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nombre = document.getElementById('clienteNombre').value;
            const telefono = document.getElementById('clienteTelefono').value;
            const email = document.getElementById('clienteEmail').value;

            try {
                if (!nombre || !telefono) {
                    mostrarError(new Error('Por favor complete los campos requeridos'));
                    return;
                }

                await api.crearCliente({
                    nombre,
                    telefono,
                    email
                });

                mostrarExito('Cliente creado exitosamente');
                nuevoClienteForm.reset();
                
                // Recargar tabla de clientes
                setTimeout(() => {
                    cargarClientes();
                    cerrarFormularioCliente();
                }, 1000);

            } catch (error) {
                mostrarError(new Error(error.message));
            }
        });
    }

    // Botón Nuevo Cobro
    const btnNuevoCobro = document.getElementById('btnNuevoCobro');
    if (btnNuevoCobro) {
        btnNuevoCobro.addEventListener('click', () => {
            const formulario = document.getElementById('formularioNuevoCobro');
            if (formulario) {
                formulario.style.display = formulario.style.display === 'none' ? 'block' : 'none';
                if (formulario.style.display === 'block') {
                    cargarVentasEnSelectCobro();
                }
            }
        });
    }

    // Formulario de nuevo cobro
    const nuevoCobroForm = document.getElementById('nuevoCobroForm');
    if (nuevoCobroForm) {
        // Submit del formulario
        nuevoCobroForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const cliente = document.getElementById('cobroCliente').value;
            const ventaId = document.getElementById('cobroVenta').value || null;
            const montoTotal = parseFloat(document.getElementById('cobroMontoTotal').value);
            const montoCobrado = parseFloat(document.getElementById('cobroMontoCobrado').value);
            const metodoPago = document.getElementById('cobroMetodoPago').value;
            const numeracion = document.getElementById('cobroNumeracion').value;

            try {
                if (!cliente || !montoTotal || !montoCobrado || !metodoPago) {
                    mostrarError(new Error('Por favor complete los campos requeridos'));
                    return;
                }

                if (montoCobrado > montoTotal) {
                    mostrarError(new Error('El monto cobrado no puede ser mayor al monto total'));
                    return;
                }

                await api.crearCobro({
                    id_venta: ventaId ? parseInt(ventaId) : null,
                    cliente,
                    monto_venta: montoTotal,
                    monto_cobrado: montoCobrado,
                    metodo_pago: metodoPago,
                    numeracion
                });

                mostrarExito('Cobro registrado exitosamente');
                nuevoCobroForm.reset();
                
                // Recargar tabla de cobros
                setTimeout(() => {
                    cargarCobros();
                    cerrarFormularioCobro();
                }, 1000);

            } catch (error) {
                mostrarError(new Error(error.message));
            }
        });
    }

    // Botón Nueva Compra
    const btnNuevaCompra = document.getElementById('btnNuevaCompra');
    if (btnNuevaCompra) {
        btnNuevaCompra.addEventListener('click', () => {
            const formulario = document.getElementById('formularioNuevaCompra');
            if (formulario) {
                formulario.style.display = formulario.style.display === 'none' ? 'block' : 'none';
            }
        });
    }

    // Formulario de nueva compra
    const nuevaCompraForm = document.getElementById('nuevaCompraForm');
    if (nuevaCompraForm) {
        // Calcular costo total automáticamente
        const compraCantidad = document.getElementById('compraCantidad');
        const compraValorUnitario = document.getElementById('compraValorUnitario');
        const compraCostoTotal = document.getElementById('compraCostoTotal');

        const calcularCostoTotal = () => {
            const cantidad = parseFloat(compraCantidad.value) || 0;
            const valor = parseFloat(compraValorUnitario.value) || 0;
            compraCostoTotal.value = (cantidad * valor).toFixed(2);
        };

        if (compraCantidad) compraCantidad.addEventListener('input', calcularCostoTotal);
        if (compraValorUnitario) compraValorUnitario.addEventListener('input', calcularCostoTotal);

        // Submit del formulario
        nuevaCompraForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const proveedor = document.getElementById('compraProveedor').value;
            const repuesto = document.getElementById('compraRepuesto').value;
            const cantidad = parseInt(document.getElementById('compraCantidad').value);
            const costoTotal = parseFloat(document.getElementById('compraCostoTotal').value);

            try {
                if (!proveedor || !repuesto || !cantidad || !costoTotal) {
                    mostrarError(new Error('Por favor complete todos los campos'));
                    return;
                }

                await api.crearCompra({
                    proveedor,
                    repuesto,
                    cantidad,
                    costo_total: costoTotal
                });

                mostrarExito('Compra creada exitosamente');
                nuevaCompraForm.reset();
                compraCostoTotal.value = '';
                
                // Recargar tabla de compras
                setTimeout(() => {
                    cargarCompra();
                    cerrarFormularioCompra();
                }, 1000);

            } catch (error) {
                mostrarError(new Error(error.message));
            }
        });
    }
}

// ============================================
// CLIENTES
// ============================================

async function cargarClientes() {
    try {
        const clientes = await api.getClientes();
        const tbody = document.getElementById('clientesTableBody');

        if (clientes.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">No hay clientes registrados</td></tr>';
            return;
        }

        tbody.innerHTML = clientes.map(cliente => `
            <tr>
                <td><strong>${cliente.nombre}</strong></td>
                <td>${cliente.telefono || 'N/A'}</td>
                <td>${cliente.email || 'N/A'}</td>
                <td><span class="badge">-</span></td>
                <td>
                    <button class="btn btn-sm btn-primary action-btn">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');

    } catch (error) {
        console.error('Error cargando clientes:', error);
    }
}

// ============================================
// REPUESTOS
// ============================================

async function cargarRepuestos() {
    try {
        const repuestos = await api.getRepuestos();
        const grid = document.getElementById('repuestosGrid');

        const html = repuestos.map(r => `
            <div class="card repuesto-card">
                <h5>${r.nombre}</h5>
                <p><strong>Precio:</strong> $${r.precio.toLocaleString('es-CO')}</p>
                <div class="stock">
                    <strong>Stock: ${r.stock}</strong>
                </div>
            </div>
        `).join('');

        grid.innerHTML = html || '<p class="text-muted">No hay repuestos</p>';

    } catch (error) {
        console.error('Error cargando repuestos:', error);
    }
}

// ============================================
// DIAGNÓSTICOS
// ============================================

async function cargarDiagnosticos() {
    try {
        const ordenes = await api.getOrdenes();
        const diagnosticadas = ordenes.filter(o => o.diagnostico);
        const container = document.getElementById('diagnosticosContainer');

        const html = diagnosticadas.map(orden => `
            <div class="dashboard-card">
                <h4>${orden.codigo_orden}</h4>
                <div class="info-grid">
                    <div class="info-item">
                        <label>Cliente:</label>
                        <p>${orden.cliente.nombre}</p>
                    </div>
                    <div class="info-item">
                        <label>Equipo:</label>
                        <p>${orden.equipo.marca} ${orden.equipo.modelo}</p>
                    </div>
                    <div class="info-item" style="grid-column: 1 / -1;">
                        <label>Falla Real:</label>
                        <p>${orden.diagnostico.falla_real}</p>
                    </div>
                    <div class="info-item">
                        <label>Costo:</label>
                        <p>$${orden.diagnostico.costo.toLocaleString('es-CO')}</p>
                    </div>
                    <div class="info-item">
                        <label>Tiempo Estimado:</label>
                        <p>${orden.diagnostico.tiempo_estimado}</p>
                    </div>
                </div>
            </div>
        `).join('');

        container.innerHTML = html || '<p class="text-muted">No hay diagnósticos registrados</p>';

    } catch (error) {
        console.error('Error cargando diagnósticos:', error);
    }
}

// ============================================
// COMPRA
// ============================================

async function cargarCompra() {
    try {
        const compras = await api.getCompras();
        mostrarComprasEnTabla(compras);
    } catch (error) {
        console.error('Error cargando compras:', error);
    }
}

function mostrarComprasEnTabla(compras) {
    const tbody = document.getElementById('compraTableBody');

    if (compras.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No hay órdenes de compra registradas</td></tr>';
        return;
    }

    tbody.innerHTML = compras.map(compra => `
        <tr>
            <td><strong>${compra.codigo_compra}</strong></td>
            <td>${compra.proveedor}</td>
            <td>${compra.repuesto}</td>
            <td>${compra.cantidad}</td>
            <td>$${compra.costo_total.toLocaleString('es-CO')}</td>
            <td><span class="status-badge status-${compra.estado.toLowerCase().replace(/ /g, '-')}">${compra.estado}</span></td>
            <td>${compra.fecha}</td>
            <td>
                <button class="btn btn-sm btn-primary action-btn" onclick="verDetalleCompra(${compra.id_compra})">
                    <i class="fas fa-eye"></i> Ver
                </button>
            </td>
        </tr>
    `).join('');
}

async function verDetalleCompra(idCompra) {
    try {
        const compra = await api.getCompra(idCompra);
        // Aquí puedes mostrar un modal o sección de detalle
        console.log('Detalle de compra:', compra);
        alert(`Compra: ${compra.codigo_compra}\nProveedor: ${compra.proveedor}\nEstado: ${compra.estado}`);
    } catch (error) {
        console.error('Error cargando detalle de compra:', error);
    }
}

// ============================================
// COBROS
// ============================================

async function cargarCobros() {
    try {
        const cobros = await api.getCobros();
        mostrarCobrosEnTabla(cobros);
    } catch (error) {
        console.error('Error cargando cobros:', error);
    }
}

function mostrarCobrosEnTabla(cobros) {
    const tbody = document.getElementById('cobrosTableBody');

    if (cobros.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center">No hay cobros registrados</td></tr>';
        return;
    }

    tbody.innerHTML = cobros.map(cobro => `
        <tr>
            <td><strong>${cobro.codigo_venta}</strong></td>
            <td>${cobro.cliente}</td>
            <td>$${cobro.monto_venta.toLocaleString('es-CO')}</td>
            <td>$${cobro.monto_cobrado.toLocaleString('es-CO')}</td>
            <td>$${cobro.saldo.toLocaleString('es-CO')}</td>
            <td>${cobro.metodo_pago}</td>
            <td><span class="status-badge status-${cobro.estado.toLowerCase().replace(/ /g, '-')}">${cobro.estado}</span></td>
            <td>${cobro.fecha}</td>
            <td>
                <button class="btn btn-sm btn-info action-btn" onclick="verDetalleCobro(${cobro.id_cobro})">
                    <i class="fas fa-eye"></i> Ver
                </button>
            </td>
        </tr>
    `).join('');
}

async function verDetalleCobro(idCobro) {
    try {
        const cobro = await api.getCobro(idCobro);
        console.log('Detalle de cobro:', cobro);
        alert(`Cobro: ${cobro.codigo_venta}\nCliente: ${cobro.cliente}\nMonto Cobrado: $${cobro.monto_cobrado.toLocaleString('es-CO')}\nMétodo: ${cobro.metodo_pago}`);
    } catch (error) {
        console.error('Error cargando detalle de cobro:', error);
    }
}

async function cargarVentasEnSelectCobro() {
    try {
        const ventas = await api.getVentas();
        const selectVenta = document.getElementById('cobroVenta');
        if (selectVenta) {
            selectVenta.innerHTML = '<option value="">Seleccione una venta</option>' +
                ventas.map(v => `<option value="${v.id_venta}">${v.codigo_venta} - ${v.cliente}</option>`).join('');
        }
    } catch (error) {
        console.error('Error cargando ventas:', error);
    }
}

async function cargarDataVentaEnCobro(ventaId) {
    try {
        const venta = await api.getVenta(ventaId);
        const cobros = await api.getCobros();
        
        // Calcular lo cobrado de esta venta
        const cobrosCobrados = cobros.filter(c => c.id_venta === ventaId);
        const montoCobrado = cobrosCobrados.reduce((sum, c) => sum + c.monto_cobrado, 0);
        const saldo = venta.monto_total - montoCobrado;

        document.getElementById('cobroCliente').value = venta.cliente;
        document.getElementById('cobroMontoVenta').value = venta.monto_total;
        document.getElementById('cobroSaldoPendiente').value = saldo;
    } catch (error) {
        console.error('Error cargando datos de venta:', error);
    }
}

// ============================================
// FILTROS
// ============================================

function configurarFiltros() {
    const filtroEstado = document.getElementById('filtroEstado');
    const filtroFechaInicio = document.getElementById('filtroFechaInicio');
    const filtroFechaFin = document.getElementById('filtroFechaFin');
    const btnLimpiarFechas = document.getElementById('btnLimpiarFechas');

    // Filtro de estado
    if (filtroEstado) {
        filtroEstado.addEventListener('change', aplicarFiltros);
    }

    // Filtros de fecha
    if (filtroFechaInicio) {
        filtroFechaInicio.addEventListener('change', aplicarFiltros);
    }

    if (filtroFechaFin) {
        filtroFechaFin.addEventListener('change', aplicarFiltros);
    }

    // Botón limpiar fechas
    if (btnLimpiarFechas) {
        btnLimpiarFechas.addEventListener('click', () => {
            if (filtroFechaInicio) filtroFechaInicio.value = '';
            if (filtroFechaFin) filtroFechaFin.value = '';
            aplicarFiltros();
        });
    }

    // Filtros de Compra
    const filtroCompraEstado = document.getElementById('filtroCompraEstado');
    if (filtroCompraEstado) {
        filtroCompraEstado.addEventListener('change', aplicarFiltrosCompra);
    }
}

async function aplicarFiltros() {
    const estado = document.getElementById('filtroEstado').value;
    const fechaInicio = document.getElementById('filtroFechaInicio').value;
    const fechaFin = document.getElementById('filtroFechaFin').value;

    try {
        let ordenes = await api.getOrdenes(estado);

        // Filtrar por rango de fechas
        if (fechaInicio || fechaFin) {
            ordenes = ordenes.filter(orden => {
                const fecha = new Date(orden.fecha_ingreso);
                
                if (fechaInicio) {
                    const inicio = new Date(fechaInicio);
                    if (fecha < inicio) return false;
                }

                if (fechaFin) {
                    const fin = new Date(fechaFin);
                    fin.setHours(23, 59, 59, 999);
                    if (fecha > fin) return false;
                }

                return true;
            });
        }

        mostrarOrdenesEnTabla(ordenes);
    } catch (error) {
        console.error('Error filtrando órdenes:', error);
    }
}

async function aplicarFiltrosCompra() {
    const estado = document.getElementById('filtroCompraEstado').value;

    try {
        let compras = await api.getCompras(estado);
        mostrarComprasEnTabla(compras);
    } catch (error) {
        console.error('Error filtrando compras:', error);
    }
}

// ============================================
// ACTUALIZAR ESTADO DE ORDEN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const btnActualizar = document.getElementById('btnActualizarEstado');

    if (btnActualizar) {
        btnActualizar.addEventListener('click', async () => {
            const nuevoEstado = document.getElementById('nuevoEstado').value;

            if (!nuevoEstado) {
                alert('Por favor seleccione un nuevo estado');
                return;
            }

            try {
                await api.actualizarEstadoOrden(ordenActualId, nuevoEstado);
                mostrarExito('Estado actualizado correctamente');

                setTimeout(() => {
                    verDetalleOrden(ordenActualId);
                }, 1000);

            } catch (error) {
                alert('Error: ' + error.message);
            }
        });
    }
});

// ============================================
// UTILIDADES
// ============================================

function mostrarError(error) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger';
    alertDiv.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${error.message}</span>
    `;

    const content = document.querySelector('.content');
    if (content) {
        content.insertBefore(alertDiv, content.firstChild);

        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}

function mostrarExito(mensaje) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success';
    alertDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${mensaje}</span>
    `;

    const content = document.querySelector('.content');
    if (content) {
        content.insertBefore(alertDiv, content.firstChild);

        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }
}

// Formatear fechas
function formatearFecha(fecha) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fecha).toLocaleDateString('es-CO', options);
}

// Formatear moneda
function formatearMoneda(cantidad) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP'
    }).format(cantidad);
}
