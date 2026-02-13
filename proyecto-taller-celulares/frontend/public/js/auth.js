// Funciones de Autenticación y Gestión de Sesión

class Auth {
    static isAuthenticated() {
        return !!localStorage.getItem('token');
    }

    static getUsuario() {
        const usuario = localStorage.getItem('usuario');
        return usuario ? JSON.parse(usuario) : null;
    }

    static setUsuario(usuario) {
        localStorage.setItem('usuario', JSON.stringify(usuario));
        api.setToken(usuario.token);
    }

    static logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
    }

    static hasRole(rol) {
        const usuario = this.getUsuario();
        return usuario && usuario.rol === rol;
    }
}

// Evento de carga del formulario de login
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const usuario = document.getElementById('username').value;
            const contraseña = document.getElementById('password').value;

            try {
                const response = await api.login(usuario, contraseña);

                // Guardar datos del usuario
                Auth.setUsuario(response);

                // Ocultar página de login y mostrar página principal
                document.getElementById('loginPage').style.display = 'none';
                document.getElementById('mainPage').style.display = 'flex';

                // Actualizar información del usuario
                document.getElementById('usuarioNombre').textContent = response.nombre;
                document.getElementById('usuarioRol').textContent = response.rol;

                // Cargar datos iniciales
                cargarDashboard();
                configurarNavegacion();
                configurarFormularios();
                configurarFiltros();

            } catch (error) {
                mostrarError(document.getElementById('loginError'), error.message);
            }
        });
    }
});

// Evento del botón de logout
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            Auth.logout();
            location.reload();
        });
    }
});

// Mostrar mensajes de error
function mostrarError(elemento, mensaje) {
    elemento.textContent = mensaje;
    elemento.style.display = 'block';

    setTimeout(() => {
        elemento.style.display = 'none';
    }, 5000);
}

// Mostrar notificación exitosa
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
        }, 3000);
    }
}
