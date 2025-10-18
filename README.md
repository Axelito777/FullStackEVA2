# 🚴‍♂️ MTB Shop React

Tienda en línea de productos para Mountain Bike (MTB) desarrollada con React + Vite.

---

## 📋 Descripción del Proyecto

**MTB Shop React** es una aplicación web de comercio electrónico especializada en la venta de productos para ciclismo de montaña. Permite a los usuarios navegar por un catálogo de productos, agregar items al carrito de compras y gestionar sus pedidos. Incluye un panel de administración para la gestión completa de productos (CRUD).

---

## ✨ Funcionalidades Principales

### 👤 Para Usuarios
- ✅ Registro e inicio de sesión
- ✅ Navegación por catálogo de productos
- ✅ Filtrado por categorías (Cascos, Pedales, Frenos, etc.)
- ✅ Carrito de compras con persistencia
- ✅ Gestión de cantidad de productos en el carrito
- ✅ Cálculo automático del total

### 🔧 Para Administradores
- ✅ Panel de administración protegido
- ✅ Crear nuevos productos con imagen
- ✅ Editar productos existentes
- ✅ Eliminar productos
- ✅ Visualización completa del inventario

---

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18.3.1** - Biblioteca de JavaScript para interfaces
- **Vite 5.4.10** - Build tool y dev server ultrarrápido
- **React Router DOM 6.28.0** - Navegación entre páginas
- **Bootstrap 5.3.3** - Framework CSS para diseño responsivo

### Testing
- **Jasmine 5.4.0** - Framework de testing BDD
- **Karma 6.4.4** - Test runner

### Almacenamiento
- **localStorage** - Persistencia de datos en el navegador

---

## 📦 Instalación

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm (viene con Node.js)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone [URL_DEL_REPOSITORIO]
cd mtb-shop-react
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

---

## 🚀 Scripts Disponibles

### Desarrollo
```bash
npm run dev
```
Inicia el servidor de desarrollo en modo hot-reload.

### Compilación para Producción
```bash
npm run build
```
Genera los archivos optimizados para producción en la carpeta `dist/`.

### Vista Previa de Producción
```bash
npm run preview
```
Previsualiza la versión de producción localmente.

### Ejecutar Tests
```bash
npm test
```
Ejecuta las 10 pruebas unitarias con Karma y Jasmine.

---

## 👥 Usuarios por Defecto

### Usuario Administrador
- **Email:** `admin@mtbshop.com`
- **Contraseña:** `admin123`
- **Permisos:** Acceso completo al panel de administración

### Usuario Normal
Cualquier usuario registrado puede:
- Navegar productos
- Agregar al carrito
- Gestionar su carrito

---

## 📂 Estructura del Proyecto

```
mtb-shop-react/
├── public/                      # Archivos estáticos
│   └── images/                  # Imágenes de productos
├── src/
│   ├── __tests__/               # Pruebas unitarias
│   │   ├── cartService.spec.js
│   │   └── productService.spec.js
│   ├── assets/                  # Recursos (imágenes, logos)
│   ├── components/              # Componentes reutilizables
│   │   ├── CartItem.jsx
│   │   ├── Navbar.jsx
│   │   └── ProductCard.jsx
│   ├── pages/                   # Páginas principales
│   │   ├── Admin.jsx
│   │   ├── Auth.jsx
│   │   ├── Cart.jsx
│   │   ├── Home.jsx
│   │   └── Products.jsx
│   ├── services/                # Lógica de negocio
│   │   ├── authService.js
│   │   ├── cartService.js
│   │   └── productService.js
│   ├── App.jsx                  # Componente raíz
│   └── main.jsx                 # Punto de entrada
├── karma.conf.cjs               # Configuración de testing
├── package.json                 # Dependencias y scripts
├── vite.config.js               # Configuración de Vite
├── README.md                    # Este archivo
└── TESTING.md                   # Documentación de testing
```

---

## 🧪 Testing

El proyecto incluye 10 pruebas unitarias que cubren:

### ProductService (5 pruebas)
- Obtención de productos
- Creación de productos
- Eliminación de productos
- Filtrado por categoría
- Validación de estructura

### CartService (5 pruebas)
- Agregar productos al carrito
- Aumentar cantidad
- Calcular total
- Eliminar productos
- Vaciar carrito

**Ver más detalles en:** [TESTING.md](./TESTING.md)

### Ejecutar Tests
```bash
npm test
```

### Resultado Esperado
```
Chrome Headless: Executed 10 of 10 SUCCESS
TOTAL: 10 SUCCESS
```

---

## 🎨 Categorías de Productos

- 🪖 **Cascos** - Protección para la cabeza
- 🦶 **Pedales** - Pedales clipless y plataforma
- 🛑 **Frenos** - Frenos de disco hidráulicos y mecánicos
- 🚲 **Componentes** - Cambios, bielas, cadenas
- 👕 **Ropa** - Jerseys, shorts, guantes
- 🔧 **Accesorios** - Herramientas, luces, candados

---

## 🔐 Características de Seguridad

- ✅ Autenticación de usuarios
- ✅ Rutas protegidas para administración
- ✅ Validación de roles (admin/usuario)
- ✅ Persistencia segura en localStorage

---

## 📱 Diseño Responsivo

La aplicación está optimizada para:
- 💻 **Desktop** (1024px+)
- 📱 **Tablet** (768px - 1024px)
- 📱 **Mobile** (320px - 768px)

---

## 🚧 Funcionalidades Futuras

- [ ] Integración con pasarela de pago
- [ ] Sistema de búsqueda avanzada
- [ ] Wishlist (lista de deseos)
- [ ] Historial de pedidos
- [ ] Notificaciones por email
- [ ] Sistema de calificaciones y reseñas

---

## 🐛 Resolución de Problemas

### El servidor no inicia
```bash
# Limpiar cache y reinstalar
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Los tests fallan
```bash
# Verificar que Chrome esté instalado
# Reinstalar dependencias de testing
npm install --save-dev jasmine-core karma karma-jasmine karma-chrome-launcher
npm test
```

### El carrito no persiste
- Verificar que el navegador permita localStorage
- Limpiar el localStorage: `localStorage.clear()` en consola del navegador

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos.

---

## 👨‍💻 Autor

Proyecto desarrollado como parte de la evaluación de Desarrollo Web Full Stack.

---

## 📞 Soporte

Para reportar problemas o sugerencias, crear un issue en el repositorio.

---

## 🎯 Estado del Proyecto

**Estado:** ✅ Completado  
**Versión:** 1.0.0  
**Última actualización:** Octubre 2025

---

**¡Gracias por revisar este proyecto!** 🚴‍♂️💨