# 🎬 EJECUCIÓN SIN INSTALACIÓN

## ⚡ Opción 1: Ejecutar TODO Sin Instalar Nada (Más Fácil)

Usando solo Python (que ya viene con Windows):

### Paso 1: Abrir PowerShell o CMD

```bash
# Navegar a la carpeta del proyecto
cd "C:\Users\PC\Desktop\Pagina prompt\proyecto-taller-celulares"
```

### Paso 2: Instalar dependencias del Backend (Requiere npm)

Si **tiene Node.js instalado**:

```bash
cd backend
npm install
node server.js
```

**Esperado:** Verá `🚀 Servidor corriendo en http://localhost:5000`

Si **NO tiene Node.js**:
- Descargue e instale desde https://nodejs.org/ (versión LTS)
- Luego ejecute los comandos anteriores

### Paso 3: Servir el Frontend

**Opción A - Usando Python (TODO Windows trae Python)**

Abra una NUEVA terminal:

```bash
cd "C:\Users\PC\Desktop\Pagina prompt\proyecto-taller-celulares\frontend\public"

# Python 3.7+
python -m http.server 3000

# O si no funciona, intente:
python -m http.server 3000 --bind 127.0.0.1
```

**Uso esperado:** `Serving HTTP on http://127.0.0.1:3000`

**Opción B - Abrir archivo HTML directo**

Si no quiere instalar nada, simplemente:

1. Navegue a: `C:\Users\PC\Desktop\Pagina prompt\proyecto-taller-celulares\frontend\public\`
2. Click derecho en `index.html`
3. "Abrir con" > "Google Chrome" (o su navegador)

⚠️ **NOTA:** Si abre el archivo así, la API no funcionará porque no tiene servidor backend. Use la opción anterior si necesita la API.

### Paso 4: Acceder a la Aplicación

Abra navegador en:
```
http://localhost:3000
```

O si abrió el archivo, verá la interfaz pero sin conexión a API.

---

## 🔧 Instalar Node.js (Solo necesario una vez)

### Windows Paso a Paso:

1. Ir a https://nodejs.org/
2. Descargar "LTS" (Recomendado)
3. Click en el instalador descargado
4. Siguiente > Siguiente > Finish
5. Verificar en terminal:
   ```bash
   node --version
   npm --version
   ```

---

## 🚀 Inicio Rápido Completo (3 Pasos)

### Terminal 1 (Backend)
```bash
cd "C:\Users\PC\Desktop\Pagina prompt\proyecto-taller-celulares\backend"
npm install
node server.js

# Verá: 🚀 Servidor corriendo en http://localhost:5000
```

### Terminal 2 (Frontend)
```bash
cd "C:\Users\PC\Desktop\Pagina prompt\proyecto-taller-celulares\frontend\public"
python -m http.server 3000

# Verá: Serving HTTP on 127.0.0.1:3000
```

### Navegador
```
Vaya a: http://localhost:3000
```

---

## 🔑 Login (Use Estos Datos)

| Campo | Valor |
|-------|-------|
| Usuario | admin |
| Contraseña | admin123 |

O intente con:
- **Usuario:** servicio
- **Contraseña:** servicio123

---

## ⚠️ Problemas Comunes

### Error: "npm command not found"
**Solución:** Node.js no está instalado.
- Instale de: https://nodejs.org/
- Reinicie terminal/computadora
- Intente de nuevo

### Error: "Port 5000 already in use"
**Solución:** Otro programa usa el puerto.
- Opción 1: Cierre el otro programa
- Opción 2: Edite `backend/server.js`, línea 10:
  ```javascript
  const PORT = 5001; // Cambiar 5000 por 5001
  ```

### Error: "Port 3000 already in use"
**Solución:** Cambiar puerto en la terminal:
```bash
python -m http.server 5000  # o cualquier otro número
```

### Página en blanco en navegador
**Solución:**
1. Abra consola (F12)
2. Verifique que no hay errores rojos
3. Asegúrese que backend está corriendo
4. Recargue página (F5)

### Los botones no hacen nada
**Solución:**
- Verifique que el backend está corriendo en http://localhost:5000
- Verifique que está en http://localhost:3000 (o donde corre frontend)
- Verifique que NO está viendo archivo local (file://)

---

## 🔍 Verificar que Todo Funciona

### Backend
Abra en navegador: `http://localhost:5000/api/estadisticas`

Debe ver datos JSON como:
```json
{
  "totalOrdenes": 2,
  "ordenesRegistradas": 1,
  ...
}
```

### Frontend
Abra en navegador: `http://localhost:3000`

Debe ver:
- Página de login
- Campos de usuario y contraseña
- Botón "Iniciar Sesión"

## ✅ Checklist de Ejecución

- [ ] Node.js instalado (ejecutar `node --version`)
- [ ] npm funcionando (ejecutar `npm --version`)
- [ ] Backend instalado (carpeta backend/node_modules existe)
- [ ] Backend corriendo en puerto 5000
- [ ] Frontend sirviendo en puerto 3000
- [ ] Navegador puede acceder a http://localhost:3000
- [ ] Puede ver página de login
- [ ] Botones responden a clics
- [ ] Puede iniciar sesión con admin/admin123

---

## 🎯 Siguientes Pasos Después de Ejecutar

1. **Explore el Dashboard**
   - Vea estadísticas en tiempo real
   - Órdenes recientes
   - Bajo stock

2. **Cree una Nueva Orden**
   - Click en "Nueva Orden"
   - Seleccione cliente
   - Describa falla
   - Cree orden

3. **Vea Detalle de Orden**
   - Click en "Órdenes"
   - Haga click en "Ver"
   - Vea todos los detalles
   - Cambie estado

4. **Explore Módulos**
   - Clientes
   - Repuestos
   - Diagnósticos
   - Panel de control

---

## 💡 Tips Útiles

### Para Parar la Aplicación
Presione `Ctrl + C` en cada terminal

### Para Reiniciar
Simplemente cierre y vuelva a ejecutar los comandos

### Para Ver Datos Nuevos
Los datos se resetean cuando reinicia el backend. Es normal (base de datos en memoria).

### Para Cambiar Puertos
- Backend: Edite `backend/server.js`, línea 10
- Frontend: Cambie el número en `python -m http.server XXXX`

### Para Ver Logs del Backend
Todos los requests aparecen en la terminal donde ejecutó `node server.js`

---

## 📚 Documentación Relacionada

Para más información, ver:
- [INICIO_RAPIDO.md](INICIO_RAPIDO.md) - Guía completa
- [README.md](docs/README.md) - Documentation detallada
- [API_REFERENCE.md](API_REFERENCE.md) - Endpoints API

---

## 🆘 Soporte

Si encuentra otro problema:

1. **Verifique los logs:**
   - Terminal backend: Busque mensajes de error
   - Console navegador: Presione F12

2. **Revise la documentación:**
   - INICIO_RAPIDO.md
   - README.md
   - API_REFERENCE.md

3. **Intente troubleshooting:**
   - Reinicie todo (cierre terminales)
   - Cierre navegador
   - Abra nuevamente

---

**¡Listo para ejecutar!** 🚀

Ejecute los comandos y verá la aplicación en segundos.
